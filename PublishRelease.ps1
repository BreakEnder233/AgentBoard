<#
.SYNOPSIS
    构建 AgentBoard 自包含发行包（zip）与 manifest.json，可选推送至 GitHub Release。
.DESCRIPTION
    1. 支持 Windows PowerShell 5.1 与 PowerShell 7 (pwsh)，适用于本机一键发版与 GitHub Actions CI。
    2. 通过独立的临时 staging 目录执行 dotnet publish --self-contained true，绝不覆盖仓库内可能被运行中服务占用的 bin/Release。
    3. 自动打包服务端自包含二进制、前端静态资源（wwwroot）、多 Harness 插件资产、release-meta.json 与零依赖安装脚本 InstallRelease.ps1。
    4. 自动计算 SHA256 与文件大小，生成与 GitHub Release 契约对齐的 manifest.json。
.EXAMPLE
    pwsh -File PublishRelease.ps1 -Version 0.5.0
.EXAMPLE
    pwsh -File PublishRelease.ps1 -Version 0.5.0 -SkipTests -PushGitHub
#>
[CmdletBinding()]
param(
    [string]$Version = '',
    [string]$Rid = 'win-x64',
    [string]$RepoSlug = 'BreakEnder233/AgentBoard',
    [string]$OutputDir = '',
    [string]$ReleaseNotes = '',
    [string]$ReleaseNotesFile = '',
    [switch]$SkipTests,
    [switch]$SkipUiBuild,
    [switch]$NoAot,
    [switch]$PushGitHub
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrWhiteSpace($OutputDir))
{
    $OutputDir = Join-Path $repoRoot 'dist'
}
$OutputDir = [System.IO.Path]::GetFullPath($OutputDir)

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

function Resolve-VersionFromProps {
    param([string]$RootDir)
    $propsPath = Join-Path $RootDir 'Directory.Build.props'
    if (-not (Test-Path -LiteralPath $propsPath -PathType Leaf))
    {
        return ''
    }

    try
    {
        $raw = [System.IO.File]::ReadAllText($propsPath, [System.Text.Encoding]::UTF8)
        [xml]$xml = $raw
        $prefixNode = $xml.SelectSingleNode('//PropertyGroup/VersionPrefix')
        if ($null -ne $prefixNode -and -not [string]::IsNullOrWhiteSpace($prefixNode.InnerText))
        {
            return $prefixNode.InnerText.Trim()
        }
        $versionNode = $xml.SelectSingleNode('//PropertyGroup/Version')
        if ($null -ne $versionNode -and -not [string]::IsNullOrWhiteSpace($versionNode.InnerText))
        {
            return $versionNode.InnerText.Trim()
        }
    }
    catch
    {
        Write-Warning "解析 Directory.Build.props 失败：$($_.Exception.Message)"
    }
    return ''
}

function Get-GitShortCommit {
    param([string]$RootDir)
    if ($null -eq (Get-Command 'git' -ErrorAction SilentlyContinue))
    {
        return 'unknown'
    }
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try
    {
        $hash = (& git -C $RootDir rev-parse --short HEAD 2>$null | Out-String).Trim()
        if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($hash))
        {
            return $hash
        }
    }
    catch
    {
        # 忽略无 git 仓库或执行失败
    }
    finally
    {
        $ErrorActionPreference = $prevEap
    }
    return 'unknown'
}

function Get-DefaultReleaseNotes {
    param([string]$RootDir, [string]$TagName)
    if ($null -eq (Get-Command 'git' -ErrorAction SilentlyContinue))
    {
        return "Release $TagName"
    }

    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try
    {
        $prevTag = ''
        $prevTagCandidate = (& git -C $RootDir describe --tags --abbrev=0 --match 'v*' 'HEAD~1' 2>$null | Out-String).Trim()
        if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($prevTagCandidate) -and $prevTagCandidate -ne $TagName)
        {
            $prevTag = $prevTagCandidate
        }

        $logLines = @()
        if (-not [string]::IsNullOrWhiteSpace($prevTag))
        {
            $logLines = @(& git -C $RootDir log "$prevTag..HEAD" --no-merges --pretty=format:'- %s (%h)' 2>$null)
            if ($LASTEXITCODE -ne 0 -or $logLines.Count -eq 0)
            {
                $logLines = @(& git -C $RootDir log "$prevTag..HEAD" --pretty=format:'- %s (%h)' 2>$null)
            }
        }
        else
        {
            $logLines = @(& git -C $RootDir log -n 20 --no-merges --pretty=format:'- %s (%h)' 2>$null)
            if ($LASTEXITCODE -ne 0 -or $logLines.Count -eq 0)
            {
                $logLines = @(& git -C $RootDir log -n 20 --pretty=format:'- %s (%h)' 2>$null)
            }
        }

        $cleanLines = @($logLines | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
        if ($cleanLines.Count -gt 0)
        {
            $header = if (-not [string]::IsNullOrWhiteSpace($prevTag)) { "## Changes since $prevTag" } else { "## Changes" }
            return $header + "`n`n" + ($cleanLines -join "`n")
        }
    }
    catch
    {
        # 忽略 git log 提取失败，回退默认说明
    }
    finally
    {
        $ErrorActionPreference = $prevEap
    }

    return "Release $TagName"
}

function Copy-DirectoryFiltered {
    param(
        [string]$SourceDir,
        [string]$DestDir,
        [string[]]$ExcludeDirNames = @('node_modules', '.git', 'test')
    )

    if (-not (Test-Path -LiteralPath $SourceDir -PathType Container))
    {
        return
    }

    New-Item -ItemType Directory -Force -Path $DestDir | Out-Null

    $excludeSet = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    foreach ($name in $ExcludeDirNames)
    {
        [void]$excludeSet.Add($name)
    }

    foreach ($item in @(Get-ChildItem -LiteralPath $SourceDir -Force))
    {
        if ($item.PSIsContainer)
        {
            if ($excludeSet.Contains($item.Name))
            {
                continue
            }
            $childDest = Join-Path $DestDir $item.Name
            Copy-DirectoryFiltered -SourceDir $item.FullName -DestDir $childDest -ExcludeDirNames $ExcludeDirNames
        }
        else
        {
            Copy-Item -LiteralPath $item.FullName -Destination (Join-Path $DestDir $item.Name) -Force
        }
    }
}

function New-NormalizedZipFromDirectory {
    param(
        [string]$SourceDir,
        [string]$ZipPath
    )

    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem

    if (Test-Path -LiteralPath $ZipPath -PathType Leaf)
    {
        Remove-Item -LiteralPath $ZipPath -Force
    }

    $parent = Split-Path -Parent $ZipPath
    if (-not [string]::IsNullOrWhiteSpace($parent) -and -not (Test-Path -LiteralPath $parent))
    {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    if ($PSVersionTable.PSEdition -eq 'Core')
    {
        # PowerShell 7 (.NET Core/.NET 8+) 的 CreateFromDirectory 原生生成规范的正斜杠条目且不套壳目录
        [System.IO.Compression.ZipFile]::CreateFromDirectory(
            $SourceDir,
            $ZipPath,
            [System.IO.Compression.CompressionLevel]::Optimal,
            $false
        )
        return
    }

    # Windows PowerShell 5.1 (.NET Framework) 手动规范化条目路径斜杠为 '/'，确保跨平台兼容且无额外套壳层
    $sourceFull = [System.IO.Path]::GetFullPath($SourceDir).TrimEnd('\', '/')
    $prefixLen = $sourceFull.Length + 1
    $archive = [System.IO.Compression.ZipFile]::Open($ZipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    try
    {
        $files = @(Get-ChildItem -LiteralPath $sourceFull -Recurse -File -Force)
        foreach ($file in $files)
        {
            $relPath = $file.FullName.Substring($prefixLen) -replace '\\', '/'
            [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $archive,
                $file.FullName,
                $relPath,
                [System.IO.Compression.CompressionLevel]::Optimal
            )
        }
    }
    finally
    {
        $archive.Dispose()
    }
}

# --- 1. 解析并校验版本号 ---
if ([string]::IsNullOrWhiteSpace($Version))
{
    $Version = Resolve-VersionFromProps -RootDir $repoRoot
}
$Version = $Version.Trim() -replace '^[vV]', ''
if ([string]::IsNullOrWhiteSpace($Version))
{
    throw "未指定版本号，且无法从 Directory.Build.props 读取 <VersionPrefix> 或 <Version>。请传入 -Version（例如 -Version 0.5.0）。"
}
if ($Version -notmatch '^\d+\.\d+\.\d+([-.+][0-9A-Za-z.-]+)?$')
{
    throw "版本号格式非法：'$Version'（示例：0.5.0 或 0.5.0-rc.1）。"
}

$tag = "v$Version"
$assetName = "AgentBoard-$Rid-$tag.zip"
$zipPath = Join-Path $OutputDir $assetName
$manifestPath = Join-Path $OutputDir 'manifest.json'

# --- 2. 前置工具检查 ---
if ($null -eq (Get-Command 'dotnet' -ErrorAction SilentlyContinue))
{
    throw "未检测到 dotnet CLI，请先安装 .NET 10 SDK。"
}
if (-not $SkipUiBuild -and $null -eq (Get-Command 'npm' -ErrorAction SilentlyContinue))
{
    throw "未检测到 npm，请先安装 Node.js（或传 -SkipUiBuild 跳过前端构建）。"
}
if ($PushGitHub)
{
    if ($null -eq (Get-Command 'gh' -ErrorAction SilentlyContinue))
    {
        throw "已启用 -PushGitHub，但未检测到 GitHub CLI (gh)。"
    }
    if ($null -eq (Get-Command 'git' -ErrorAction SilentlyContinue))
    {
        throw "已启用 -PushGitHub，但未检测到 git CLI。"
    }
}

Write-Host "=== AgentBoard 发行包构建 ===" -ForegroundColor Cyan
Write-Host "  版本    : $Version ($tag)" -ForegroundColor DarkGray
Write-Host "  RID     : $Rid" -ForegroundColor DarkGray
Write-Host "  仓库    : $RepoSlug" -ForegroundColor DarkGray
Write-Host "  输出目录: $OutputDir" -ForegroundColor DarkGray

# --- 3. 可选运行测试 ---
if (-not $SkipTests)
{
    Write-Host "[1/6] 运行测试套件（dotnet test -c Debug）..." -ForegroundColor Cyan
    & dotnet test (Join-Path $repoRoot 'AgentBoard.sln') -c Debug
    if ($LASTEXITCODE -ne 0)
    {
        throw "dotnet test 失败（exit=$LASTEXITCODE）。"
    }
}
else
{
    Write-Host "[1/6] 已跳过测试（-SkipTests）。" -ForegroundColor DarkGray
}

# --- 4. 可选构建前端 ---
if (-not $SkipUiBuild)
{
    Write-Host "[2/6] 构建统一前端（McpAppUi）..." -ForegroundColor Cyan
    $uiDir = Join-Path $repoRoot 'McpAppUi'
    Push-Location $uiDir
    try
    {
        if (-not (Test-Path -LiteralPath 'node_modules' -PathType Container))
        {
            & npm ci --no-audit --no-fund
            if ($LASTEXITCODE -ne 0) { throw "npm ci 失败（exit=$LASTEXITCODE）。" }
        }
        & npm run build
        if ($LASTEXITCODE -ne 0) { throw "前端构建失败（exit=$LASTEXITCODE）。" }
    }
    finally
    {
        Pop-Location
    }
}
else
{
    Write-Host "[2/6] 已跳过前端构建（-SkipUiBuild）。" -ForegroundColor DarkGray
}

# --- 5. 获取 Commit 与 Release Notes ---
$commit = Get-GitShortCommit -RootDir $repoRoot
$resolvedNotes = ''
if (-not [string]::IsNullOrWhiteSpace($ReleaseNotesFile))
{
    if (-not (Test-Path -LiteralPath $ReleaseNotesFile -PathType Leaf))
    {
        throw "指定的 ReleaseNotesFile 不存在：$ReleaseNotesFile"
    }
    $resolvedNotes = [System.IO.File]::ReadAllText($ReleaseNotesFile, [System.Text.Encoding]::UTF8).Trim()
}
elseif (-not [string]::IsNullOrWhiteSpace($ReleaseNotes))
{
    $resolvedNotes = $ReleaseNotes.Trim()
}
else
{
    $resolvedNotes = Get-DefaultReleaseNotes -RootDir $repoRoot -TagName $tag
}

# --- 6. 创建独立 staging 目录并发布自包含服务端 ---
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null
$stageDir = Join-Path $OutputDir ('_stage_' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $stageDir | Out-Null

try
{
    Write-Host "[3/6] 自包含发布 AgentBoard.Server 与 CLI（$Rid，CLI AOT=$(-not $NoAot)）..." -ForegroundColor Cyan
    $serverCsproj = Join-Path $repoRoot 'Src\AgentBoard.Server\AgentBoard.Server.csproj'
    $stageServerDir = Join-Path $stageDir 'server'
    $informationalVersion = "$Version+$commit"

    & dotnet publish $serverCsproj `
        -c Release `
        -r $Rid `
        --self-contained true `
        "-p:Version=$Version" `
        "-p:InformationalVersion=$informationalVersion" `
        -o $stageServerDir
    if ($LASTEXITCODE -ne 0)
    {
        throw "dotnet publish AgentBoard.Server 失败（exit=$LASTEXITCODE）。"
    }

    $cliCsproj = Join-Path $repoRoot 'Src\AgentBoard.Cli\AgentBoard.Cli.csproj'
    $stageCliDir = Join-Path $stageDir 'cli'
    if ($NoAot)
    {
        & dotnet publish $cliCsproj `
            -c Release `
            -r $Rid `
            --self-contained true `
            -p:PublishSingleFile=true `
            -p:PublishAot=false `
            "-p:Version=$Version" `
            "-p:InformationalVersion=$informationalVersion" `
            -o $stageCliDir
    }
    else
    {
        if ($env:OS -eq 'Windows_NT' -and $null -eq (Get-Command 'vswhere.exe' -ErrorAction SilentlyContinue))
        {
            $vsInstallerDir = Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer'
            if (Test-Path -LiteralPath (Join-Path $vsInstallerDir 'vswhere.exe'))
            {
                $env:PATH = "$vsInstallerDir;$env:PATH"
            }
        }
        & dotnet publish $cliCsproj `
            -c Release `
            -r $Rid `
            -p:PublishAot=true `
            "-p:Version=$Version" `
            "-p:InformationalVersion=$informationalVersion" `
            -o $stageCliDir
    }
    if ($LASTEXITCODE -ne 0)
    {
        throw "dotnet publish AgentBoard.Cli 失败（exit=$LASTEXITCODE）。"
    }

    $cliBinName = if ($Rid -like 'win-*') { 'agentboard.exe' } else { 'agentboard' }
    if (-not (Test-Path -LiteralPath (Join-Path $stageCliDir $cliBinName) -PathType Leaf))
    {
        throw "CLI 发布产物缺失：$(Join-Path $stageCliDir $cliBinName)"
    }

    # 确认 wwwroot 已存在于 server/wwwroot
    $srcWwwroot = Join-Path $repoRoot 'Src\AgentBoard.Server\wwwroot'
    $stageWwwroot = Join-Path $stageServerDir 'wwwroot'
    if (Test-Path -LiteralPath $srcWwwroot -PathType Container)
    {
        if (-not (Test-Path -LiteralPath (Join-Path $stageWwwroot 'index.html') -PathType Leaf))
        {
            Copy-DirectoryFiltered -SourceDir $srcWwwroot -DestDir $stageWwwroot -ExcludeDirNames @('.git', 'node_modules')
        }
    }

    Write-Host "[4/6] 收集多 Harness 与零依赖安装资产..." -ForegroundColor Cyan
    Copy-DirectoryFiltered -SourceDir (Join-Path $repoRoot 'plugin') -DestDir (Join-Path $stageDir 'plugin') -ExcludeDirNames @('.git', 'node_modules')
    Copy-DirectoryFiltered -SourceDir (Join-Path $repoRoot 'dsh-agent-board') -DestDir (Join-Path $stageDir 'dsh-agent-board') -ExcludeDirNames @('node_modules', '.git', 'test')
    Copy-DirectoryFiltered -SourceDir (Join-Path $repoRoot 'paseo-agent-board') -DestDir (Join-Path $stageDir 'paseo-agent-board') -ExcludeDirNames @('node_modules', '.git', 'test')

    foreach ($rootScript in @('SyncAntigravity.ps1', 'InstallRelease.ps1'))
    {
        $srcScript = Join-Path $repoRoot $rootScript
        if (-not (Test-Path -LiteralPath $srcScript -PathType Leaf))
        {
            throw "缺少必要发行脚本：$srcScript"
        }
        Copy-Item -LiteralPath $srcScript -Destination (Join-Path $stageDir $rootScript) -Force
    }

    # 写入 release-meta.json（UTF-8 无 BOM）
    $builtAtUtc = [DateTimeOffset]::UtcNow.ToString('yyyy-MM-ddTHH:mm:ssZ')
    $releaseMetaObj = [ordered]@{
        installMode = 'release'
        version     = $Version
        commit      = $commit
        rid         = $Rid
        cliAot      = (-not $NoAot)
        builtAtUtc  = $builtAtUtc
        repoSlug    = $RepoSlug
    }
    Write-Utf8NoBomFile -Path (Join-Path $stageDir 'release-meta.json') -Content (($releaseMetaObj | ConvertTo-Json -Depth 6) + "`n")

    Write-Host "[5/6] 打包发行压缩包并生成 manifest.json..." -ForegroundColor Cyan
    New-NormalizedZipFromDirectory -SourceDir $stageDir -ZipPath $zipPath

    $sizeBytes = [int64](Get-Item -LiteralPath $zipPath).Length
    $sha256 = (Get-FileHash -LiteralPath $zipPath -Algorithm SHA256).Hash.ToLowerInvariant()
    $downloadUrl = "https://github.com/$RepoSlug/releases/download/$tag/$assetName"

    $manifestObj = [ordered]@{
        version      = $Version
        tag          = $tag
        commit       = $commit
        rid          = $Rid
        builtAtUtc   = $builtAtUtc
        releaseNotes = $resolvedNotes
        assetName    = $assetName
        downloadUrl  = $downloadUrl
        sizeBytes    = $sizeBytes
        sha256       = $sha256
    }
    Write-Utf8NoBomFile -Path $manifestPath -Content (($manifestObj | ConvertTo-Json -Depth 6) + "`n")
}
finally
{
    if (Test-Path -LiteralPath $stageDir)
    {
        Remove-Item -LiteralPath $stageDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}

# --- 7. 可选推送至 GitHub Release ---
if ($PushGitHub)
{
    Write-Host "[6/6] 推送 Tag 并创建 GitHub Release（$tag）..." -ForegroundColor Cyan

    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try
    {
        $localTag = (& git -C $repoRoot tag -l $tag 2>$null | Out-String).Trim()
        $remoteTag = (& git -C $repoRoot ls-remote --tags origin "refs/tags/$tag" 2>$null | Out-String).Trim()
    }
    finally
    {
        $ErrorActionPreference = $prevEap
    }

    if ([string]::IsNullOrWhiteSpace($localTag))
    {
        & git -C $repoRoot tag -a $tag -m "Release $tag"
        if ($LASTEXITCODE -ne 0) { throw "创建本地 git tag $tag 失败（exit=$LASTEXITCODE）。" }
    }

    if ([string]::IsNullOrWhiteSpace($remoteTag))
    {
        & git -C $repoRoot push origin $tag
        if ($LASTEXITCODE -ne 0) { throw "推送 git tag $tag 失败（exit=$LASTEXITCODE）。" }
    }

    $releaseExists = $false
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try
    {
        & gh release view $tag --repo $RepoSlug 2>$null | Out-Null
        $releaseExists = ($LASTEXITCODE -eq 0)
    }
    finally
    {
        $ErrorActionPreference = $prevEap
    }

    if ($releaseExists)
    {
        throw "GitHub Release $tag 已存在。如需覆盖资产，请手动执行：`ngh release upload $tag `"$zipPath`" `"$manifestPath`" --repo $RepoSlug --clobber"
    }

    $tempNotesPath = Join-Path $OutputDir ('_notes_' + [guid]::NewGuid().ToString('N') + '.md')
    try
    {
        Write-Utf8NoBomFile -Path $tempNotesPath -Content ($resolvedNotes + "`n")
        & gh release create $tag $zipPath $manifestPath `
            --repo $RepoSlug `
            --title "AgentBoard $tag" `
            --notes-file $tempNotesPath
        if ($LASTEXITCODE -ne 0)
        {
            throw "gh release create 失败（exit=$LASTEXITCODE）。"
        }
    }
    finally
    {
        if (Test-Path -LiteralPath $tempNotesPath)
        {
            Remove-Item -LiteralPath $tempNotesPath -Force -ErrorAction SilentlyContinue
        }
    }
}
else
{
    Write-Host "[6/6] 本机打包完成（未传 -PushGitHub，跳过 GitHub Release 上传）。" -ForegroundColor DarkGray
}

$sizeMb = [Math]::Round($sizeBytes / 1MB, 2)
Write-Host ""
Write-Host "AgentBoard 发行包构建成功！" -ForegroundColor Green
Write-Host "  版本        : $Version ($tag / $commit)" -ForegroundColor Cyan
Write-Host "  压缩包      : $zipPath ($sizeMb MB)" -ForegroundColor Cyan
Write-Host "  Manifest    : $manifestPath" -ForegroundColor Cyan
Write-Host "  SHA256      : $sha256" -ForegroundColor DarkGray
Write-Host "  下载地址    : $downloadUrl" -ForegroundColor DarkGray

$global:LASTEXITCODE = 0
exit 0
