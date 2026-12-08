[CmdletBinding()]
param(
    [ValidateSet('install', 'uninstall', 'status')]
    [string]$Action = 'install',

    [string]$ProfileDir = (Join-Path $env:USERPROFILE '.dsh\profiles\desktop')
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$PluginName = 'dsh-agent-board'
$PluginDir = $PSScriptRoot
$PackageJsonPath = Join-Path $ProfileDir 'package.json'
$NodeModulesDir = Join-Path $ProfileDir 'node_modules'
$LinkPath = Join-Path $NodeModulesDir $PluginName

function Read-JsonFile {
    param([string]$Path)
    if (-not (Test-Path -LiteralPath $Path)) {
        throw "未找到配置文件：$Path`n请确认已安装并至少启动过一次 DeepSeek Harness Desktop，或通过 -ProfileDir 指定正确路径。"
    }
    $raw = [System.IO.File]::ReadAllText($Path, [System.Text.Encoding]::UTF8)
    return $raw | ConvertFrom-Json
}

function Write-JsonFileNoBom {
    param([string]$Path, [object]$Data)
    $json = $Data | ConvertTo-Json -Depth 12
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, $json + "`n", $utf8NoBom)
}

function Remove-LinkSafely {
    param([string]$TargetPath)
    if (-not (Test-Path -LiteralPath $TargetPath)) {
        return
    }
    $item = Get-Item -LiteralPath $TargetPath -Force
    if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
        cmd /c rmdir "`"$TargetPath`"" | Out-Null
    } else {
        Remove-Item -LiteralPath $TargetPath -Recurse -Force
    }
}

function Ensure-NoteProperty {
    param([object]$Obj, [string]$Name, [object]$DefaultValue)
    if (-not ($Obj.PSObject.Properties.Name -contains $Name) -or $null -eq $Obj.$Name) {
        $Obj | Add-Member -NotePropertyName $Name -NotePropertyValue $DefaultValue -Force
    }
    return $Obj.$Name
}

if ($Action -eq 'status') {
    Write-Host "Profile 目录：$ProfileDir"
    Write-Host "插件源码目录：$PluginDir"
    if (-not (Test-Path -LiteralPath $PackageJsonPath)) {
        Write-Host "状态：未找到 profile package.json" -ForegroundColor Yellow
        exit 0
    }
    $pkg = Read-JsonFile -Path $PackageJsonPath
    $hasDep = ($pkg.PSObject.Properties.Name -contains 'dependencies') -and
              ($null -ne $pkg.dependencies) -and
              ($pkg.dependencies.PSObject.Properties.Name -contains $PluginName)
    $bundles = @()
    if (($pkg.PSObject.Properties.Name -contains 'dsh') -and
        ($null -ne $pkg.dsh) -and
        ($pkg.dsh.PSObject.Properties.Name -contains 'profile') -and
        ($null -ne $pkg.dsh.profile) -and
        ($pkg.dsh.profile.PSObject.Properties.Name -contains 'bundles')) {
        $bundles = @($pkg.dsh.profile.bundles)
    }
    $hasBundle = $bundles -contains $PluginName
    $hasLink = Test-Path -LiteralPath $LinkPath

    Write-Host "  dependencies 注册 : $hasDep"
    Write-Host "  bundles 注册      : $hasBundle"
    Write-Host "  node_modules 链接 : $hasLink ($LinkPath)"
    exit 0
}

if ($Action -eq 'uninstall') {
    $pkg = Read-JsonFile -Path $PackageJsonPath
    if (($pkg.PSObject.Properties.Name -contains 'dependencies') -and ($null -ne $pkg.dependencies)) {
        if ($pkg.dependencies.PSObject.Properties.Name -contains $PluginName) {
            $pkg.dependencies.PSObject.Properties.Remove($PluginName)
        }
    }
    if (($pkg.PSObject.Properties.Name -contains 'dsh') -and
        ($null -ne $pkg.dsh) -and
        ($pkg.dsh.PSObject.Properties.Name -contains 'profile') -and
        ($null -ne $pkg.dsh.profile) -and
        ($pkg.dsh.profile.PSObject.Properties.Name -contains 'bundles')) {
        $pkg.dsh.profile.bundles = @($pkg.dsh.profile.bundles | Where-Object { $_ -ne $PluginName })
    }
    Write-JsonFileNoBom -Path $PackageJsonPath -Data $pkg
    Remove-LinkSafely -TargetPath $LinkPath

    Write-Host "已卸载插件 $PluginName。" -ForegroundColor Green
    Write-Host "请完整重启 DeepSeek Harness Desktop 使变更生效。"
    exit 0
}

# 默认：install
$pkg = Read-JsonFile -Path $PackageJsonPath

if (-not (Test-Path -LiteralPath $NodeModulesDir)) {
    New-Item -ItemType Directory -Path $NodeModulesDir -Force | Out-Null
}

Remove-LinkSafely -TargetPath $LinkPath
$mklinkOutput = cmd /c mklink /J "`"$LinkPath`"" "`"$PluginDir`"" 2>&1
if ($LASTEXITCODE -ne 0) {
    throw "创建目录联接失败：$mklinkOutput"
}

$deps = Ensure-NoteProperty -Obj $pkg -Name 'dependencies' -DefaultValue ([PSCustomObject]@{})
$fileSpec = 'file:' + ($PluginDir -replace '\\', '/')
$deps | Add-Member -NotePropertyName $PluginName -NotePropertyValue $fileSpec -Force

$dsh = Ensure-NoteProperty -Obj $pkg -Name 'dsh' -DefaultValue ([PSCustomObject]@{})
$profile = Ensure-NoteProperty -Obj $dsh -Name 'profile' -DefaultValue ([PSCustomObject]@{})
$bundles = @()
if (($profile.PSObject.Properties.Name -contains 'bundles') -and ($null -ne $profile.bundles)) {
    $bundles = @($profile.bundles)
}
if (-not ($bundles -contains $PluginName)) {
    $bundles += $PluginName
}
$profile | Add-Member -NotePropertyName 'bundles' -NotePropertyValue $bundles -Force

Write-JsonFileNoBom -Path $PackageJsonPath -Data $pkg

Write-Host "插件 $PluginName 安装完成！" -ForegroundColor Green
Write-Host "  链接路径：$LinkPath -> $PluginDir"
Write-Host "  配置文件：$PackageJsonPath"
Write-Host ""
Write-Host "请完整重启 DeepSeek Harness Desktop 生效。" -ForegroundColor Cyan
