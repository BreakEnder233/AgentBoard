<#
.SYNOPSIS
    将当前 Antigravity 终端环境中的连接地址、CSRF 令牌与项目 ID 同步给本地 AgentBoard 服务。
    优先委派 `agentboard sync-env --force`，CLI 未就绪时自动回退至 HTTP POST 握手。
#>
[CmdletBinding()]
param(
    [string]$ServerUrl = 'http://127.0.0.1:18490',
    [string]$UserHome = '',
    [switch]$Quiet
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

if ([string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_LS_ADDRESS) -or [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_CSRF_TOKEN))
{
    Write-Error '当前终端未包含 ANTIGRAVITY_LS_ADDRESS 或 ANTIGRAVITY_CSRF_TOKEN，请在 Antigravity 会话或内置终端中运行此脚本。'
    exit 1
}

$normalizedUrl = $ServerUrl.TrimEnd('/')
$resolvedUserHome = if (-not [string]::IsNullOrWhiteSpace($UserHome))
{
    $UserHome
}
elseif (-not [string]::IsNullOrWhiteSpace($env:AGENTBOARD_HOME))
{
    $env:AGENTBOARD_HOME
}
else
{
    Join-Path $HOME '.agentboard'
}

$cliExeCandidates = @(
    (Join-Path $resolvedUserHome 'bin\agentboard.exe'),
    (Join-Path $resolvedUserHome 'bin\agentboard')
)
$cliPath = $cliExeCandidates | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
if ([string]::IsNullOrWhiteSpace($cliPath))
{
    $cliCmd = Get-Command 'agentboard' -ErrorAction SilentlyContinue
    if ($null -ne $cliCmd -and -not [string]::IsNullOrWhiteSpace($cliCmd.Source))
    {
        $cliPath = $cliCmd.Source
    }
}

if (-not [string]::IsNullOrWhiteSpace($cliPath))
{
    $cliArgs = @('sync-env', '--force', '--server', $normalizedUrl)
    if (-not [string]::IsNullOrWhiteSpace($UserHome))
    {
        $cliArgs += @('--user-home', $UserHome)
    }
    if ($Quiet)
    {
        $cliArgs += '--quiet'
    }

    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try
    {
        & $cliPath @cliArgs
        if ($LASTEXITCODE -eq 0)
        {
            exit 0
        }
    }
    catch
    {
        # CLI 执行异常时回退原 HTTP POST 握手。
    }
    finally
    {
        $ErrorActionPreference = $prevEap
    }
}

$payload = @{
    lsAddress = $env:ANTIGRAVITY_LS_ADDRESS
    csrfToken = $env:ANTIGRAVITY_CSRF_TOKEN
    projectId = $env:ANTIGRAVITY_PROJECT_ID
} | ConvertTo-Json -Compress

$resp = Invoke-RestMethod -Method Post `
    -Uri "$normalizedUrl/api/adapters/antigravity/handshake" `
    -ContentType 'application/json' `
    -Body $payload

if (-not $Quiet)
{
    Write-Host "已同步 Antigravity 连接到 AgentBoard：$($resp.lsAddress)（项目：$($resp.projectId)）" -ForegroundColor Green
}
