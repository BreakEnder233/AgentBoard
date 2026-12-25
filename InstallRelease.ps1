<#
.SYNOPSIS
    AgentBoard 零依赖发行版安装与修复脚本（目标机器无需安装 .NET SDK 或 Node.js）。
.DESCRIPTION
    1. 读取同目录 release-meta.json，将当前发行包部署到 ~/.agentboard/app/releases/v<version>/。
    2. 通过目录联接（Junction）~/.agentboard/app/current 指向最新激活版本，保证所有 Harness 的配置路径稳定不变。
    3. 自动初始化 ~/.agentboard/user-config.json，生成无需 dotnet 的 mcp-snippet.json，并按需接入本机已安装的 Harness（Antigravity / DeepSeek Harness / Paseo / Claude Code / Codex）。
    4. 兼容 Windows PowerShell 5.1 与 PowerShell 7 (pwsh)。
.EXAMPLE
    powershell -ExecutionPolicy Bypass -File InstallRelease.ps1
.EXAMPLE
    powershell -ExecutionPolicy Bypass -File InstallRelease.ps1 -Harness dsh,claude-code -DefaultAdapter deepseek-harness
.EXAMPLE
    powershell -ExecutionPolicy Bypass -File InstallRelease.ps1 -Uninstall
#>
[CmdletBinding()]
param(
    [string]$Harness = 'auto',
    [string]$RepoRoot = '',
    [string]$UserHome = '',
    [string]$ServerUrl = '',
    [string]$DefaultAdapter = '',
    [string]$AntigravityPluginDir = (Join-Path $HOME '.gemini/config/plugins/agent-board'),
    [string]$DshProfileDir = (Join-Path $HOME '.dsh/profiles/desktop'),
    [switch]$SkipRestart,
    [switch]$EnableLegacyMcp,
    [switch]$SkipPathUpdate,
    [switch]$Uninstall
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$packageRoot = [System.IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
if ([string]::IsNullOrWhiteSpace($UserHome))
{
    if (-not [string]::IsNullOrWhiteSpace($env:AGENTBOARD_HOME))
    {
        $UserHome = $env:AGENTBOARD_HOME
    }
    else
    {
        $UserHome = Join-Path $HOME '.agentboard'
    }
}
$UserHome = [System.IO.Path]::GetFullPath($UserHome)
$userConfigPath = Join-Path $UserHome 'user-config.json'
$appRoot = Join-Path $UserHome 'app'
$releasesRoot = Join-Path $appRoot 'releases'
$currentLink = Join-Path $appRoot 'current'

function Write-Utf8NoBomFile {
    param([string]$Path, [string]$Content)
    $parent = Split-Path -Parent $Path
    if (-not [string]::IsNullOrWhiteSpace($parent) -and -not (Test-Path -LiteralPath $parent))
    {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, $Content, $utf8NoBom)
}

function Read-OrInitUserConfig {
    param([string]$ConfigPath)
    if (Test-Path -LiteralPath $ConfigPath -PathType Leaf)
    {
        try
        {
            $raw = [System.IO.File]::ReadAllText($ConfigPath, [System.Text.Encoding]::UTF8)
            $parsed = $raw | ConvertFrom-Json
            if ($null -ne $parsed) { return $parsed }
        }
        catch
        {
            Write-Warning "读取 $ConfigPath 失败，将使用默认用户配置重建：$($_.Exception.Message)"
        }
    }

    return [PSCustomObject]@{
        version             = 1
        activeRepositoryId  = $null
        defaultAdapter      = 'auto'
        defaultModel        = ''
        defaultWorktreeRoot = ''
        serverHost          = '127.0.0.1'
        serverPort          = 18490
        repositories        = @()
    }
}

function Get-PropOrDefault {
    param([object]$Obj, [string]$Name, [object]$DefaultValue)
    if ($null -ne $Obj -and $Obj.PSObject.Properties[$Name] -and $null -ne $Obj.$Name)
    {
        return $Obj.$Name
    }
    return $DefaultValue
}

function Set-PropValue {
    param([object]$Obj, [string]$Name, [object]$Value)
    if ($Obj.PSObject.Properties[$Name])
    {
        $Obj.$Name = $Value
    }
    else
    {
        $Obj | Add-Member -NotePropertyName $Name -NotePropertyValue $Value -Force
    }
}

function Try-GetBoardSnapshot {
    param([string]$BaseUrl)
    try
    {
        return Invoke-RestMethod -Uri "$BaseUrl/api/board" -TimeoutSec 3
    }
    catch
    {
        return $null
    }
}

function Try-RequestGracefulShutdown {
    param([string]$BaseUrl)
    try
    {
        Invoke-RestMethod -Method Post -Uri "$BaseUrl/api/system/shutdown" -TimeoutSec 5 | Out-Null
        return $true
    }
    catch
    {
        return $false
    }
}

function Stop-AgentBoardDaemons {
    param([switch]$IncludeHelpers)

    # 1. 停止独立自包含发行版进程（AgentBoard.Server.exe）
    $exeProcs = @(Get-CimInstance Win32_Process -Filter "Name = 'AgentBoard.Server.exe'" -ErrorAction SilentlyContinue |
        Where-Object {
            $IncludeHelpers -or ($_.CommandLine -and $_.CommandLine -like '*--daemon*')
        })
    foreach ($proc in $exeProcs)
    {
        Write-Host "  停止 AgentBoard.Server.exe PID=$($proc.ProcessId)..." -ForegroundColor Yellow
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
    }

    # 2. 兼容停止旧版源码安装方式拉起的 dotnet 进程（AgentBoard.Server.dll）
    $dotnetProcs = @(Get-CimInstance Win32_Process -Filter "Name = 'dotnet.exe'" -ErrorAction SilentlyContinue |
        Where-Object {
            $_.CommandLine -and
            $_.CommandLine -like '*AgentBoard.Server.dll*' -and
            ($IncludeHelpers -or $_.CommandLine -like '*--daemon*')
        })
    foreach ($proc in $dotnetProcs)
    {
        Write-Host "  停止旧版 dotnet AgentBoard 进程 PID=$($proc.ProcessId)..." -ForegroundColor Yellow
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
    }
}

function Stop-RunningServiceGracefully {
    param([string]$BaseUrl)

    $online = Try-GetBoardSnapshot -BaseUrl $BaseUrl
    if ($null -ne $online)
    {
        Write-Host "  检测到后台服务在线，尝试优雅关闭..." -ForegroundColor Cyan
        $accepted = Try-RequestGracefulShutdown -BaseUrl $BaseUrl
        if ($accepted)
        {
            for ($i = 0; $i -lt 10; $i++)
            {
                Start-Sleep -Milliseconds 500
                if ($null -eq (Try-GetBoardSnapshot -BaseUrl $BaseUrl))
                {
                    break
                }
            }
        }
    }

    Stop-AgentBoardDaemons
    Start-Sleep -Milliseconds 400
}

function Remove-JunctionSafely {
    param([string]$JunctionPath)
    if ([string]::IsNullOrWhiteSpace($JunctionPath)) { return }
    $item = Get-Item -LiteralPath $JunctionPath -Force -ErrorAction SilentlyContinue
    if ($null -eq $item) { return }
    if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
    {
        # 直接删除重解析点本身（绝不递归删目标内容），兼容 PS 5.1/7、悬空联接及含空格路径
        if ($item.PSIsContainer)
        {
            [System.IO.Directory]::Delete($JunctionPath, $false)
        }
        else
        {
            [System.IO.File]::Delete($JunctionPath)
        }
    }
    else
    {
        throw "路径 $JunctionPath 已存在但不是目录联接（Junction），为避免误删数据已中止操作。"
    }
}

function Move-LockedReleaseFiles {
    param(
        [string]$TargetDir,
        [string]$OldRuntimeRoot
    )
    if (-not (Test-Path -LiteralPath $TargetDir)) { return }
    $backupDir = Join-Path $OldRuntimeRoot (Get-Date -Format 'yyyyMMdd-HHmmss')
    foreach ($file in @(Get-ChildItem -LiteralPath $TargetDir -File -Recurse -ErrorAction SilentlyContinue))
    {
        try
        {
            Remove-Item -LiteralPath $file.FullName -Force -ErrorAction Stop
        }
        catch
        {
            if (-not (Test-Path -LiteralPath $backupDir))
            {
                New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
            }
            $destFile = Join-Path $backupDir ("{0}.{1}" -f $file.Name, [Guid]::NewGuid().ToString('N').Substring(0, 6))
            [System.IO.File]::Move($file.FullName, $destFile)
        }
    }
}

function Copy-PackageDirectory {
    param(
        [string]$SourceDir,
        [string]$DestDir,
        [string]$OldRuntimeRoot = ''
    )

    New-Item -ItemType Directory -Force -Path $DestDir | Out-Null
    foreach ($item in @(Get-ChildItem -LiteralPath $SourceDir -Force))
    {
        $targetItem = Join-Path $DestDir $item.Name
        if ($item.PSIsContainer)
        {
            if (Test-Path -LiteralPath $targetItem)
            {
                try
                {
                    Remove-Item -LiteralPath $targetItem -Recurse -Force -ErrorAction Stop
                }
                catch
                {
                    if (-not [string]::IsNullOrWhiteSpace($OldRuntimeRoot))
                    {
                        Move-LockedReleaseFiles -TargetDir $targetItem -OldRuntimeRoot $OldRuntimeRoot
                    }
                    else
                    {
                        throw
                    }
                }
            }
            if (Test-Path -LiteralPath $targetItem)
            {
                Copy-Item -Path (Join-Path $item.FullName '*') -Destination $targetItem -Recurse -Force
            }
            else
            {
                Copy-Item -LiteralPath $item.FullName -Destination $targetItem -Recurse -Force
            }
        }
        else
        {
            Copy-Item -LiteralPath $item.FullName -Destination $targetItem -Force
        }
    }
}

function Resolve-PaseoCommandPath {
    $paseoCmd = Get-Command 'paseo' -ErrorAction SilentlyContinue
    if ($null -ne $paseoCmd -and -not [string]::IsNullOrWhiteSpace($paseoCmd.Source))
    {
        return $paseoCmd.Source
    }

    $paseoAppLocal = Join-Path $env:LOCALAPPDATA 'Programs\Paseo\resources\bin\paseo.cmd'
    if (Test-Path -LiteralPath $paseoAppLocal)
    {
        return $paseoAppLocal
    }

    return $null
}

function Remove-PathSafely {
    param([string]$TargetPath)
    if ([string]::IsNullOrWhiteSpace($TargetPath)) { return }
    $item = Get-Item -LiteralPath $TargetPath -Force -ErrorAction SilentlyContinue
    if ($null -eq $item) { return }
    if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
    {
        Remove-JunctionSafely -JunctionPath $TargetPath
        return
    }
    if ($item.PSIsContainer)
    {
        foreach ($child in @(Get-ChildItem -LiteralPath $TargetPath -Force -ErrorAction SilentlyContinue))
        {
            Remove-PathSafely -TargetPath $child.FullName
        }
        [System.IO.Directory]::Delete($TargetPath, $false)
    }
    else
    {
        Remove-Item -LiteralPath $TargetPath -Force -ErrorAction SilentlyContinue
    }
}

function Set-DirectoryJunction {
    param(
        [string]$LinkPath,
        [string]$TargetPath,
        [switch]$ReplaceExistingDirectory,
        [switch]$FallbackToCopyOnLock
    )
    $fullTarget = [System.IO.Path]::GetFullPath($TargetPath).TrimEnd('\', '/')
    $parentDir = Split-Path -Parent $LinkPath
    if (-not [string]::IsNullOrWhiteSpace($parentDir) -and -not (Test-Path -LiteralPath $parentDir))
    {
        New-Item -ItemType Directory -Force -Path $parentDir | Out-Null
    }

    $existingItem = Get-Item -LiteralPath $LinkPath -Force -ErrorAction SilentlyContinue
    if ($null -ne $existingItem)
    {
        if ($existingItem.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
        {
            $rawTarget = @($existingItem.Target | Where-Object { -not [string]::IsNullOrWhiteSpace([string]$_) }) | Select-Object -First 1
            if ($null -ne $rawTarget)
            {
                $cleanedTarget = ([string]$rawTarget) -replace '^\\\\\?\\', ''
                try
                {
                    $normalizedExisting = [System.IO.Path]::GetFullPath($cleanedTarget).TrimEnd('\', '/')
                    $cmp = if ($env:OS -eq 'Windows_NT') { [System.StringComparison]::OrdinalIgnoreCase } else { [System.StringComparison]::Ordinal }
                    if ([string]::Equals($normalizedExisting, $fullTarget, $cmp))
                    {
                        return
                    }
                }
                catch
                {
                    # 忽略旧联接目标解析异常，继续走重建逻辑。
                }
            }
            Remove-JunctionSafely -JunctionPath $LinkPath
        }
        elseif ($ReplaceExistingDirectory)
        {
            $tempDisplaced = "$LinkPath.replacing-$([Guid]::NewGuid().ToString('N').Substring(0, 6))"
            try
            {
                [System.IO.Directory]::Move($LinkPath, $tempDisplaced)
            }
            catch
            {
                if ($FallbackToCopyOnLock)
                {
                    Write-Warning "目录 $LinkPath 正被其他进程占用，跳过 Junction 替换并改为就地同步文件：$($_.Exception.Message)"
                    if (Test-Path -LiteralPath $fullTarget -PathType Container)
                    {
                        Copy-Item -Path (Join-Path $fullTarget '*') -Destination $LinkPath -Recurse -Force
                    }
                    return
                }
                throw
            }
            try
            {
                Remove-PathSafely -TargetPath $tempDisplaced
            }
            catch
            {
                Write-Warning "清理旧目录 $tempDisplaced 失败（忽略）：$($_.Exception.Message)"
            }
        }
        else
        {
            $displaced = "$LinkPath.bak-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
            Move-Item -LiteralPath $LinkPath -Destination $displaced -Force
        }
    }

    if ($env:OS -eq 'Windows_NT')
    {
        New-Item -ItemType Junction -Path $LinkPath -Target $fullTarget -Force | Out-Null
    }
    else
    {
        New-Item -ItemType SymbolicLink -Path $LinkPath -Target $fullTarget -Force | Out-Null
    }
}

function Ensure-UserPathContainsDirectory {
    param([string]$DirectoryPath)
    if ([string]::IsNullOrWhiteSpace($DirectoryPath)) { return }
    $normalizedTarget = [System.IO.Path]::GetFullPath($DirectoryPath).TrimEnd('\', '/')
    if ($env:OS -ne 'Windows_NT')
    {
        $procSep = [System.IO.Path]::PathSeparator
        $procPath = [Environment]::GetEnvironmentVariable('Path', 'Process')
        $procEntries = if (-not [string]::IsNullOrWhiteSpace($procPath)) { @($procPath.Split($procSep) | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }) } else { @() }
        if ($procEntries -notcontains $normalizedTarget)
        {
            [Environment]::SetEnvironmentVariable('Path', $(if ($procEntries.Count -gt 0) { ($normalizedTarget + $procSep + ($procEntries -join $procSep)) } else { $normalizedTarget }), 'Process')
            Write-Host "  提示：非 Windows 环境请将 CLI 目录加入 shell profile PATH：$normalizedTarget" -ForegroundColor Yellow
        }
        return
    }
    $currentUserPath = [Environment]::GetEnvironmentVariable('Path', 'User')
    $entries = @()
    if (-not [string]::IsNullOrWhiteSpace($currentUserPath))
    {
        $entries = @($currentUserPath.Split(';') | ForEach-Object { $_.Trim() } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
    }

    $alreadyPresent = $false
    foreach ($entry in $entries)
    {
        if ([string]::Equals($entry.TrimEnd('\', '/'), $normalizedTarget, [System.StringComparison]::OrdinalIgnoreCase))
        {
            $alreadyPresent = $true
            break
        }
    }

    if (-not $alreadyPresent)
    {
        $updatedUserPath = if ($entries.Count -gt 0) { ($entries + $normalizedTarget) -join ';' } else { $normalizedTarget }
        [Environment]::SetEnvironmentVariable('Path', $updatedUserPath, 'User')
        Write-Host "  已将 CLI 目录写入当前用户 PATH：$normalizedTarget" -ForegroundColor Green
    }

    $procPath = [Environment]::GetEnvironmentVariable('Path', 'Process')
    $procEntries = if (-not [string]::IsNullOrWhiteSpace($procPath)) { @($procPath.Split(';') | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }) } else { @() }
    $inProc = $false
    foreach ($entry in $procEntries)
    {
        if ([string]::Equals($entry.Trim().TrimEnd('\', '/'), $normalizedTarget, [System.StringComparison]::OrdinalIgnoreCase))
        {
            $inProc = $true
            break
        }
    }
    if (-not $inProc)
    {
        $newProcPath = if ([string]::IsNullOrWhiteSpace($procPath)) { $normalizedTarget } else { "$normalizedTarget;$procPath" }
        [Environment]::SetEnvironmentVariable('Path', $newProcPath, 'Process')
    }
}

function Remove-DirectoryFromUserPath {
    param([string]$DirectoryPath)
    if ([string]::IsNullOrWhiteSpace($DirectoryPath)) { return }
    $normalizedTarget = [System.IO.Path]::GetFullPath($DirectoryPath).TrimEnd('\', '/')
    $currentUserPath = [Environment]::GetEnvironmentVariable('Path', 'User')
    if ([string]::IsNullOrWhiteSpace($currentUserPath)) { return }

    $kept = @($currentUserPath.Split(';') |
        ForEach-Object { $_.Trim() } |
        Where-Object {
            -not [string]::IsNullOrWhiteSpace($_) -and
            (-not [string]::Equals($_.TrimEnd('\', '/'), $normalizedTarget, [System.StringComparison]::OrdinalIgnoreCase))
        })
    $updatedUserPath = $kept -join ';'
    if ($updatedUserPath -ne $currentUserPath)
    {
        [Environment]::SetEnvironmentVariable('Path', $updatedUserPath, 'User')
        Write-Host "  已从当前用户 PATH 移除：$normalizedTarget" -ForegroundColor Green
    }
}

function Sync-UserHomeSkillsAndRules {
    param(
        [string]$PluginRootDir,
        [string]$TargetUserHome
    )
    $rulesSource = Join-Path $PluginRootDir 'rules\AGENTS.md'
    if (Test-Path -LiteralPath $rulesSource -PathType Leaf)
    {
        Copy-Item -LiteralPath $rulesSource -Destination (Join-Path $TargetUserHome 'AGENTS.md') -Force
    }

    $srcSkillsDir = Join-Path $PluginRootDir 'skills'
    $userSkillsDir = Join-Path $TargetUserHome 'skills'
    if (Test-Path -LiteralPath $srcSkillsDir -PathType Container)
    {
        foreach ($skillName in @('agent-board-orchestrator', 'agent-board-ops'))
        {
            $expectedSkillDir = Join-Path $srcSkillsDir $skillName
            if (-not (Test-Path -LiteralPath $expectedSkillDir -PathType Container))
            {
                Write-Warning "源 Skill 目录缺少预期技能：$expectedSkillDir"
            }
        }
        Set-DirectoryJunction -LinkPath $userSkillsDir -TargetPath $srcSkillsDir -ReplaceExistingDirectory
    }

    foreach ($legacyPath in @(
        (Join-Path $TargetUserHome 'SKILL.md'),
        (Join-Path $TargetUserHome 'references')
    ))
    {
        Remove-PathSafely -TargetPath $legacyPath
    }
}

function Test-LegacyCliMcpRegistered {
    param(
        [string]$CliName,
        [string[]]$ProbeArgs
    )
    if ($null -eq (Get-Command $CliName -ErrorAction SilentlyContinue)) { return $false }
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try
    {
        $out = (& $CliName @ProbeArgs 2>$null | Out-String)
        return ($LASTEXITCODE -eq 0 -and $out -match 'agent-board')
    }
    catch
    {
        return $false
    }
    finally
    {
        $ErrorActionPreference = $prevEap
    }
}

function Get-AntigravityEagerMcpTools {
    param([string]$ServerExePath)

    $toolNames = @()
    if (-not [string]::IsNullOrWhiteSpace($ServerExePath) -and (Test-Path -LiteralPath $ServerExePath -PathType Leaf))
    {
        try
        {
            $rawJson = (& $ServerExePath --print-mcp-tools --mcp-mode ui-only 2>$null | Out-String).Trim()
            if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($rawJson))
            {
                $parsed = $rawJson | ConvertFrom-Json
                if ($null -ne $parsed)
                {
                    $toolNames = @($parsed | ForEach-Object { [string]$_ } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
                }
            }
        }
        catch
        {
            $toolNames = @()
        }
    }

    if ($toolNames.Count -eq 0)
    {
        $toolNames = @(
            'open_agent_board'
        )
    }

    $toolsMap = [ordered]@{}
    foreach ($toolName in $toolNames)
    {
        $toolsMap[$toolName] = [ordered]@{ eager = $true }
    }
    return $toolsMap
}

function Resolve-TargetHarnesses {
    param([string]$HarnessSpec, [string]$AgPluginDir, [string]$DshDir)
    $spec = if ([string]::IsNullOrWhiteSpace($HarnessSpec)) { 'auto' } else { $HarnessSpec.Trim().ToLowerInvariant() }
    if ($spec -eq 'none')
    {
        return @()
    }
    if ($spec -eq 'all')
    {
        return @('antigravity', 'dsh', 'paseo', 'claude-code', 'codex')
    }
    if ($spec -ne 'auto')
    {
        return @($spec.Split(',') | ForEach-Object { $_.Trim() } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
    }

    $detected = @()
    $geminiRoot = Join-Path $HOME '.gemini'
    if ((Test-Path -LiteralPath $geminiRoot) -or (Test-Path -LiteralPath $AgPluginDir))
    {
        $detected += 'antigravity'
    }
    if (Test-Path -LiteralPath (Join-Path $DshDir 'package.json'))
    {
        $detected += 'dsh'
    }
    if ($null -ne (Resolve-PaseoCommandPath) -or (Test-Path -LiteralPath (Join-Path $HOME '.paseo')))
    {
        $detected += 'paseo'
    }
    if ($null -ne (Get-Command 'claude' -ErrorAction SilentlyContinue))
    {
        $detected += 'claude-code'
    }
    if ($null -ne (Get-Command 'codex' -ErrorAction SilentlyContinue))
    {
        $detected += 'codex'
    }
    return $detected
}

# --- 卸载模式 ---
if ($Uninstall)
{
    Write-Host "正在卸载本地 AgentBoard 发行版插件接入（保留 $UserHome 下的历史工单数据）..." -ForegroundColor Yellow
    Stop-AgentBoardDaemons -IncludeHelpers

    if (Test-Path -LiteralPath $AntigravityPluginDir)
    {
        Remove-PathSafely -TargetPath $AntigravityPluginDir
        Write-Host "  已移除 Antigravity 插件目录：$AntigravityPluginDir" -ForegroundColor Green
    }

    $dshInstallCurrent = Join-Path $currentLink 'dsh-agent-board\InstallLocal.ps1'
    $dshInstallPkg = Join-Path $packageRoot 'dsh-agent-board\InstallLocal.ps1'
    $dshInstallScript = if (Test-Path -LiteralPath $dshInstallCurrent -PathType Leaf) { $dshInstallCurrent } else { $dshInstallPkg }
    if ((Test-Path -LiteralPath $dshInstallScript -PathType Leaf) -and (Test-Path -LiteralPath (Join-Path $DshProfileDir 'package.json')))
    {
        & $dshInstallScript -Action uninstall -ProfileDir $DshProfileDir
    }

    $binLinkUninstall = Join-Path $UserHome 'bin'
    if (-not $SkipPathUpdate)
    {
        Remove-DirectoryFromUserPath -DirectoryPath $binLinkUninstall
    }
    if (Test-Path -LiteralPath $binLinkUninstall)
    {
        $binItem = Get-Item -LiteralPath $binLinkUninstall -Force
        if ($binItem.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
        {
            Remove-JunctionSafely -JunctionPath $binLinkUninstall
            Write-Host "  已移除 CLI 联接：$binLinkUninstall" -ForegroundColor Green
        }
    }

    if (Test-Path -LiteralPath $currentLink)
    {
        $item = Get-Item -LiteralPath $currentLink -Force
        if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
        {
            Remove-JunctionSafely -JunctionPath $currentLink
            Write-Host "  已移除当前版本联接：$currentLink" -ForegroundColor Green
        }
    }

    Write-Host "卸载完成。如需彻底删除逐用户配置、已解压发行版与数据库，可手动删除：$UserHome" -ForegroundColor Green
    exit 0
}

# --- 1. 读取 release-meta.json ---
$metaPath = Join-Path $packageRoot 'release-meta.json'
if (-not (Test-Path -LiteralPath $metaPath -PathType Leaf))
{
    throw "未找到发行元数据文件：$metaPath。请确认正在解压后的 AgentBoard 发行包根目录运行 InstallRelease.ps1。"
}
$metaRaw = [System.IO.File]::ReadAllText($metaPath, [System.Text.Encoding]::UTF8)
$releaseMeta = $metaRaw | ConvertFrom-Json
$releaseVersion = [string](Get-PropOrDefault -Obj $releaseMeta -Name 'version' -DefaultValue '')
$releaseVersion = $releaseVersion.Trim() -replace '^[vV]', ''
if ([string]::IsNullOrWhiteSpace($releaseVersion))
{
    throw "release-meta.json 缺少有效的 version 字段：$metaPath"
}

$packageServerExe = Join-Path $packageRoot 'server\AgentBoard.Server.exe'
if (-not (Test-Path -LiteralPath $packageServerExe -PathType Leaf))
{
    throw "发行包不完整，缺少可执行文件：$packageServerExe"
}

Write-Host "=== AgentBoard 发行版安装（v$releaseVersion）===" -ForegroundColor Cyan

# --- 2. 初始化逐用户配置（~/.agentboard/user-config.json） ---
New-Item -ItemType Directory -Force -Path $UserHome | Out-Null
$userCfg = Read-OrInitUserConfig -ConfigPath $userConfigPath
$cfgDirty = -not (Test-Path -LiteralPath $userConfigPath -PathType Leaf)

if ([string]::IsNullOrWhiteSpace($ServerUrl))
{
    $cfgHost = [string](Get-PropOrDefault -Obj $userCfg -Name 'serverHost' -DefaultValue '127.0.0.1')
    if ([string]::IsNullOrWhiteSpace($cfgHost)) { $cfgHost = '127.0.0.1' }
    $cfgPort = [int](Get-PropOrDefault -Obj $userCfg -Name 'serverPort' -DefaultValue 18490)
    if ($cfgPort -lt 1024 -or $cfgPort -gt 65535) { $cfgPort = 18490 }
    $ServerUrl = "http://${cfgHost}:${cfgPort}"
}

$normalizedUrl = $ServerUrl.TrimEnd('/')
$parsedUri = [Uri]$normalizedUrl
$listenHost = if ([string]::IsNullOrWhiteSpace($parsedUri.Host)) { '127.0.0.1' } else { $parsedUri.Host }
$listenPort = if ($parsedUri.Port -gt 0) { $parsedUri.Port } else { 18490 }

$curHost = [string](Get-PropOrDefault -Obj $userCfg -Name 'serverHost' -DefaultValue '')
$curPort = [int](Get-PropOrDefault -Obj $userCfg -Name 'serverPort' -DefaultValue 0)
if ($curHost -ne $listenHost) { Set-PropValue -Obj $userCfg -Name 'serverHost' -Value $listenHost; $cfgDirty = $true }
if ($curPort -ne $listenPort) { Set-PropValue -Obj $userCfg -Name 'serverPort' -Value $listenPort; $cfgDirty = $true }
if (-not [string]::IsNullOrWhiteSpace($DefaultAdapter))
{
    Set-PropValue -Obj $userCfg -Name 'defaultAdapter' -Value $DefaultAdapter.Trim()
    $cfgDirty = $true
}

if ($cfgDirty)
{
    Write-Utf8NoBomFile -Path $userConfigPath -Content (($userCfg | ConvertTo-Json -Depth 12) + "`n")
}

$normalizedRepoRoot = ''
if (-not [string]::IsNullOrWhiteSpace($RepoRoot))
{
    $normalizedRepoRoot = [System.IO.Path]::GetFullPath($RepoRoot.Trim())
    if (-not (Test-Path -LiteralPath $normalizedRepoRoot -PathType Container))
    {
        throw "指定的仓库目录不存在：$normalizedRepoRoot"
    }
}

# --- 3. 复制发行包到 ~/.agentboard/app/releases/v<version>/ ---
$releaseTargetDir = [System.IO.Path]::GetFullPath((Join-Path $releasesRoot "v$releaseVersion"))
$isSameSourceDir = [string]::Equals($packageRoot.TrimEnd('\'), $releaseTargetDir.TrimEnd('\'), [System.StringComparison]::OrdinalIgnoreCase) -or
    [string]::Equals($packageRoot.TrimEnd('\'), $currentLink.TrimEnd('\'), [System.StringComparison]::OrdinalIgnoreCase)

$stoppedOldService = $false
if (-not $isSameSourceDir)
{
    # 若覆盖已存在的同版本目录，需先停止可能占用该目录文件的旧服务
    if ((Test-Path -LiteralPath $releaseTargetDir) -and (-not $SkipRestart))
    {
        Write-Host "[1/5] 停止现有后台服务以准备覆盖安装 v$releaseVersion..." -ForegroundColor Cyan
        Stop-RunningServiceGracefully -BaseUrl $normalizedUrl
        $stoppedOldService = $true
    }

    Write-Host "[2/5] 部署发行包至 $releaseTargetDir ..." -ForegroundColor Cyan
    New-Item -ItemType Directory -Force -Path $releasesRoot | Out-Null
    $releaseOldRuntimeRoot = Join-Path $appRoot '.old-runtime'
    if (Test-Path -LiteralPath $releaseOldRuntimeRoot)
    {
        foreach ($oldDir in @(Get-ChildItem -LiteralPath $releaseOldRuntimeRoot -Directory -ErrorAction SilentlyContinue))
        {
            try { Remove-Item -LiteralPath $oldDir.FullName -Recurse -Force -ErrorAction Stop } catch {}
        }
    }
    Copy-PackageDirectory -SourceDir $packageRoot -DestDir $releaseTargetDir -OldRuntimeRoot $releaseOldRuntimeRoot
}
else
{
    Write-Host "[2/5] 当前已在目标发行目录运行，跳过文件复制：$releaseTargetDir" -ForegroundColor DarkGray
}

# --- 4. 优雅停止旧版后台服务（如尚未停止） ---
if (-not $SkipRestart -and -not $stoppedOldService)
{
    Write-Host "[3/5] 停止现有后台服务准备切换版本..." -ForegroundColor Cyan
    Stop-RunningServiceGracefully -BaseUrl $normalizedUrl
    $stoppedOldService = $true
}
elseif ($SkipRestart)
{
    Write-Host "[3/5] 已跳过服务停启（-SkipRestart）。" -ForegroundColor DarkGray
}

# --- 5. 更新稳定目录联接 ~/.agentboard/app/current -> releases/v<version>，以及 ~/.agentboard/bin -> current/cli ---
Write-Host "[4/5] 切换当前版本联接并接入本机 Harness..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $appRoot | Out-Null
Set-DirectoryJunction -LinkPath $currentLink -TargetPath $releaseTargetDir

$serverExe = [System.IO.Path]::GetFullPath((Join-Path $currentLink 'server\AgentBoard.Server.exe'))
$serverExeSlash = $serverExe -replace '\\', '/'

$cliCurrentDir = Join-Path $currentLink 'cli'
$userBinLink = Join-Path $UserHome 'bin'
if (Test-Path -LiteralPath $cliCurrentDir -PathType Container)
{
    Set-DirectoryJunction -LinkPath $userBinLink -TargetPath $cliCurrentDir
    Write-Host "  已建立 CLI 原子联接：$userBinLink -> $cliCurrentDir" -ForegroundColor DarkGray
    if (-not $SkipPathUpdate)
    {
        Ensure-UserPathContainsDirectory -DirectoryPath $userBinLink
    }
}

# 落盘 ~/.agentboard/server-host.json 供 agentboard CLI 自动发现与拉起服务
$serverHostPath = Join-Path $UserHome 'server-host.json'
$serverHostObj = [ordered]@{
    serverUrl            = $normalizedUrl
    userHomeDirectory    = $UserHome
    executablePath       = $serverExe
    prefixArguments      = @()
    installRootDirectory = $currentLink
    installMode          = 'ReleaseBundle'
}
Write-Utf8NoBomFile -Path $serverHostPath -Content (($serverHostObj | ConvertTo-Json -Depth 6) + "`n")

# --- 6. 生成无需 dotnet 的通用 MCP 配置片段与 SKILL.md ---
$defaultUserHome = [System.IO.Path]::GetFullPath((Join-Path $HOME '.agentboard'))
$useCustomUserHome = -not [string]::Equals($UserHome, $defaultUserHome, [System.StringComparison]::OrdinalIgnoreCase)
$stdioArgs = @(
    '--mcp-stdio',
    '--auto-start',
    '--server-url',
    $normalizedUrl
)
if ($useCustomUserHome)
{
    $stdioArgs += @('--user-home', ($UserHome -replace '\\', '/'))
}

$mcpSnippetPath = Join-Path $UserHome 'mcp-snippet.json'
$mcpSnippetObj = [ordered]@{
    mcpServers = [ordered]@{
        'agent-board-http' = [ordered]@{
            type = 'http'
            url  = "$normalizedUrl/mcp"
        }
        'agent-board-stdio' = [ordered]@{
            command = $serverExeSlash
            args    = $stdioArgs
        }
    }
}
Write-Utf8NoBomFile -Path $mcpSnippetPath -Content (($mcpSnippetObj | ConvertTo-Json -Depth 10) + "`n")

Sync-UserHomeSkillsAndRules -PluginRootDir (Join-Path $currentLink 'plugin') -TargetUserHome $UserHome

$syncScriptCurrent = Join-Path $currentLink 'SyncAntigravity.ps1'
if (Test-Path -LiteralPath $syncScriptCurrent -PathType Leaf)
{
    Copy-Item -LiteralPath $syncScriptCurrent -Destination (Join-Path $UserHome 'SyncAntigravity.ps1') -Force
}

# --- 7. 按探测结果接入全部本机已安装 Harness ---
$targetHarnesses = @(Resolve-TargetHarnesses -HarnessSpec $Harness -AgPluginDir $AntigravityPluginDir -DshDir $DshProfileDir)
Write-Host "  目标 Harness 接入列表：$(if ($targetHarnesses.Count -gt 0) { $targetHarnesses -join ', ' } else { '仅核心服务（通用 Web + MCP）' })" -ForegroundColor DarkGray

foreach ($h in $targetHarnesses)
{
    switch ($h)
    {
        'antigravity' {
            $pluginSource = Join-Path $currentLink 'plugin'
            New-Item -ItemType Directory -Force -Path $AntigravityPluginDir | Out-Null
            foreach ($item in @(Get-ChildItem -LiteralPath $pluginSource))
            {
                if ($item.Name -eq 'mcp_config.template.json' -or $item.Name -eq 'mcp_config.json') { continue }
                $destItemPath = Join-Path $AntigravityPluginDir $item.Name
                if ($item.PSIsContainer)
                {
                    Set-DirectoryJunction -LinkPath $destItemPath -TargetPath $item.FullName -ReplaceExistingDirectory -FallbackToCopyOnLock
                }
                else
                {
                    Copy-Item -LiteralPath $item.FullName -Destination $destItemPath -Force
                }
            }

            $eagerTools = Get-AntigravityEagerMcpTools -ServerExePath $serverExe
            $agStdioArgs = @(
                '--mcp-stdio',
                '--auto-start',
                '--mcp-mode',
                'ui-only',
                '--server-url',
                $normalizedUrl
            )
            if ($useCustomUserHome)
            {
                $agStdioArgs += @('--user-home', ($UserHome -replace '\\', '/'))
            }
            $agMcpObj = [ordered]@{
                mcpServers = [ordered]@{
                    'agent-board' = [ordered]@{
                        command = $serverExeSlash
                        args    = $agStdioArgs
                        tools   = $eagerTools
                    }
                }
            }
            Write-Utf8NoBomFile -Path (Join-Path $AntigravityPluginDir 'mcp_config.json') -Content (($agMcpObj | ConvertTo-Json -Depth 10) + "`n")
            Write-Host "  [Antigravity] 已同步双 Skill、hooks.json 并生成 UI-Only mcp_config.json（Eager 工具：$($eagerTools.Keys -join ', ')）=> $AntigravityPluginDir" -ForegroundColor Green
        }
        'dsh' {
            $dshInstallScript = Join-Path $currentLink 'dsh-agent-board\InstallLocal.ps1'
            if ((Test-Path -LiteralPath $dshInstallScript -PathType Leaf) -and (Test-Path -LiteralPath (Join-Path $DshProfileDir 'package.json')))
            {
                & $dshInstallScript -Action install -ProfileDir $DshProfileDir
                Write-Host "  [DeepSeek Harness] 已完成本地插件接入 => $DshProfileDir" -ForegroundColor Green
            }
            else
            {
                Write-Host "  [DeepSeek Harness] 未找到 $DshProfileDir\package.json，已跳过自动注册。" -ForegroundColor Yellow
            }
        }
        'paseo' {
            $paseoPluginDir = Join-Path $currentLink 'paseo-agent-board'
            $paseoExe = Resolve-PaseoCommandPath
            $reloadedPaseoPlugin = $false
            if (-not [string]::IsNullOrWhiteSpace($paseoExe))
            {
                try
                {
                    $pluginListOut = (& $paseoExe plugin ls 2>$null | Out-String)
                    if ($LASTEXITCODE -eq 0 -and $pluginListOut -match '\bpaseo-agent-board\b')
                    {
                        & $paseoExe plugin reload paseo-agent-board 2>$null | Out-Null
                        if ($LASTEXITCODE -eq 0)
                        {
                            $reloadedPaseoPlugin = $true
                        }
                    }
                }
                catch
                {
                    $reloadedPaseoPlugin = $false
                }
            }
            if ($reloadedPaseoPlugin)
            {
                Write-Host "  [Paseo] 插件目录已就绪并已热重载 paseo-agent-board：$paseoPluginDir" -ForegroundColor Green
            }
            else
            {
                Write-Host "  [Paseo] 插件目录已就绪：$paseoPluginDir（在 Paseo 插件设置中添加该本地目录即可；自定义端口时配置 AGENTBOARD_SERVER_URL=$normalizedUrl）。" -ForegroundColor Green
            }
        }
        'claude-code' {
            if ($EnableLegacyMcp)
            {
                if ($null -ne (Get-Command 'claude' -ErrorAction SilentlyContinue))
                {
                    try
                    {
                        & claude mcp add --transport http agent-board "$normalizedUrl/mcp" 2>$null | Out-Null
                        if ($LASTEXITCODE -eq 0)
                        {
                            Write-Host "  [Claude Code] 已按兼容开关注册 MCP 服务 agent-board => $normalizedUrl/mcp" -ForegroundColor Green
                        }
                        else
                        {
                            Write-Host "  [Claude Code] MCP 项可能已存在，可按需运行：claude mcp add --transport http agent-board $normalizedUrl/mcp" -ForegroundColor DarkGray
                        }
                    }
                    catch
                    {
                        Write-Host "  [Claude Code] 可手动运行：claude mcp add --transport http agent-board $normalizedUrl/mcp" -ForegroundColor Yellow
                    }
                }
                else
                {
                    Write-Host "  [Claude Code] 未检测到 claude CLI，可稍后运行：claude mcp add --transport http agent-board $normalizedUrl/mcp" -ForegroundColor Yellow
                }
            }
            else
            {
                Write-Host "  [Claude Code] 默认通过 agentboard CLI（$userBinLink）接入，已跳过 MCP 注册（如需兼容 MCP 请传 -EnableLegacyMcp）。" -ForegroundColor Green
                if (Test-LegacyCliMcpRegistered -CliName 'claude' -ProbeArgs @('mcp', 'get', 'agent-board'))
                {
                    Write-Host "  [提示] 检测到 Claude Code 仍注册有旧版 MCP 服务 agent-board，建议清理：claude mcp remove agent-board" -ForegroundColor Yellow
                }
            }
        }
        'codex' {
            if ($EnableLegacyMcp)
            {
                if ($null -ne (Get-Command 'codex' -ErrorAction SilentlyContinue))
                {
                    try
                    {
                        & codex mcp add agent-board --url "$normalizedUrl/mcp" 2>$null | Out-Null
                        if ($LASTEXITCODE -eq 0)
                        {
                            Write-Host "  [Codex] 已按兼容开关注册 MCP 服务 agent-board => $normalizedUrl/mcp" -ForegroundColor Green
                        }
                        else
                        {
                            Write-Host "  [Codex] MCP 项可能已存在，可参考 $mcpSnippetPath 或运行：codex mcp add agent-board --url $normalizedUrl/mcp" -ForegroundColor DarkGray
                        }
                    }
                    catch
                    {
                        Write-Host "  [Codex] 可参考 $mcpSnippetPath 或手动运行：codex mcp add agent-board --url $normalizedUrl/mcp" -ForegroundColor Yellow
                    }
                }
                else
                {
                    Write-Host "  [Codex] 未检测到 codex CLI，可参考 $mcpSnippetPath 手动接入。" -ForegroundColor Yellow
                }
            }
            else
            {
                Write-Host "  [Codex] 默认通过 agentboard CLI（$userBinLink）接入，已跳过 MCP 注册（如需兼容 MCP 请传 -EnableLegacyMcp）。" -ForegroundColor Green
                if (Test-LegacyCliMcpRegistered -CliName 'codex' -ProbeArgs @('mcp', 'get', 'agent-board'))
                {
                    Write-Host "  [提示] 检测到 Codex 仍注册有旧版 MCP 服务 agent-board，建议清理：codex mcp remove agent-board" -ForegroundColor Yellow
                }
            }
        }
        default {
            Write-Warning "  未知 Harness 名称 '$h'，已跳过（支持：antigravity, dsh, paseo, claude-code, codex）。"
        }
    }
}

# --- 8. 启动后台服务与健康检查 ---
if (-not $SkipRestart)
{
    Write-Host "[5/5] 启动 AgentBoard 后台服务（--daemon）并进行健康检查..." -ForegroundColor Cyan

    $savedPaseoContext = @{}
    foreach ($varName in @('PASEO_AGENT_ID', 'PASEO_WORKSPACE_ID', 'PASEO_AGENT_CWD'))
    {
        $savedPaseoContext[$varName] = [Environment]::GetEnvironmentVariable($varName, 'Process')
        [Environment]::SetEnvironmentVariable($varName, $null, 'Process')
    }
    try
    {
        $daemonArgs = @('--daemon', '--host', $listenHost, '--port', "$listenPort", '--user-home', "`"$UserHome`"")
        if (-not [string]::IsNullOrWhiteSpace($normalizedRepoRoot))
        {
            $daemonArgs += @('--repo', "`"$normalizedRepoRoot`"")
        }
        Start-Process -FilePath $serverExe -ArgumentList $daemonArgs -WindowStyle Hidden
    }
    finally
    {
        foreach ($entry in $savedPaseoContext.GetEnumerator())
        {
            [Environment]::SetEnvironmentVariable($entry.Key, $entry.Value, 'Process')
        }
    }

    $readyPayload = $null
    for ($i = 0; $i -lt 24; $i++)
    {
        Start-Sleep -Milliseconds 500
        $readyPayload = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
        if ($null -ne $readyPayload) { break }
    }
    if ($null -eq $readyPayload)
    {
        throw "新版 AgentBoard.Server 在 12 秒内未响应 $normalizedUrl/api/board"
    }

    $isInPaseoSession = (-not [string]::IsNullOrWhiteSpace($env:PASEO_AGENT_ID)) -or (-not [string]::IsNullOrWhiteSpace($env:PASEO_WORKSPACE_ID))
    if ((-not $isInPaseoSession) -and (-not [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_LS_ADDRESS)) -and (-not [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_CSRF_TOKEN)))
    {
        if (Test-Path -LiteralPath $syncScriptCurrent -PathType Leaf)
        {
            & $syncScriptCurrent -ServerUrl $normalizedUrl -UserHome $UserHome
        }
    }

    $readyAdapters = @()
    if ($readyPayload.PSObject.Properties['adapters'] -and $null -ne $readyPayload.adapters)
    {
        $readyAdapters = @($readyPayload.adapters | Where-Object { $_.isAvailable } | ForEach-Object { $_.displayName })
    }
    $repoCount = if ($readyPayload.PSObject.Properties['repositories'] -and $null -ne $readyPayload.repositories) { @($readyPayload.repositories).Count } else { 0 }
    $repoSummary = if ($readyPayload.PSObject.Properties['hasActiveRepository'] -and $readyPayload.hasActiveRepository -and $readyPayload.PSObject.Properties['snapshot'] -and $null -ne $readyPayload.snapshot) {
        "$($readyPayload.snapshot.repositoryName)（共 $repoCount 个已登记仓库）"
    } else {
        "无仓库模式（打开浏览器后可直接添加或新建 Git 仓库）"
    }

    Write-Host ""
    Write-Host "AgentBoard 发行版安装完成（v$releaseVersion）！" -ForegroundColor Green
    Write-Host "  浏览器看板  : $normalizedUrl" -ForegroundColor Cyan
    Write-Host "  MCP HTTP    : $normalizedUrl/mcp" -ForegroundColor Cyan
    Write-Host "  可执行路径  : $serverExe" -ForegroundColor DarkGray
    Write-Host "  版本联接    : $currentLink -> $releaseTargetDir" -ForegroundColor DarkGray
    Write-Host "  用户配置    : $userConfigPath" -ForegroundColor DarkGray
    Write-Host "  MCP 配置片段: $mcpSnippetPath" -ForegroundColor DarkGray
    Write-Host "  当前仓库    : $repoSummary" -ForegroundColor DarkGray
    Write-Host "  就绪环境    : $(if ($readyAdapters.Count -gt 0) { $readyAdapters -join ', ' } else { '暂无（可在看板右上角配置或启动对应 Harness）' })" -ForegroundColor DarkGray
}
else
{
    Write-Host ""
    Write-Host "AgentBoard 发行版文件与 Harness 配置部署完成（v$releaseVersion，已跳过服务重启）。" -ForegroundColor Green
    Write-Host "  可执行路径  : $serverExe" -ForegroundColor DarkGray
    Write-Host "  版本联接    : $currentLink -> $releaseTargetDir" -ForegroundColor DarkGray
    Write-Host "  MCP 配置片段: $mcpSnippetPath" -ForegroundColor DarkGray
}

$global:LASTEXITCODE = 0
exit 0
