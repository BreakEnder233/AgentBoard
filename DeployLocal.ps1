<#
.SYNOPSIS
    兼容入口：转发至统一脚本 Install.ps1。
#>
[CmdletBinding()]
param(
    [string]$RepoRoot = '',
    [string]$PluginTargetDir = (Join-Path $HOME '.gemini/config/plugins/agent-board'),
    [string]$ServerUrl = '',
    [string]$Harness = 'auto',
    [switch]$SkipUiBuild,
    [switch]$SkipRestart,
    [switch]$ForceDuringMerge,
    [int]$MergeDrainTimeoutSeconds = 600,
    [switch]$ForceRestartAll,
    [int]$ReconnectWaitSeconds = 15
)

& (Join-Path $PSScriptRoot 'HotUpdate.ps1') @PSBoundParameters
exit $LASTEXITCODE
