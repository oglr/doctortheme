param(
  [string]$Reason = "major-change"
)

$ErrorActionPreference = "Stop"

$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$aixRoot = Split-Path -Parent $scriptRoot
$projectRoot = Split-Path -Parent $aixRoot
$backupRoot = Join-Path $aixRoot "backups"

New-Item -ItemType Directory -Force $backupRoot | Out-Null

$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$safeReason = ($Reason -replace "[^A-Za-z0-9_-]", "-")
$zipPath = Join-Path $backupRoot ("backup_{0}_{1}.zip" -f $timestamp, $safeReason)

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open(
  $zipPath,
  [System.IO.Compression.ZipArchiveMode]::Create
)

try {
  Get-ChildItem -Path $projectRoot -Recurse -File -Force |
    Where-Object {
      $_.FullName -notlike (Join-Path $backupRoot "*")
    } |
    ForEach-Object {
      $relative = $_.FullName.Substring($projectRoot.Length + 1)
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
        $zip,
        $_.FullName,
        $relative,
        [System.IO.Compression.CompressionLevel]::Optimal
      ) | Out-Null
    }
}
finally {
  $zip.Dispose()
}

Write-Output $zipPath
