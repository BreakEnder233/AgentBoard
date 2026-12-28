<#
.SYNOPSIS
    兼容快捷入口：转发至统一的一键安装/热更新脚本 Install.ps1。
#>
[CmdletBinding()]
param(
    [string]$RepoRoot = '',
    [string]$UserHome = '',
    [string]$PluginTargetDir = (Join-Path $HOME '.gemini/config/plugins/agent-board'),
    [string]$DshProfileDir = '',
    [string]$ClaudeSkillsDir = '',
    [string]$CodexSkillsDir = '',
    [string]$PaseoSkillsDir = '',
    [string]$DshSkillsDir = '',
    [string]$ServerUrl = '',
    [string]$DefaultAdapter = '',
    [string]$Harness = 'auto',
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

$forward = @{
    Harness = $Harness
    AntigravityPluginDir = $PluginTargetDir
    MergeDrainTimeoutSeconds = $MergeDrainTimeoutSeconds
    ReconnectWaitSeconds = $ReconnectWaitSeconds
}
if (-not [string]::IsNullOrWhiteSpace($RepoRoot)) { $forward.RepoRoot = $RepoRoot }
if (-not [string]::IsNullOrWhiteSpace($UserHome)) { $forward.UserHome = $UserHome }
if (-not [string]::IsNullOrWhiteSpace($DshProfileDir)) { $forward.DshProfileDir = $DshProfileDir }
if (-not [string]::IsNullOrWhiteSpace($ClaudeSkillsDir)) { $forward.ClaudeSkillsDir = $ClaudeSkillsDir }
if (-not [string]::IsNullOrWhiteSpace($CodexSkillsDir)) { $forward.CodexSkillsDir = $CodexSkillsDir }
if (-not [string]::IsNullOrWhiteSpace($PaseoSkillsDir)) { $forward.PaseoSkillsDir = $PaseoSkillsDir }
if (-not [string]::IsNullOrWhiteSpace($DshSkillsDir)) { $forward.DshSkillsDir = $DshSkillsDir }
if (-not [string]::IsNullOrWhiteSpace($ServerUrl)) { $forward.ServerUrl = $ServerUrl }
if (-not [string]::IsNullOrWhiteSpace($DefaultAdapter)) { $forward.DefaultAdapter = $DefaultAdapter }
if ($SkipUiBuild) { $forward.SkipUiBuild = $true }
if ($SkipRestart) { $forward.SkipRestart = $true }
if ($ForceDuringMerge) { $forward.ForceDuringMerge = $true }
if ($ForceRestartAll) { $forward.ForceRestartAll = $true }
if ($EnableLegacyMcp) { $forward.EnableLegacyMcp = $true }
if ($SkipPathUpdate) { $forward.SkipPathUpdate = $true }
if ($Uninstall) { $forward.Uninstall = $true }

& (Join-Path $PSScriptRoot 'Install.ps1') @forward
exit $LASTEXITCODE
