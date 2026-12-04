<#
.SYNOPSIS
    兼容入口：转发至 HotUpdate.ps1（一键构建并零中断热更新 AgentBoard）。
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

& (Join-Path $PSScriptRoot 'HotUpdate.ps1') @PSBoundParameters
exit $LASTEXITCODE
