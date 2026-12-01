<#
.SYNOPSIS
    一键构建 AgentBoard（统一前端 + Release 服务端）、同步插件到本地 Antigravity 目录并重启本地后台服务。
#>
[CmdletBinding()]
param(
    [string]$RepoRoot = '',
    [string]$PluginTargetDir = (Join-Path $HOME '.gemini/config/plugins/agent-board'),
    [string]$ServerUrl = 'http://127.0.0.1:18490',
    [switch]$SkipUiBuild,
    [switch]$SkipRestart
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$agentBoardRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrWhiteSpace($RepoRoot))
{
    $RepoRoot = (Resolve-Path (Join-Path $agentBoardRoot '..\..')).Path
}

Write-Host "[1/4] 构建统一前端（Web + MCP App 侧边栏）..." -ForegroundColor Cyan
if (-not $SkipUiBuild)
{
    Push-Location (Join-Path $agentBoardRoot 'McpAppUi')
    try
    {
        if (-not (Test-Path 'node_modules'))
        {
            npm ci --no-audit --no-fund
        }
        npm run build
    }
    finally
    {
        Pop-Location
    }
}

Write-Host "[2/4] 编译 AgentBoard.sln (Release)..." -ForegroundColor Cyan
dotnet build (Join-Path $agentBoardRoot 'AgentBoard.sln') -c Release

Write-Host "[3/4] 同步插件定义与技能到 $PluginTargetDir ..." -ForegroundColor Cyan
$pluginSource = Join-Path $agentBoardRoot 'plugin'
New-Item -ItemType Directory -Force -Path $PluginTargetDir | Out-Null
Copy-Item -Path (Join-Path $pluginSource '*') -Destination $PluginTargetDir -Recurse -Force

if (-not $SkipRestart)
{
    Write-Host "[4/4] 重启后台 AgentBoard.Server 守护进程..." -ForegroundColor Cyan
    $running = Get-CimInstance Win32_Process -Filter "Name = 'dotnet.exe'" |
        Where-Object { $_.CommandLine -and $_.CommandLine -like '*AgentBoard.Server.dll*' -and $_.CommandLine -like '*--daemon*' }
    foreach ($proc in $running)
    {
        Write-Host "  停止旧后台进程 PID=$($proc.ProcessId)..." -ForegroundColor Yellow
        Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
    }

    $serverDll = Join-Path $agentBoardRoot 'Src\AgentBoard.Server\bin\Release\net10.0\AgentBoard.Server.dll'
    Start-Process -FilePath 'dotnet' `
        -ArgumentList @("`"$serverDll`"", '--daemon', '--host', '127.0.0.1', '--port', '18490', '--repo', "`"$RepoRoot`"") `
        -WindowStyle Hidden

    Start-Sleep -Seconds 2
    if (-not [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_LS_ADDRESS) -and -not [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_CSRF_TOKEN))
    {
        & (Join-Path $agentBoardRoot 'SyncAntigravity.ps1') -ServerUrl $ServerUrl
    }
}

Write-Host "AgentBoard 本地发布完成！浏览器地址：$ServerUrl" -ForegroundColor Green
