<#
.SYNOPSIS
    兼容快捷入口：转发至统一的一键安装/热更新脚本 Install.ps1。
#>
[CmdletBinding()]
param(
    [string]$RepoRoot = '',
    [string]$UserHome = '',
    [string]$PluginTargetDir = (Join-Path $HOME '.gemini/config/plugins/agent-board'),
    [string]$ServerUrl = '',
    [string]$Harness = 'auto',
    [switch]$SkipUiBuild,
    [switch]$SkipRestart,
    [switch]$ForceDuringMerge,
    [int]$MergeDrainTimeoutSeconds = 0,
    [switch]$ForceRestartAll,
    [int]$ReconnectWaitSeconds = 15,
    [switch]$EnableLegacyMcp,
    [switch]$SkipPathUpdate
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$forward = @{
    Harness = $Harness
    AntigravityPluginDir = $PluginTargetDir
    MergeDrainTimeoutSeconds = $MergeDrainTimeoutSeconds
    ReconnectWaitSeconds = $ReconnectWaitSeconds
}
if (-not [string]::IsNullOrWhiteSpace($RepoRoot)) { $forward.RepoRoot = $RepoRoot }
if (-not [string]::IsNullOrWhiteSpace($UserHome)) { $forward.UserHome = $UserHome }
if (-not [string]::IsNullOrWhiteSpace($ServerUrl)) { $forward.ServerUrl = $ServerUrl }
if ($SkipUiBuild) { $forward.SkipUiBuild = $true }
if ($SkipRestart) { $forward.SkipRestart = $true }
if ($ForceDuringMerge) { $forward.ForceDuringMerge = $true }
if ($ForceRestartAll) { $forward.ForceRestartAll = $true }
if ($EnableLegacyMcp) { $forward.EnableLegacyMcp = $true }
if ($SkipPathUpdate) { $forward.SkipPathUpdate = $true }

& (Join-Path $PSScriptRoot 'Install.ps1') @forward
exit $LASTEXITCODE
