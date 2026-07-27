$ErrorActionPreference = "Stop"

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$tools = Join-Path $env:LOCALAPPDATA "SyntaxCircleMobileTools"
$sdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
$cmdline = Join-Path $sdk "cmdline-tools\latest"
$jdk = Join-Path $tools "jdk-21"

if (!(Test-Path (Join-Path $jdk "bin\java.exe"))) {
  throw "Java 21 was not found at $jdk."
}

if (!(Test-Path (Join-Path $sdk "platforms\android-35"))) {
  throw "Android SDK 35 was not found at $sdk."
}

$env:JAVA_HOME = $jdk
$env:ANDROID_HOME = $sdk
$env:ANDROID_SDK_ROOT = $sdk
$env:PATH = "$env:JAVA_HOME\bin;$cmdline\bin;$sdk\platform-tools;$env:PATH"

Push-Location $root
npm run mobile:sync
Push-Location "android"
.\gradlew.bat assembleDebug
Pop-Location

$dist = Join-Path $root "dist\mobile"
New-Item -ItemType Directory -Force -Path $dist | Out-Null
Copy-Item -LiteralPath (Join-Path $root "android\app\build\outputs\apk\debug\app-debug.apk") -Destination (Join-Path $dist "SyntaxCircle-android-debug.apk") -Force
Pop-Location

Write-Host "APK ready: dist\mobile\SyntaxCircle-android-debug.apk"
