<#
.SYNOPSIS
    将当前 Antigravity 终端环境中的连接地址、CSRF 令牌与项目 ID 同步给本地 AgentBoard 服务。
#>
[CmdletBinding()]
param(
    [string]$ServerUrl = 'http://127.0.0.1:18490'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

if ([string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_LS_ADDRESS) -or [string]::IsNullOrWhiteSpace($env:ANTIGRAVITY_CSRF_TOKEN))
{
    Write-Error '当前终端未包含 ANTIGRAVITY_LS_ADDRESS 或 ANTIGRAVITY_CSRF_TOKEN，请在 Antigravity 会话或内置终端中运行此脚本。'
    exit 1
}

$payload = @{
    lsAddress = $env:ANTIGRAVITY_LS_ADDRESS
    csrfToken = $env:ANTIGRAVITY_CSRF_TOKEN
    projectId = $env:ANTIGRAVITY_PROJECT_ID
} | ConvertTo-Json -Compress

$resp = Invoke-RestMethod -Method Post `
    -Uri "$($ServerUrl.TrimEnd('/'))/api/adapters/antigravity/handshake" `
    -ContentType 'application/json' `
    -Body $payload

Write-Host "已同步 Antigravity 连接到 AgentBoard：$($resp.lsAddress)（项目：$($resp.projectId)）" -ForegroundColor Green
