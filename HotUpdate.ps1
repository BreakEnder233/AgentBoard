<#
.SYNOPSIS
    一键构建并零中断热更新 AgentBoard（统一前端 + Release 服务端 + 插件同步 + 仅平滑切换 --daemon，完整保留总单/合并/测试等待进程并自动校验重连）。
.PARAMETER SkipUiBuild
    跳过 McpAppUi 前端构建。
.PARAMETER SkipRestart
    仅构建与同步插件，不重启本地后台服务。
.PARAMETER ForceDuringMerge
    不等待正在进行的合并队列或托管测试排空，立即切换 daemon。
.PARAMETER MergeDrainTimeoutSeconds
    等待合并队列与运行中托管测试排空的最长秒数（默认 600 秒）。
.PARAMETER ForceRestartAll
    强杀所有包含 AgentBoard.Server.dll 的 dotnet 进程（包括 --wait-* 与 --mcp-stdio），用于彻底冷重启。
.PARAMETER ReconnectWaitSeconds
    热切换后等待先前在线的总单 --wait-task 进程自动重连的最长秒数（默认 15 秒）。
#>
[CmdletBinding()]
param(
    [string]$RepoRoot = '',
    [string]$PluginTargetDir = (Join-Path $HOME '.gemini/config/plugins/agent-board'),
    [string]$ServerUrl = 'http://127.0.0.1:18490',
    [switch]$SkipUiBuild,
    [switch]$SkipRestart,
    [switch]$ForceDuringMerge,
    [int]$MergeDrainTimeoutSeconds = 600,
    [switch]$ForceRestartAll,
    [int]$ReconnectWaitSeconds = 15
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$agentBoardRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrWhiteSpace($RepoRoot))
{
    $RepoRoot = (Resolve-Path (Join-Path $agentBoardRoot '..\..')).Path
}

$normalizedUrl = $ServerUrl.TrimEnd('/')
$parsedUri = [Uri]$normalizedUrl
$listenHost = if ([string]::IsNullOrWhiteSpace($parsedUri.Host)) { '127.0.0.1' } else { $parsedUri.Host }
$listenPort = if ($parsedUri.Port -gt 0) { $parsedUri.Port } else { 18490 }

function Try-GetBoardSnapshot {
    param([string]$BaseUrl)
    try {
        return Invoke-RestMethod -Uri "$BaseUrl/api/board" -TimeoutSec 3
    } catch {
        return $null
    }
}

function Cleanup-UnlockedOldRuntimes {
    param([string]$OldRuntimeRoot)
    if (-not (Test-Path $OldRuntimeRoot)) { return }
    foreach ($dir in (Get-ChildItem -Path $OldRuntimeRoot -Directory -ErrorAction SilentlyContinue)) {
        try {
            Remove-Item -Path $dir.FullName -Recurse -Force -ErrorAction Stop
        } catch {
            # 仍有旧 --wait-* 进程占用时安静跳过，留待下次清理。
        }
    }
}

Write-Host "[1/6] 构建统一前端（Web + MCP App 侧边栏，0 秒停机）..." -ForegroundColor Cyan
if (-not $SkipUiBuild)
{
    Push-Location (Join-Path $agentBoardRoot 'McpAppUi')
    try
    {
        if (-not (Test-Path 'node_modules'))
        {
            npm ci --no-audit --no-fund
            if ($LASTEXITCODE -ne 0) { throw "npm ci 失败（exit=$LASTEXITCODE）" }
        }
        npm run build
        if ($LASTEXITCODE -ne 0) { throw "前端构建失败（exit=$LASTEXITCODE）" }
    }
    finally
    {
        Pop-Location
    }
}

$prevBoard = $null
$prevWaiterIds = @()
$prevMergeWaiterIds = @()
$prevRuntime = $null
$queuesPausedByScript = $false

try
{
if (-not $SkipRestart)
{
    Write-Host "[2/6] 采集运行期状态并准备排空当前正在处理的合并/测试..." -ForegroundColor Cyan
    $prevBoard = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
    if ($null -ne $prevBoard)
    {
        if ($prevBoard.PSObject.Properties['connectedWaiterTaskIds'] -and $null -ne $prevBoard.connectedWaiterTaskIds)
        {
            $prevWaiterIds = @($prevBoard.connectedWaiterTaskIds | ForEach-Object { [long]$_ })
        }
        if ($prevBoard.PSObject.Properties['connectedMergeWaiterTaskIds'] -and $null -ne $prevBoard.connectedMergeWaiterTaskIds)
        {
            $prevMergeWaiterIds = @($prevBoard.connectedMergeWaiterTaskIds | ForEach-Object { [long]$_ })
        }

        $prevRuntime = @{
            dispatchPaused = [bool]$prevBoard.snapshot.dispatchPaused
            maxConcurrency = [int]$prevBoard.snapshot.maxConcurrency
            queuesPaused = $false
        }
        if ($prevBoard.snapshot.PSObject.Properties['maxConcurrentTestRuns'] -and $null -ne $prevBoard.snapshot.maxConcurrentTestRuns)
        {
            $prevRuntime.maxConcurrentTestRuns = [int]$prevBoard.snapshot.maxConcurrentTestRuns
        }
        if ($prevBoard.snapshot.PSObject.Properties['testMaxCpuCores'] -and $null -ne $prevBoard.snapshot.testMaxCpuCores)
        {
            $prevRuntime.testMaxCpuCores = [int]$prevBoard.snapshot.testMaxCpuCores
        }
        if ($prevBoard.snapshot.PSObject.Properties['mergeLockTaskId'] -and $null -ne $prevBoard.snapshot.mergeLockTaskId)
        {
            $prevRuntime.mergeLockTaskId = [long]$prevBoard.snapshot.mergeLockTaskId
        }

        if (-not $ForceDuringMerge)
        {
            $supportsPartialDrain =
                $null -ne $prevBoard.snapshot.PSObject.Properties['queuesPaused'] -and
                $null -ne $prevBoard.snapshot.PSObject.Properties['activeMergeTaskId']

            if ($supportsPartialDrain)
            {
                Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime" -ContentType 'application/json' -Body '{"queuesPaused":true}' -TimeoutSec 5 | Out-Null
                $queuesPausedByScript = $true
                Write-Host "  已启用热更新局部排空模式：暂停接取新合并与新测试，仅等待当前正在运行的任务完成，其余排队项将保留并在热更后自动恢复。" -ForegroundColor Cyan
            }

            $deadline = (Get-Date).AddSeconds([Math]::Max(0, $MergeDrainTimeoutSeconds))
            while ($true)
            {
                $cur = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
                if ($null -eq $cur) { break }

                $activeTests = 0
                $queuedTests = 0
                if ($cur.PSObject.Properties['testQueue'] -and $null -ne $cur.testQueue)
                {
                    $activeTests = [int]$cur.testQueue.activeCount
                    $queuedTests = [int]$cur.testQueue.queuedCount
                }

                if ($supportsPartialDrain)
                {
                    $activeMergeId = $cur.snapshot.activeMergeTaskId
                    $queuedMerges = @($cur.snapshot.tasks | Where-Object { $_.status -eq 'MergeQueued' }).Count
                    if ($null -eq $activeMergeId -and $activeTests -eq 0)
                    {
                        Write-Host "  当前运行中任务已排空（保留排队中合并：$queuedMerges，排队中测试：$queuedTests），立即开始热切换。" -ForegroundColor Green
                        break
                    }

                    if ((Get-Date) -ge $deadline)
                    {
                        throw "等待当前运行中合并/测试排空超时（当前合并：$(if ($null -ne $activeMergeId) { "#$activeMergeId" } else { '无' })；运行中测试：$activeTests）。如确认强制切换请加 -ForceDuringMerge。"
                    }

                    Write-Host "  等待当前运行中任务完成（当前合并：$(if ($null -ne $activeMergeId) { "#$activeMergeId" } else { '无' })；运行中测试：$activeTests；保留排队合并：$queuedMerges、排队测试：$queuedTests）..." -ForegroundColor Yellow
                }
                else
                {
                    $mergingIds = @($cur.snapshot.tasks | Where-Object { $_.status -eq 'MergeQueued' } | ForEach-Object { "#$($_.id)" })
                    if ($mergingIds.Count -eq 0 -and $activeTests -eq 0)
                    {
                        break
                    }

                    if ((Get-Date) -ge $deadline)
                    {
                        throw "等待合并/测试队列排空超时（合并中：$($mergingIds -join ', ')；运行中托管测试：$activeTests）。如确认强制切换请加 -ForceDuringMerge。"
                    }

                    Write-Host "  旧版服务不支持局部排空，等待全部队列排空后再热切换（合并中：$(if ($mergingIds.Count -gt 0) { $mergingIds -join ', ' } else { '无' })；运行中测试：$activeTests）..." -ForegroundColor Yellow
                }

                Start-Sleep -Seconds 5
            }
        }
    }
}

$targetDir = Join-Path $agentBoardRoot 'Src\AgentBoard.Server\bin\Release\net10.0'
$oldRuntimeRoot = Join-Path $RepoRoot 'local\agent-board\old-runtime'
Cleanup-UnlockedOldRuntimes -OldRuntimeRoot $oldRuntimeRoot

if (-not $SkipRestart -and $ForceRestartAll)
{
    Write-Host "[3/6] 强制冷重启模式：停止全部 AgentBoard.Server.dll 进程..." -ForegroundColor Yellow
    $running = Get-CimInstance Win32_Process -Filter "Name = 'dotnet.exe'" |
        Where-Object { $_.CommandLine -and $_.CommandLine -like '*AgentBoard.Server.dll*' }
    foreach ($proc in $running)
    {
        Write-Host "  停止旧进程 PID=$($proc.ProcessId)..." -ForegroundColor Yellow
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
    }
    Start-Sleep -Milliseconds 600
}
elseif (Test-Path $targetDir)
{
    Write-Host "[3/6] 零中断准备：移走被运行中进程锁定的旧版 Release 文件（旧服务保持在线）..." -ForegroundColor Cyan
    $backupDir = Join-Path $oldRuntimeRoot (Get-Date -Format 'yyyyMMdd-HHmmss')
    $movedCount = 0
    foreach ($file in (Get-ChildItem -Path $targetDir -File -ErrorAction SilentlyContinue))
    {
        try
        {
            Remove-Item -Path $file.FullName -Force -ErrorAction Stop
        }
        catch
        {
            if (-not (Test-Path $backupDir))
            {
                New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
            }
            Move-Item -Path $file.FullName -Destination (Join-Path $backupDir $file.Name) -Force
            $movedCount++
        }
    }
    if ($movedCount -gt 0)
    {
        Write-Host "  已无锁腾挪 $movedCount 个被旧进程占用的文件至 $backupDir" -ForegroundColor DarkGray
    }
}

Write-Host "[4/6] 编译最新版 AgentBoard.sln (Release) 并同步插件到 $PluginTargetDir ..." -ForegroundColor Cyan
dotnet build (Join-Path $agentBoardRoot 'AgentBoard.sln') -c Release
if ($LASTEXITCODE -ne 0) { throw "dotnet build -c Release 失败（exit=$LASTEXITCODE）" }

$testGuardRoot = Join-Path $RepoRoot 'Tools\TestGuard'
$testGuardCsproj = Join-Path $testGuardRoot 'TestGuard.csproj'
$runTestGuardScript = Join-Path $testGuardRoot 'RunTestGuard.ps1'
if ((Test-Path -LiteralPath $testGuardCsproj -PathType Leaf) -and (Test-Path -LiteralPath $runTestGuardScript -PathType Leaf))
{
    $testGuardHash = (& pwsh -NoProfile -File $runTestGuardScript -RepoRoot $RepoRoot -PrintHash | Out-String).Trim()
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($testGuardHash))
    {
        throw "计算 Tools/TestGuard 指纹失败（exit=$LASTEXITCODE）"
    }

    $testGuardCacheRoot = Join-Path $RepoRoot 'local\agent-board\testguard-cache'
    $testGuardTargetDir = Join-Path $testGuardCacheRoot $testGuardHash
    $testGuardTargetDll = Join-Path $testGuardTargetDir 'TestGuard.dll'
    $testGuardTargetRuntime = Join-Path $testGuardTargetDir 'TestGuard.runtimeconfig.json'

    if (Test-Path -LiteralPath $testGuardCacheRoot -PathType Container)
    {
        foreach ($oldDir in (Get-ChildItem -Path $testGuardCacheRoot -Directory -ErrorAction SilentlyContinue))
        {
            if ($oldDir.Name -ne $testGuardHash)
            {
                try
                {
                    Remove-Item -Path $oldDir.FullName -Recurse -Force -ErrorAction Stop
                }
                catch
                {
                    # 旧版 TestGuard 仍在运行时安静跳过，留待下次清理。
                }
            }
        }
    }

    if (-not ((Test-Path -LiteralPath $testGuardTargetDll -PathType Leaf) -and (Test-Path -LiteralPath $testGuardTargetRuntime -PathType Leaf)))
    {
        Write-Host "  发布 TestGuard 零编译缓存（指纹=$testGuardHash）至 $testGuardTargetDir ..." -ForegroundColor Cyan
        New-Item -ItemType Directory -Force -Path $testGuardCacheRoot | Out-Null
        $stageDir = Join-Path $testGuardCacheRoot ("_stage_" + $testGuardHash + "_" + [guid]::NewGuid().ToString('N'))
        try
        {
            dotnet build $testGuardCsproj -c Release -o $stageDir --nologo
            if ($LASTEXITCODE -ne 0) { throw "TestGuard.csproj Release 发布失败（exit=$LASTEXITCODE）" }

            if (Test-Path -LiteralPath $testGuardTargetDir -PathType Container)
            {
                try
                {
                    Remove-Item -Path $testGuardTargetDir -Recurse -Force -ErrorAction Stop
                }
                catch
                {
                    # 并发占用时忽略删除失败，仅尝试覆盖缺失文件。
                }
            }

            if (-not (Test-Path -LiteralPath $testGuardTargetDir -PathType Container))
            {
                Move-Item -Path $stageDir -Destination $testGuardTargetDir -Force
            }
        }
        finally
        {
            if (Test-Path -LiteralPath $stageDir -PathType Container)
            {
                Remove-Item -Path $stageDir -Recurse -Force -ErrorAction SilentlyContinue
            }
        }
    }
    else
    {
        Write-Host "  TestGuard 零编译缓存已存在且指纹一致（$testGuardHash），跳过重复构建。" -ForegroundColor DarkGray
    }
}

$pluginSource = Join-Path $agentBoardRoot 'plugin'
New-Item -ItemType Directory -Force -Path $PluginTargetDir | Out-Null
Copy-Item -Path (Join-Path $pluginSource '*') -Destination $PluginTargetDir -Recurse -Force

if (-not $SkipRestart)
{
    Write-Host "[5/6] 瞬时热切换 --daemon 进程（保留全部 --wait-* 与 --mcp-stdio 进程）..." -ForegroundColor Cyan
    $serverDll = Join-Path $targetDir 'AgentBoard.Server.dll'
    $daemonProcs = Get-CimInstance Win32_Process -Filter "Name = 'dotnet.exe'" |
        Where-Object {
            $_.CommandLine -and
            $_.CommandLine -like '*AgentBoard.Server.dll*' -and
            $_.CommandLine -like '*--daemon*'
        }
    foreach ($proc in $daemonProcs)
    {
        Write-Host "  停止旧 daemon PID=$($proc.ProcessId)..." -ForegroundColor Yellow
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
    }
    Start-Sleep -Milliseconds 400

    # 启动新版前顺便清理一次可能被 McpStdioBridge --auto-start 抢先拉起但不确定版本的冗余 daemon，再以新版 DLL 启动
    # 启动 --daemon 时剥离当前终端可能携带的 Paseo 会话上下文，避免原会话归档后 daemon 继承失效的 Caller agent ID。
    $savedPaseoContext = @{}
    foreach ($varName in @('PASEO_AGENT_ID', 'PASEO_WORKSPACE_ID', 'PASEO_AGENT_CWD'))
    {
        $savedPaseoContext[$varName] = [Environment]::GetEnvironmentVariable($varName, 'Process')
        [Environment]::SetEnvironmentVariable($varName, $null, 'Process')
    }
    try
    {
        Start-Process -FilePath 'dotnet' `
            -ArgumentList @("`"$serverDll`"", '--daemon', '--host', $listenHost, '--port', "$listenPort", '--repo', "`"$RepoRoot`"") `
            -WindowStyle Hidden
    }
    finally
    {
        foreach ($entry in $savedPaseoContext.GetEnumerator())
        {
            [Environment]::SetEnvironmentVariable($entry.Key, $entry.Value, 'Process')
        }
    }

    Write-Host "[6/6] 健康检查、还原运行期配置并校验总单等待连接自动重连..." -ForegroundColor Cyan
    $ready = $false
    for ($i = 0; $i -lt 20; $i++)
    {
        Start-Sleep -Milliseconds 500
        if ($null -ne (Try-GetBoardSnapshot -BaseUrl $normalizedUrl))
        {
            $ready = $true
            break
        }
    }
    if (-not $ready)
    {
        throw "新版 AgentBoard.Server 在 10 秒内未响应 $normalizedUrl/api/board"
    }

    if (-not [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_LS_ADDRESS) -and -not [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_CSRF_TOKEN))
    {
        & (Join-Path $agentBoardRoot 'SyncAntigravity.ps1') -ServerUrl $normalizedUrl
    }

    if ($null -ne $prevRuntime)
    {
        $runtimeJson = $prevRuntime | ConvertTo-Json -Compress
        Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime" -ContentType 'application/json' -Body $runtimeJson -TimeoutSec 5 | Out-Null
        $queuesPausedByScript = $false
        Write-Host "  已还原运行期配置：dispatchPaused=$($prevRuntime.dispatchPaused), queuesPaused=False, maxConcurrency=$($prevRuntime.maxConcurrency)$(if ($prevRuntime.ContainsKey('maxConcurrentTestRuns')) { ", maxConcurrentTestRuns=$($prevRuntime.maxConcurrentTestRuns)" } else { '' })" -ForegroundColor DarkGray
    }

    if ($prevWaiterIds.Count -gt 0 -and -not $ForceRestartAll)
    {
        $reconnectDeadline = (Get-Date).AddSeconds([Math]::Max(3, $ReconnectWaitSeconds))
        $missingIds = @($prevWaiterIds)
        while ((Get-Date) -lt $reconnectDeadline)
        {
            $cur = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
            $connectedNow = if ($null -ne $cur -and $cur.PSObject.Properties['connectedWaiterTaskIds'] -and $null -ne $cur.connectedWaiterTaskIds) {
                @($cur.connectedWaiterTaskIds | ForEach-Object { [long]$_ })
            } else { @() }
            $missingIds = @($prevWaiterIds | Where-Object { $_ -notin $connectedNow })
            if ($missingIds.Count -eq 0) { break }
            Start-Sleep -Milliseconds 800
        }

        if ($missingIds.Count -eq 0)
        {
            Write-Host "  全部 $($prevWaiterIds.Count) 个总单等待连接已无感自动重连：$($prevWaiterIds -join ', ')" -ForegroundColor Green
        }
        else
        {
            Write-Warning "  以下总单等待连接在 $ReconnectWaitSeconds 秒内尚未重连：$($missingIds -join ', ')（请检查对应会话或刷新看板）"
        }
    }

    if ($prevMergeWaiterIds.Count -gt 0 -and -not $ForceRestartAll)
    {
        $cur = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
        $connectedMergeNow = if ($null -ne $cur -and $cur.PSObject.Properties['connectedMergeWaiterTaskIds'] -and $null -ne $cur.connectedMergeWaiterTaskIds) {
            @($cur.connectedMergeWaiterTaskIds | ForEach-Object { [long]$_ })
        } else { @() }
        Write-Host "  合并等待连接恢复状态：$($connectedMergeNow.Count)/$($prevMergeWaiterIds.Count) 在线（$($connectedMergeNow -join ', ')）" -ForegroundColor DarkGray
    }

    $models = Invoke-RestMethod -Uri "$normalizedUrl/api/models" -TimeoutSec 5
    $testQueue = Invoke-RestMethod -Uri "$normalizedUrl/api/tests/queue" -TimeoutSec 5
    Write-Host "健康检查通过：新版服务已响应（antigravity 模型数=$($models.antigravity.Count)，测试队列运行=$($testQueue.activeCount)/$($testQueue.maxConcurrentTestRuns)，已恢复排队=$($testQueue.queuedCount)）" -ForegroundColor Green
}
}
finally
{
    if ($queuesPausedByScript)
    {
        try
        {
            Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime" -ContentType 'application/json' -Body '{"queuesPaused":false}' -TimeoutSec 5 | Out-Null
            Write-Host "  已自动解除热更新队列暂停状态（queuesPaused=False）。" -ForegroundColor Yellow
        }
        catch
        {
            # 新旧服务切换中或已停机时忽略。
        }
    }
}

Write-Host "AgentBoard 本地发布完成！浏览器地址：$normalizedUrl" -ForegroundColor Green
