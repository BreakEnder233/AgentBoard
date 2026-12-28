<#
.SYNOPSIS
    AgentBoard 一站式安装、配置与零中断热更新脚本（单脚本完成前端/服务端构建、逐用户配置初始化、多 Harness 按需接入与后台服务启停）。
.DESCRIPTION
    1. 所有逐用户配置与多仓库隔离数据默认存放在 ~/.agentboard/（不修改也不污染任何 Git 仓库）。
    2. 支持无仓库启动（不传 -RepoRoot 时复用已有用户配置，或以无仓库模式启动，随后在看板界面中添加或新建任意本地 Git 仓库）。
    3. 不绑定 Antigravity：-Harness auto 会自动探测本机已安装的 Harness（Antigravity / DeepSeek Harness / Paseo / Claude Code / Codex）并仅接入已安装环境，同时生成通用 MCP 配置片段供任意客户端使用。
    4. 若后台服务已在线，自动执行局部排空与无锁腾挪，实现 0 秒停机热更新。
.EXAMPLE
    pwsh -File Install.ps1
.EXAMPLE
    pwsh -File Install.ps1 -Harness dsh,claude-code -DefaultAdapter deepseek-harness
.EXAMPLE
    pwsh -File Install.ps1 -RepoRoot D:\Workspace\MyRepo
.EXAMPLE
    pwsh -File Install.ps1 -Uninstall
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
    [string]$ClaudeSkillsDir = (Join-Path $HOME '.claude/skills'),
    [string]$CodexSkillsDir = (Join-Path $HOME '.codex/skills'),
    [string]$PaseoSkillsDir = (Join-Path $HOME '.paseo/skills'),
    [string]$DshSkillsDir = '',
    [switch]$SkipUiBuild,
    [switch]$SkipRestart,
    [switch]$ForceDuringMerge,
    [int]$MergeDrainTimeoutSeconds = 0,
    [switch]$ForceRestartAll,
    [int]$ReconnectWaitSeconds = 15,
    [switch]$EnableLegacyMcp,
    [switch]$SkipPathUpdate,
    [switch]$Uninstall
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$agentBoardRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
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
        version = 1
        activeRepositoryId = $null
        defaultAdapter = 'auto'
        defaultModel = ''
        defaultWorktreeRoot = ''
        serverHost = '127.0.0.1'
        serverPort = 18490
        repositories = @()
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

function Try-GetReposStatus {
    param([string]$BaseUrl)
    try
    {
        return Invoke-RestMethod -Uri "$BaseUrl/api/repos" -TimeoutSec 3
    }
    catch
    {
        return $null
    }
}

function Cleanup-UnlockedOldRuntimes {
    param([string]$OldRuntimeRoot)
    if (-not (Test-Path -LiteralPath $OldRuntimeRoot)) { return }
    foreach ($dir in (Get-ChildItem -Path $OldRuntimeRoot -Directory -ErrorAction SilentlyContinue))
    {
        try
        {
            Remove-Item -Path $dir.FullName -Recurse -Force -ErrorAction Stop
        }
        catch
        {
            # 旧进程仍在占用时静默跳过，留待下次清理。
        }
    }
}

function Stop-AgentBoardDaemons {
    param([switch]$IncludeHelpers)
    $running = Get-CimInstance Win32_Process -Filter "Name = 'dotnet.exe' OR Name = 'AgentBoard.Server.exe'" -ErrorAction SilentlyContinue |
        Where-Object {
            $_.CommandLine -and
            ($_.CommandLine -like '*AgentBoard.Server.dll*' -or $_.Name -ieq 'AgentBoard.Server.exe') -and
            ($IncludeHelpers -or $_.CommandLine -like '*--daemon*')
        }
    foreach ($proc in $running)
    {
        Write-Host "  停止 AgentBoard 进程 PID=$($proc.ProcessId)..." -ForegroundColor Yellow
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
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

function Move-LockedRuntimeFiles {
    param(
        [string]$TargetDir,
        [string]$OldRuntimeRoot,
        [string]$Label
    )
    if (-not (Test-Path -LiteralPath $TargetDir)) { return }
    Write-Host "  无锁腾挪旧版 $Label 运行时至 $OldRuntimeRoot ..." -ForegroundColor DarkGray
    $backupDir = Join-Path $OldRuntimeRoot (Get-Date -Format 'yyyyMMdd-HHmmss')
    $movedCount = 0
    foreach ($file in (Get-ChildItem -Path $TargetDir -File -ErrorAction SilentlyContinue))
    {
        try
        {
            Remove-Item -Path $file.FullName -Force -ErrorAction Stop
        }
        catch
        {
            if (-not (Test-Path -LiteralPath $backupDir))
            {
                New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
            }
            $destBackupFile = Join-Path $backupDir $file.Name
            if (Test-Path -LiteralPath $destBackupFile)
            {
                $destBackupFile = Join-Path $backupDir ("{0}.{1}" -f $file.Name, [Guid]::NewGuid().ToString('N').Substring(0, 6))
            }
            # 兼容 Windows PowerShell 5.1 (.NET Framework 4.x) 与 pwsh (.NET 8+)：仅使用 2 参数 Move 重载
            [System.IO.File]::Move($file.FullName, $destBackupFile)
            $movedCount++
        }
    }
    if ($movedCount -gt 0)
    {
        Write-Host "  [$Label] 已腾挪 $movedCount 个被旧进程占用的文件。" -ForegroundColor DarkGray
    }
}

function Remove-JunctionSafely {
    param([string]$JunctionPath)
    if ([string]::IsNullOrWhiteSpace($JunctionPath)) { return }
    $item = Get-Item -LiteralPath $JunctionPath -Force -ErrorAction SilentlyContinue
    if ($null -eq $item) { return }
    if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
    {
        # 直接删除重解析点本身（绝不递归删目标内容），兼容 PS 5.1/7、悬空联接及文件软链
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

    # 清理旧单体 SKILL.md 与 references/（skills/ 已整体通过安全联接指向单一事实源）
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
    param([string]$ServerDllPath)

    $toolNames = @()
    if (-not [string]::IsNullOrWhiteSpace($ServerDllPath) -and (Test-Path -LiteralPath $ServerDllPath -PathType Leaf))
    {
        try
        {
            $rawJson = (& dotnet $ServerDllPath --print-mcp-tools --mcp-mode ui-only 2>$null | Out-String).Trim()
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
        $items = @($spec.Split(',') | ForEach-Object { $_.Trim() } | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
        return $items
    }

    # auto 模式：仅探测本机实际已安装的 Harness，绝不强行绑定 Antigravity。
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

$script:ManagedSkillWhitelistPrefixes = @('agent-board-*', 'desk-*')

function Test-IsManagedSkillName {
    param([string]$SkillName)
    if ([string]::IsNullOrWhiteSpace($SkillName)) { return $false }
    foreach ($pattern in $script:ManagedSkillWhitelistPrefixes)
    {
        if ($SkillName -ilike $pattern)
        {
            return $true
        }
    }
    return $false
}

function Get-ManagedSourceSkillDirectories {
    param([string]$SourceSkillsDir)
    if ([string]::IsNullOrWhiteSpace($SourceSkillsDir) -or -not (Test-Path -LiteralPath $SourceSkillsDir -PathType Container))
    {
        return @()
    }
    return @(Get-ChildItem -LiteralPath $SourceSkillsDir -Directory -ErrorAction SilentlyContinue |
        Where-Object { Test-IsManagedSkillName -SkillName $_.Name } |
        Sort-Object -Property Name)
}

function Sync-ManagedSkillSubdirectories {
    param(
        [string]$SourceSkillsDir,
        [string]$TargetSkillsDir,
        [string]$Label = ''
    )
    if ([string]::IsNullOrWhiteSpace($SourceSkillsDir) -or [string]::IsNullOrWhiteSpace($TargetSkillsDir))
    {
        return @()
    }
    if (-not (Test-Path -LiteralPath $SourceSkillsDir -PathType Container))
    {
        Write-Warning "源 Skill 目录不存在，跳过受管技能同步：$SourceSkillsDir"
        return @()
    }

    $managedSources = @(Get-ManagedSourceSkillDirectories -SourceSkillsDir $SourceSkillsDir)
    if ($managedSources.Count -eq 0)
    {
        return @()
    }

    # 严禁整体覆盖用户自有父目录：若目标父目录自身是旧版整目录联接，仅解绑该联接并改建真实父目录承载白名单子目录
    $existingTarget = Get-Item -LiteralPath $TargetSkillsDir -Force -ErrorAction SilentlyContinue
    if ($null -ne $existingTarget)
    {
        if ($existingTarget.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
        {
            Remove-JunctionSafely -JunctionPath $TargetSkillsDir
            New-Item -ItemType Directory -Force -Path $TargetSkillsDir | Out-Null
        }
        elseif (-not $existingTarget.PSIsContainer)
        {
            throw "目标技能路径 $TargetSkillsDir 已存在但不是目录，已中止以避免破坏用户文件。"
        }
    }
    else
    {
        New-Item -ItemType Directory -Force -Path $TargetSkillsDir | Out-Null
    }

    $expectedNames = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    foreach ($src in $managedSources)
    {
        [void]$expectedNames.Add($src.Name)
    }

    # 清理目标父目录中已过期的受管白名单子目录（仅限目录/重解析点且命中 agent-board-* / desk-*，绝不触碰用户自有文件与技能）
    foreach ($existingChild in @(Get-ChildItem -LiteralPath $TargetSkillsDir -Force -ErrorAction SilentlyContinue))
    {
        $isDirOrLink = $existingChild.PSIsContainer -or [bool]($existingChild.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
        if ($isDirOrLink -and (Test-IsManagedSkillName -SkillName $existingChild.Name) -and (-not $expectedNames.Contains($existingChild.Name)))
        {
            Remove-PathSafely -TargetPath $existingChild.FullName
        }
    }

    $syncedNames = @()
    foreach ($src in $managedSources)
    {
        $destSkillPath = Join-Path $TargetSkillsDir $src.Name
        Set-DirectoryJunction -LinkPath $destSkillPath -TargetPath $src.FullName -ReplaceExistingDirectory -FallbackToCopyOnLock
        $syncedNames += $src.Name
    }

    if (-not [string]::IsNullOrWhiteSpace($Label) -and $syncedNames.Count -gt 0)
    {
        Write-Host "  [$Label] 已按白名单（agent-board-*, desk-*）精准同步 $($syncedNames.Count) 项受管技能（$($syncedNames -join ', ')）=> $TargetSkillsDir" -ForegroundColor Green
    }

    return $syncedNames
}

function Remove-ManagedSkillSubdirectories {
    param(
        [string]$TargetSkillsDir,
        [string]$Label = ''
    )
    if ([string]::IsNullOrWhiteSpace($TargetSkillsDir)) { return @() }
    $existingTarget = Get-Item -LiteralPath $TargetSkillsDir -Force -ErrorAction SilentlyContinue
    if ($null -eq $existingTarget -or -not $existingTarget.PSIsContainer)
    {
        return @()
    }
    if ($existingTarget.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
    {
        # 不直接穿透重解析点删除源内容
        return @()
    }

    $removedNames = @()
    foreach ($child in @(Get-ChildItem -LiteralPath $TargetSkillsDir -Force -ErrorAction SilentlyContinue))
    {
        $isDirOrLink = $child.PSIsContainer -or [bool]($child.Attributes -band [System.IO.FileAttributes]::ReparsePoint)
        if ($isDirOrLink -and (Test-IsManagedSkillName -SkillName $child.Name))
        {
            Remove-PathSafely -TargetPath $child.FullName
            $removedNames += $child.Name
        }
    }

    if (-not [string]::IsNullOrWhiteSpace($Label) -and $removedNames.Count -gt 0)
    {
        Write-Host "  [$Label] 已精确卸载 $($removedNames.Count) 项受管技能（$($removedNames -join ', ')），保留用户自有目录：$TargetSkillsDir" -ForegroundColor Green
    }

    return $removedNames
}

$effectiveDshSkillsDir = if (-not [string]::IsNullOrWhiteSpace($DshSkillsDir)) {
    $DshSkillsDir
} elseif (-not [string]::IsNullOrWhiteSpace($DshProfileDir)) {
    Join-Path $DshProfileDir 'skills'
} else {
    ''
}

# --- 卸载模式 ---
if ($Uninstall)
{
    Write-Host "正在卸载本地 AgentBoard 插件接入（保留 $UserHome 下的历史工单数据）..." -ForegroundColor Yellow
    Stop-AgentBoardDaemons -IncludeHelpers

    if (Test-Path -LiteralPath $AntigravityPluginDir)
    {
        Remove-ManagedSkillSubdirectories -TargetSkillsDir (Join-Path $AntigravityPluginDir 'skills') -Label 'Antigravity' | Out-Null
        Remove-PathSafely -TargetPath $AntigravityPluginDir
        Write-Host "  已移除 Antigravity 插件目录：$AntigravityPluginDir" -ForegroundColor Green
    }

    Remove-ManagedSkillSubdirectories -TargetSkillsDir $ClaudeSkillsDir -Label 'Claude Code' | Out-Null
    Remove-ManagedSkillSubdirectories -TargetSkillsDir $CodexSkillsDir -Label 'Codex' | Out-Null
    Remove-ManagedSkillSubdirectories -TargetSkillsDir $PaseoSkillsDir -Label 'Paseo' | Out-Null
    Remove-ManagedSkillSubdirectories -TargetSkillsDir $effectiveDshSkillsDir -Label 'DeepSeek Harness' | Out-Null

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

    $dshInstallScript = Join-Path $agentBoardRoot 'dsh-agent-board\InstallLocal.ps1'
    if ((Test-Path -LiteralPath $dshInstallScript) -and (Test-Path -LiteralPath (Join-Path $DshProfileDir 'package.json')))
    {
        & $dshInstallScript -Action uninstall -ProfileDir $DshProfileDir
    }

    Write-Host "卸载完成。如需彻底删除逐用户配置与数据库，可手动删除：$UserHome" -ForegroundColor Green
    exit 0
}

# --- 前置环境检查 ---
if ($null -eq (Get-Command 'dotnet' -ErrorAction SilentlyContinue))
{
    throw "未检测到 dotnet CLI，请先安装 .NET 10 SDK 后再运行 Install.ps1。"
}
if (-not $SkipUiBuild -and $null -eq (Get-Command 'npm' -ErrorAction SilentlyContinue))
{
    throw "未检测到 npm，请先安装 Node.js（或传 -SkipUiBuild 跳过前端构建）。"
}

# --- 初始化逐用户配置（~/.agentboard/user-config.json） ---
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

# 将拆分后的双角色 Skill（agent-board-orchestrator / agent-board-ops）与全局硬边界规则 AGENTS.md 复制到用户目录
Sync-UserHomeSkillsAndRules -PluginRootDir (Join-Path $agentBoardRoot 'plugin') -TargetUserHome $UserHome

# 规范化可选 -RepoRoot（不传则不强绑任何仓库，允许无仓库启动）
$normalizedRepoRoot = ''
if (-not [string]::IsNullOrWhiteSpace($RepoRoot))
{
    $normalizedRepoRoot = [System.IO.Path]::GetFullPath($RepoRoot.Trim())
    if (-not (Test-Path -LiteralPath $normalizedRepoRoot -PathType Container))
    {
        throw "指定的仓库目录不存在：$normalizedRepoRoot"
    }
}

Write-Host "[1/6] 构建统一前端（Web + MCP App，0 秒停机）..." -ForegroundColor Cyan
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
$pausedRepoIds = New-Object 'System.Collections.Generic.List[string]'

try
{
    if (-not $SkipRestart)
    {
        Write-Host "[2/6] 检查现有后台服务并按需排空在途合并/测试..." -ForegroundColor Cyan
        $prevBoard = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
        if ($null -ne $prevBoard -and $null -ne $prevBoard.snapshot)
        {
            if ($prevBoard.PSObject.Properties['connectedWaiterTaskIds'] -and $null -ne $prevBoard.connectedWaiterTaskIds)
            {
                $prevWaiterIds = @($prevBoard.connectedWaiterTaskIds | ForEach-Object { [long]$_ })
            }
            if ($prevBoard.PSObject.Properties['connectedMergeWaiterTaskIds'] -and $null -ne $prevBoard.connectedMergeWaiterTaskIds)
            {
                $prevMergeWaiterIds = @($prevBoard.connectedMergeWaiterTaskIds | ForEach-Object { [long]$_ })
            }

            $prevQueuesPaused = $false
            if ($prevBoard.snapshot.PSObject.Properties['queuesPaused'] -and $null -ne $prevBoard.snapshot.queuesPaused)
            {
                $prevQueuesPaused = [bool]$prevBoard.snapshot.queuesPaused
            }

            $prevRuntime = @{
                dispatchPaused = [bool]$prevBoard.snapshot.dispatchPaused
                maxConcurrency = [int]$prevBoard.snapshot.maxConcurrency
                queuesPaused = $prevQueuesPaused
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
                    # 暂停所有已加载且原本未暂停的仓库接取新合并与测试，避免多仓热更新时遗漏后台仓库的在途验证，也不误覆盖原本已暂停/休眠的仓库。
                    $reposInfo = Try-GetReposStatus -BaseUrl $normalizedUrl
                    $loadedRepos = @()
                    if ($null -ne $reposInfo -and $reposInfo.PSObject.Properties['repositories'] -and $null -ne $reposInfo.repositories)
                    {
                        $loadedRepos = @($reposInfo.repositories | Where-Object { $_.isLoaded })
                    }
                    if ($loadedRepos.Count -gt 0)
                    {
                        foreach ($r in $loadedRepos)
                        {
                            $rid = [string]$r.id
                            $wasPaused = $false
                            if ($r.PSObject.Properties['queuesPaused'] -and $null -ne $r.queuesPaused)
                            {
                                $wasPaused = [bool]$r.queuesPaused
                            }
                            else
                            {
                                try
                                {
                                    $repoBoard = Invoke-RestMethod -Uri "$normalizedUrl/api/board?repo=$([Uri]::EscapeDataString($rid))" -TimeoutSec 3
                                    if ($null -ne $repoBoard -and $null -ne $repoBoard.snapshot -and $repoBoard.snapshot.PSObject.Properties['queuesPaused'] -and $null -ne $repoBoard.snapshot.queuesPaused)
                                    {
                                        $wasPaused = [bool]$repoBoard.snapshot.queuesPaused
                                    }
                                }
                                catch {}
                            }

                            if ($wasPaused)
                            {
                                Write-Host "  仓库 $rid 更新前队列已暂停，跳过瞬态排空暂停与自动恢复。" -ForegroundColor DarkGray
                                continue
                            }

                            try
                            {
                                Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime?repo=$([Uri]::EscapeDataString($rid))" -ContentType 'application/json' -Body '{"queuesPaused":true,"persist":false}' -TimeoutSec 5 | Out-Null
                                [void]$pausedRepoIds.Add($rid)
                                $queuesPausedByScript = $true
                            }
                            catch {}
                        }
                    }
                    elseif (-not $prevQueuesPaused)
                    {
                        Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime" -ContentType 'application/json' -Body '{"queuesPaused":true,"persist":false}' -TimeoutSec 5 | Out-Null
                        $queuesPausedByScript = $true
                    }
                    if ($queuesPausedByScript)
                    {
                        Write-Host "  已暂停 $(if ($pausedRepoIds.Count -gt 0) { $pausedRepoIds.Count } else { '当前' }) 个仓库接取新合并与测试，等待当前在途验证完成后切换..." -ForegroundColor Cyan
                    }
                }

                $deadline = if ($MergeDrainTimeoutSeconds -gt 0) { (Get-Date).AddSeconds($MergeDrainTimeoutSeconds) } else { $null }
                while ($true)
                {
                    $cur = Try-GetBoardSnapshot -BaseUrl $normalizedUrl
                    if ($null -eq $cur) { break }

                    $totalActiveTests = 0
                    $activeMerges = @()
                    $reposNow = Try-GetReposStatus -BaseUrl $normalizedUrl
                    if ($null -ne $reposNow -and $reposNow.PSObject.Properties['repositories'] -and $null -ne $reposNow.repositories)
                    {
                        foreach ($r in $reposNow.repositories)
                        {
                            if ($r.PSObject.Properties['activeTestCount'] -and $null -ne $r.activeTestCount) { $totalActiveTests += [int]$r.activeTestCount }
                            if ($r.PSObject.Properties['activeMergeTaskId'] -and $null -ne $r.activeMergeTaskId) { $activeMerges += "$($r.name)#$($r.activeMergeTaskId)" }
                        }
                    }
                    elseif ($null -ne $cur.snapshot)
                    {
                        if ($cur.PSObject.Properties['testQueue'] -and $null -ne $cur.testQueue) { $totalActiveTests = [int]$cur.testQueue.activeCount }
                        if ($null -ne $cur.snapshot.activeMergeTaskId) { $activeMerges += "#$($cur.snapshot.activeMergeTaskId)" }
                    }

                    if ($activeMerges.Count -eq 0 -and $totalActiveTests -eq 0)
                    {
                        break
                    }

                    if ($null -ne $deadline -and (Get-Date) -ge $deadline)
                    {
                        throw "等待在途合并/测试排空超时（当前合并：$($activeMerges -join ', ')；运行测试：$totalActiveTests）。如确认强制切换请加 -ForceDuringMerge。"
                    }

                    Write-Host "  等待当前任务排空（合并=$($activeMerges -join ', ')，测试=$totalActiveTests）..." -ForegroundColor Yellow
                    Start-Sleep -Seconds 5
                }
            }
        }
    }

    $targetDir = Join-Path $agentBoardRoot 'Src\AgentBoard.Server\bin\Release\net10.0'
    $oldRuntimeRoot = Join-Path (Split-Path $targetDir -Parent) '.old-runtime'
    $cliTargetDir = Join-Path $agentBoardRoot 'Src\AgentBoard.Cli\bin\Release\net10.0'
    $cliOldRuntimeRoot = Join-Path (Split-Path $cliTargetDir -Parent) '.old-runtime'
    Cleanup-UnlockedOldRuntimes -OldRuntimeRoot (Join-Path $UserHome 'old-runtime')
    Cleanup-UnlockedOldRuntimes -OldRuntimeRoot $oldRuntimeRoot
    Cleanup-UnlockedOldRuntimes -OldRuntimeRoot $cliOldRuntimeRoot

    if (-not $SkipRestart -and $ForceRestartAll)
    {
        Write-Host "[3/6] 强制冷重启：停止全部 AgentBoard 进程..." -ForegroundColor Yellow
        Stop-AgentBoardDaemons -IncludeHelpers
        Start-Sleep -Milliseconds 600
    }
    elseif ((Test-Path -LiteralPath $targetDir) -or (Test-Path -LiteralPath $cliTargetDir))
    {
        Write-Host "[3/6] 零中断准备：同卷无锁腾挪旧版 Server / CLI Release 运行时..." -ForegroundColor Cyan
        Move-LockedRuntimeFiles -TargetDir $targetDir -OldRuntimeRoot $oldRuntimeRoot -Label 'Server'
        Move-LockedRuntimeFiles -TargetDir $cliTargetDir -OldRuntimeRoot $cliOldRuntimeRoot -Label 'CLI'
    }

    Write-Host "[4/6] 编译最新版 AgentBoard.sln (Release) 并按需接入本机 Harness..." -ForegroundColor Cyan
    dotnet build (Join-Path $agentBoardRoot 'AgentBoard.sln') -c Release
    if ($LASTEXITCODE -ne 0) { throw "dotnet build -c Release 失败（exit=$LASTEXITCODE）" }

    $serverDll = [System.IO.Path]::GetFullPath((Join-Path $targetDir 'AgentBoard.Server.dll'))
    $serverDllSlash = $serverDll -replace '\\', '/'
    $cliBinDirFull = [System.IO.Path]::GetFullPath($cliTargetDir)
    $userBinLink = Join-Path $UserHome 'bin'
    if (Test-Path -LiteralPath $cliBinDirFull -PathType Container)
    {
        Set-DirectoryJunction -LinkPath $userBinLink -TargetPath $cliBinDirFull
        Write-Host "  已建立 CLI 稳定联接：$userBinLink -> $cliBinDirFull" -ForegroundColor DarkGray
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
        executablePath       = 'dotnet'
        prefixArguments      = @($serverDll)
        installRootDirectory = $agentBoardRoot
        installMode          = 'GitSource'
    }
    Write-Utf8NoBomFile -Path $serverHostPath -Content (($serverHostObj | ConvertTo-Json -Depth 6) + "`n")

    # 可选项目钩子：仅当显式传入 -RepoRoot 且该仓库内自带 Tools/TestGuard 时刷新缓存，不影响其他仓库。
    if (-not [string]::IsNullOrWhiteSpace($normalizedRepoRoot))
    {
        $testGuardCsproj = Join-Path $normalizedRepoRoot 'Tools\TestGuard\TestGuard.csproj'
        $runTestGuardScript = Join-Path $normalizedRepoRoot 'Tools\TestGuard\RunTestGuard.ps1'
        if ((Test-Path -LiteralPath $testGuardCsproj -PathType Leaf) -and (Test-Path -LiteralPath $runTestGuardScript -PathType Leaf))
        {
            $testGuardHash = (& pwsh -NoProfile -File $runTestGuardScript -RepoRoot $normalizedRepoRoot -PrintHash 2>$null | Out-String).Trim()
            if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($testGuardHash))
            {
                $testGuardCacheRoot = Join-Path $normalizedRepoRoot 'local\agent-board\testguard-cache'
                $testGuardTargetDir = Join-Path $testGuardCacheRoot $testGuardHash
                $testGuardTargetDll = Join-Path $testGuardTargetDir 'TestGuard.dll'
                if (-not (Test-Path -LiteralPath $testGuardTargetDll -PathType Leaf))
                {
                    Write-Host "  检测到项目自带 Tools/TestGuard，发布零编译缓存（$testGuardHash）..." -ForegroundColor DarkGray
                    New-Item -ItemType Directory -Force -Path $testGuardCacheRoot | Out-Null
                    $stageDir = Join-Path $testGuardCacheRoot ("_stage_" + $testGuardHash + "_" + [guid]::NewGuid().ToString('N'))
                    try
                    {
                        dotnet build $testGuardCsproj -c Release -o $stageDir --nologo | Out-Null
                        if ($LASTEXITCODE -eq 0 -and -not (Test-Path -LiteralPath $testGuardTargetDir))
                        {
                            Move-Item -Path $stageDir -Destination $testGuardTargetDir -Force
                        }
                    }
                    finally
                    {
                        if (Test-Path -LiteralPath $stageDir) { Remove-Item -Path $stageDir -Recurse -Force -ErrorAction SilentlyContinue }
                    }
                }
            }
        }
    }

    # 生成通用 MCP 配置片段到用户目录（适用于 Claude Code / Codex / Cursor / 任意标准 MCP 客户端）
    $defaultUserHome = [System.IO.Path]::GetFullPath((Join-Path $HOME '.agentboard'))
    $useCustomUserHome = -not [string]::Equals($UserHome, $defaultUserHome, [System.StringComparison]::OrdinalIgnoreCase)
    $stdioArgs = @(
        $serverDllSlash,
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
                url = "$normalizedUrl/mcp"
            }
            'agent-board-stdio' = [ordered]@{
                command = 'dotnet'
                args = $stdioArgs
            }
        }
    }
    Write-Utf8NoBomFile -Path $mcpSnippetPath -Content (($mcpSnippetObj | ConvertTo-Json -Depth 10) + "`n")

    # 按探测结果或显式参数接入各 Harness（绝不强装 Antigravity）
    $pluginSkillsSource = Join-Path $agentBoardRoot 'plugin\skills'
    $targetHarnesses = @(Resolve-TargetHarnesses -HarnessSpec $Harness -AgPluginDir $AntigravityPluginDir -DshDir $DshProfileDir)
    Write-Host "  目标 Harness 接入列表：$(if ($targetHarnesses.Count -gt 0) { $targetHarnesses -join ', ' } else { '仅核心服务（通用 Web + MCP）' })" -ForegroundColor DarkGray

    foreach ($h in $targetHarnesses)
    {
        switch ($h)
        {
            'antigravity' {
                $syncScriptSource = Join-Path $agentBoardRoot 'SyncAntigravity.ps1'
                if (Test-Path -LiteralPath $syncScriptSource -PathType Leaf)
                {
                    Copy-Item -LiteralPath $syncScriptSource -Destination (Join-Path $UserHome 'SyncAntigravity.ps1') -Force
                }

                $pluginSource = Join-Path $agentBoardRoot 'plugin'
                New-Item -ItemType Directory -Force -Path $AntigravityPluginDir | Out-Null
                foreach ($item in @(Get-ChildItem -LiteralPath $pluginSource))
                {
                    if ($item.Name -eq 'mcp_config.template.json' -or $item.Name -eq 'mcp_config.json') { continue }
                    $destItemPath = Join-Path $AntigravityPluginDir $item.Name
                    if ($item.PSIsContainer -and $item.Name -eq 'skills')
                    {
                        Sync-ManagedSkillSubdirectories -SourceSkillsDir $item.FullName -TargetSkillsDir $destItemPath -Label 'Antigravity' | Out-Null
                    }
                    elseif ($item.PSIsContainer)
                    {
                        Set-DirectoryJunction -LinkPath $destItemPath -TargetPath $item.FullName -ReplaceExistingDirectory -FallbackToCopyOnLock
                    }
                    else
                    {
                        Copy-Item -LiteralPath $item.FullName -Destination $destItemPath -Force
                    }
                }

                $eagerTools = Get-AntigravityEagerMcpTools -ServerDllPath $serverDll
                $agStdioArgs = @(
                    $serverDllSlash,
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
                            command = 'dotnet'
                            args = $agStdioArgs
                            tools = $eagerTools
                        }
                    }
                }
                Write-Utf8NoBomFile -Path (Join-Path $AntigravityPluginDir 'mcp_config.json') -Content (($agMcpObj | ConvertTo-Json -Depth 10) + "`n")
                Write-Host "  [Antigravity] 已同步受管 Skill（agent-board-*, desk-*）、hooks.json 并生成 UI-Only mcp_config.json（Eager 工具：$($eagerTools.Keys -join ', ')）=> $AntigravityPluginDir" -ForegroundColor Green
            }
            'dsh' {
                $dshInstallScript = Join-Path $agentBoardRoot 'dsh-agent-board\InstallLocal.ps1'
                if ((Test-Path -LiteralPath $dshInstallScript) -and (Test-Path -LiteralPath (Join-Path $DshProfileDir 'package.json')))
                {
                    & $dshInstallScript -Action install -ProfileDir $DshProfileDir
                    Sync-ManagedSkillSubdirectories -SourceSkillsDir $pluginSkillsSource -TargetSkillsDir $effectiveDshSkillsDir -Label 'DeepSeek Harness' | Out-Null
                    Write-Host "  [DeepSeek Harness] 已完成本地插件接入与受管技能同步 => $DshProfileDir" -ForegroundColor Green
                }
                elseif (-not [string]::IsNullOrWhiteSpace($DshSkillsDir))
                {
                    Sync-ManagedSkillSubdirectories -SourceSkillsDir $pluginSkillsSource -TargetSkillsDir $effectiveDshSkillsDir -Label 'DeepSeek Harness' | Out-Null
                }
                else
                {
                    Write-Host "  [DeepSeek Harness] 未找到 $DshProfileDir\package.json，已跳过自动注册。" -ForegroundColor Yellow
                }
            }
            'paseo' {
                Sync-ManagedSkillSubdirectories -SourceSkillsDir $pluginSkillsSource -TargetSkillsDir $PaseoSkillsDir -Label 'Paseo' | Out-Null
                $paseoPluginDir = Join-Path $agentBoardRoot 'paseo-agent-board'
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
                Sync-ManagedSkillSubdirectories -SourceSkillsDir $pluginSkillsSource -TargetSkillsDir $ClaudeSkillsDir -Label 'Claude Code' | Out-Null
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
                Sync-ManagedSkillSubdirectories -SourceSkillsDir $pluginSkillsSource -TargetSkillsDir $CodexSkillsDir -Label 'Codex' | Out-Null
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

    if (-not $SkipRestart)
    {
        Write-Host "[5/6] 启动 / 热切换 AgentBoard 后台服务（--daemon）..." -ForegroundColor Cyan
        Stop-AgentBoardDaemons
        Start-Sleep -Milliseconds 400

        $savedPaseoContext = @{}
        foreach ($varName in @('PASEO_AGENT_ID', 'PASEO_WORKSPACE_ID', 'PASEO_AGENT_CWD'))
        {
            $savedPaseoContext[$varName] = [Environment]::GetEnvironmentVariable($varName, 'Process')
            [Environment]::SetEnvironmentVariable($varName, $null, 'Process')
        }
        try
        {
            $daemonArgs = @("`"$serverDll`"", '--daemon', '--host', $listenHost, '--port', "$listenPort", '--user-home', "`"$UserHome`"")
            if (-not [string]::IsNullOrWhiteSpace($normalizedRepoRoot))
            {
                $daemonArgs += @('--repo', "`"$normalizedRepoRoot`"")
            }
            Start-Process -FilePath 'dotnet' -ArgumentList $daemonArgs -WindowStyle Hidden
        }
        finally
        {
            foreach ($entry in $savedPaseoContext.GetEnumerator())
            {
                [Environment]::SetEnvironmentVariable($entry.Key, $entry.Value, 'Process')
            }
        }

        Write-Host "[6/6] 健康检查与状态还原..." -ForegroundColor Cyan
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
            & (Join-Path $agentBoardRoot 'SyncAntigravity.ps1') -ServerUrl $normalizedUrl -UserHome $UserHome
        }

        if ($null -ne $prevRuntime -and $readyPayload.hasActiveRepository)
        {
            try
            {
                $runtimeJson = $prevRuntime | ConvertTo-Json -Compress
                Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime" -ContentType 'application/json' -Body $runtimeJson -TimeoutSec 5 | Out-Null
                if (@($pausedRepoIds).Count -eq 0)
                {
                    $queuesPausedByScript = $false
                }
            }
            catch
            {
                Write-Warning "还原运行期配置失败：$($_.Exception.Message)"
            }
        }

        if (@($pausedRepoIds).Count -gt 0)
        {
            $allResumed = $true
            foreach ($rid in @($pausedRepoIds))
            {
                try
                {
                    Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime?repo=$([Uri]::EscapeDataString($rid))" -ContentType 'application/json' -Body '{"queuesPaused":false}' -TimeoutSec 5 | Out-Null
                }
                catch
                {
                    $allResumed = $false
                    Write-Warning "恢复仓库 $rid 队列失败：$($_.Exception.Message)"
                }
            }
            if ($allResumed)
            {
                $queuesPausedByScript = $false
            }
        }

        if ($prevWaiterIds.Count -gt 0 -and -not $ForceRestartAll -and $readyPayload.hasActiveRepository)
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
                Write-Host "  已自动重连全部 $($prevWaiterIds.Count) 个等待进程。" -ForegroundColor Green
            }
        }

        $readyAdapters = @($readyPayload.adapters | Where-Object { $_.isAvailable } | ForEach-Object { $_.displayName })
        $repoCount = if ($readyPayload.PSObject.Properties['repositories'] -and $null -ne $readyPayload.repositories) { @($readyPayload.repositories).Count } else { 0 }
        $repoSummary = if ($readyPayload.hasActiveRepository -and $null -ne $readyPayload.snapshot) {
            "$($readyPayload.snapshot.repositoryName)（共 $repoCount 个已登记仓库）"
        } else {
            "无仓库模式（打开浏览器后可直接添加或新建 Git 仓库）"
        }

        Write-Host ""
        Write-Host "AgentBoard 安装 / 更新完成！" -ForegroundColor Green
        Write-Host "  浏览器看板  : $normalizedUrl" -ForegroundColor Cyan
        Write-Host "  MCP HTTP    : $normalizedUrl/mcp" -ForegroundColor Cyan
        Write-Host "  用户配置    : $userConfigPath" -ForegroundColor DarkGray
        Write-Host "  MCP 配置片段: $mcpSnippetPath" -ForegroundColor DarkGray
        Write-Host "  当前仓库    : $repoSummary" -ForegroundColor DarkGray
        Write-Host "  就绪环境    : $(if ($readyAdapters.Count -gt 0) { $readyAdapters -join ', ' } else { '暂无（可在看板右上角配置或启动对应 Harness）' })" -ForegroundColor DarkGray
    }
}
finally
{
    if ($queuesPausedByScript)
    {
        if (@($pausedRepoIds).Count -gt 0)
        {
            foreach ($rid in @($pausedRepoIds))
            {
                try
                {
                    Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime?repo=$([Uri]::EscapeDataString($rid))" -ContentType 'application/json' -Body '{"queuesPaused":false}' -TimeoutSec 5 | Out-Null
                }
                catch
                {
                    # 忽略切换瞬间的连接失败。
                }
            }
        }
        else
        {
            try
            {
                Invoke-RestMethod -Method Put -Uri "$normalizedUrl/api/runtime" -ContentType 'application/json' -Body '{"queuesPaused":false}' -TimeoutSec 5 | Out-Null
            }
            catch
            {
                # 忽略切换瞬间的连接失败。
            }
        }
    }
}

$global:LASTEXITCODE = 0
exit 0
