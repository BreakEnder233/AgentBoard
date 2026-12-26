<#
.SYNOPSIS
    本机 CI 仿真验证脚本：模拟 GitHub Actions windows-latest Runner 的严苛环境并执行全矩阵回归。
.DESCRIPTION
    默认构造独立的临时全局 .gitconfig（强制 init.defaultBranch=master、core.autocrlf=true、
    core.quotepath=true，且不提供 user.name / user.email），同时设置 GIT_CONFIG_NOSYSTEM=1，
    在本机提前暴露所有依赖个人 ~/.gitconfig 或默认分支/行尾/编码的隐藏 CI 测试雷区。
.EXAMPLE
    pwsh -File VerifyCi.ps1
.EXAMPLE
    pwsh -File VerifyCi.ps1 -CheckAot
.EXAMPLE
    pwsh -File VerifyCi.ps1 -Filter "FullyQualifiedName~VcsParity"
.EXAMPLE
    pwsh -File VerifyCi.ps1 -SimulateTwoCore -RepeatCount 3 -Filter "FullyQualifiedName~Cli"
#>
[CmdletBinding()]
param(
    [string]$Filter = '',
    [switch]$SkipDotNetTests,
    [switch]$SkipJsChecks,
    [switch]$CheckAot,
    [switch]$SimulateTwoCore,
    [ValidateRange(1, 50)]
    [int]$RepeatCount = 1
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$tempSimDir = Join-Path ([System.IO.Path]::GetTempPath()) ("ab-verify-ci-" + [Guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force -Path $tempSimDir | Out-Null

$simGitConfig = Join-Path $tempSimDir 'gitconfig'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
# 刻意复刻 GitHub Actions windows-latest Runner 默认行为：
# defaultBranch=master、autocrlf=true、quotepath=true、无全局 user.name/user.email
[System.IO.File]::WriteAllText(
    $simGitConfig,
    "[init]`n`tdefaultBranch = master`n[core]`n`tautocrlf = true`n`tquotepath = true`n",
    $utf8NoBom)

$savedEnv = @{
    GIT_CONFIG_GLOBAL = [Environment]::GetEnvironmentVariable('GIT_CONFIG_GLOBAL', 'Process')
    GIT_CONFIG_NOSYSTEM = [Environment]::GetEnvironmentVariable('GIT_CONFIG_NOSYSTEM', 'Process')
    AGENTBOARD_CI_SIMULATION = [Environment]::GetEnvironmentVariable('AGENTBOARD_CI_SIMULATION', 'Process')
}

$savedAffinity = $null
$currentProcess = [System.Diagnostics.Process]::GetCurrentProcess()
$totalSw = [System.Diagnostics.Stopwatch]::StartNew()
try
{
    [Environment]::SetEnvironmentVariable('GIT_CONFIG_GLOBAL', $simGitConfig, 'Process')
    [Environment]::SetEnvironmentVariable('GIT_CONFIG_NOSYSTEM', '1', 'Process')
    [Environment]::SetEnvironmentVariable('AGENTBOARD_CI_SIMULATION', '1', 'Process')

    if ($SimulateTwoCore)
    {
        if ($env:OS -eq 'Windows_NT' -and [Environment]::ProcessorCount -ge 2)
        {
            $savedAffinity = $currentProcess.ProcessorAffinity
            # 绑定当前进程及全部子进程树（dotnet / testhost / cmd / git）至 2 个逻辑核心（CPU 0 & 1），
            # 复刻 GitHub Actions 2 核 windows-latest Runner 的高并发调度与 IO 竞争压力。
            $currentProcess.ProcessorAffinity = [IntPtr]0x3
        }
        else
        {
            Write-Warning "当前环境不支持或逻辑核心数不足 2，已跳过 -SimulateTwoCore 亲和性绑定。"
        }
    }

    Write-Host "=== AgentBoard 本机 CI 仿真验证 ===" -ForegroundColor Cyan
    Write-Host "  仿真 Git 配置 : init.defaultBranch=master, core.autocrlf=true, core.quotepath=true, 无全局 user.name/email" -ForegroundColor DarkGray
    Write-Host "  隔离配置文件  : $simGitConfig" -ForegroundColor DarkGray
    if ($SimulateTwoCore -and $null -ne $savedAffinity)
    {
        Write-Host "  CPU 限核仿真  : 已启用 2 核亲和性绑定 (ProcessorAffinity=0x3，原始核数=$([Environment]::ProcessorCount))" -ForegroundColor Yellow
    }
    if ($RepeatCount -gt 1)
    {
        Write-Host "  重复压力轮次  : $RepeatCount 轮" -ForegroundColor Yellow
    }

    Push-Location $repoRoot
    try
    {
        if (-not $SkipDotNetTests)
        {
            $dotnetArgs = @('test', 'AgentBoard.sln', '-c', 'Debug', '--nologo')
            if (-not [string]::IsNullOrWhiteSpace($Filter))
            {
                $dotnetArgs += @('--filter', $Filter)
            }

            for ($round = 1; $round -le $RepeatCount; $round++)
            {
                $roundLabel = if ($RepeatCount -gt 1) { " [第 $round/$RepeatCount 轮]" } else { '' }
                Write-Host "`n[1/5] 运行 .NET 单元测试 (Debug)$roundLabel..." -ForegroundColor Cyan
                $roundArgs = @($dotnetArgs)
                if ($round -gt 1)
                {
                    $roundArgs += '--no-build'
                }
                & dotnet @roundArgs
                if ($LASTEXITCODE -ne 0)
                {
                    throw "dotnet test 失败（round=$round/$RepeatCount, exit=$LASTEXITCODE）。"
                }
            }
        }

        if (-not $SkipJsChecks)
        {
            Write-Host "`n[2/5] 运行 dsh-agent-board 测试 (node --test)..." -ForegroundColor Cyan
            Push-Location (Join-Path $repoRoot 'dsh-agent-board')
            try
            {
                & node --test
                if ($LASTEXITCODE -ne 0) { throw "dsh-agent-board node --test 失败（exit=$LASTEXITCODE）。" }
            }
            finally { Pop-Location }

            Write-Host "`n[3/5] 校验 paseo-agent-board TypeScript (tsc --noEmit)..." -ForegroundColor Cyan
            Push-Location (Join-Path $repoRoot 'paseo-agent-board')
            try
            {
                & npx tsc --noEmit
                if ($LASTEXITCODE -ne 0) { throw "paseo-agent-board tsc --noEmit 失败（exit=$LASTEXITCODE）。" }
            }
            finally { Pop-Location }

            Write-Host "`n[4/5] 运行 paseo-agent-board 测试 (node --test tests/*.test.mjs)..." -ForegroundColor Cyan
            Push-Location (Join-Path $repoRoot 'paseo-agent-board')
            try
            {
                & node --test tests/*.test.mjs
                if ($LASTEXITCODE -ne 0) { throw "paseo-agent-board node --test tests/*.test.mjs 失败（exit=$LASTEXITCODE）。" }
            }
            finally { Pop-Location }

            Write-Host "`n[5/5] 校验 McpAppUi 前端类型与 wwwroot 确定性 (npm run typecheck + check:wwwroot)..." -ForegroundColor Cyan
            Push-Location (Join-Path $repoRoot 'McpAppUi')
            try
            {
                & npm run typecheck
                if ($LASTEXITCODE -ne 0) { throw "McpAppUi npm run typecheck 失败（exit=$LASTEXITCODE）。" }
                & npm run check:wwwroot
                if ($LASTEXITCODE -ne 0) { throw "McpAppUi npm run check:wwwroot 失败（exit=$LASTEXITCODE）。" }
            }
            finally { Pop-Location }
        }

        if ($CheckAot)
        {
            Write-Host "`n[AOT] 校验 AgentBoard.Cli NativeAOT 发布..." -ForegroundColor Cyan
            if ($env:OS -eq 'Windows_NT' -and $null -eq (Get-Command 'vswhere.exe' -ErrorAction SilentlyContinue))
            {
                $vsInstallerDir = Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer'
                if (Test-Path -LiteralPath (Join-Path $vsInstallerDir 'vswhere.exe'))
                {
                    $env:PATH = "$vsInstallerDir;$env:PATH"
                }
            }
            $aotOut = Join-Path $tempSimDir 'cli-aot'
            & dotnet publish Src/AgentBoard.Cli/AgentBoard.Cli.csproj -c Release -r win-x64 -p:PublishAot=true -o $aotOut --nologo
            if ($LASTEXITCODE -ne 0) { throw "AgentBoard.Cli NativeAOT 发布失败（exit=$LASTEXITCODE）。" }
            & (Join-Path $aotOut 'agentboard.exe') version
            if ($LASTEXITCODE -ne 0) { throw "NativeAOT agentboard.exe version 运行失败（exit=$LASTEXITCODE）。" }
        }

        Write-Host "`n[PASS] 本机 CI 仿真验证全部通过（耗时 $([Math]::Round($totalSw.Elapsed.TotalSeconds, 1))s）。" -ForegroundColor Green
    }
    finally
    {
        Pop-Location
    }
}
finally
{
    if ($null -ne $savedAffinity)
    {
        try
        {
            $currentProcess.ProcessorAffinity = $savedAffinity
        }
        catch
        {
            # 忽略退出时亲和性还原异常
        }
    }
    foreach ($kv in $savedEnv.GetEnumerator())
    {
        [Environment]::SetEnvironmentVariable($kv.Key, $kv.Value, 'Process')
    }
    if (Test-Path -LiteralPath $tempSimDir)
    {
        Remove-Item -LiteralPath $tempSimDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}
