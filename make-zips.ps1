# Упаковывает «чистые» пакеты из release/ в downloads/*.zip.
# Пишем архив вручную через .NET, а не через Compress-Archive:
# у PowerShell 5.1 Compress-Archive ставит в путях «\» вместо «/», и на Mac/Linux
# вместо папки assets/ получаются файлы с именем вида "assets\logo.svg".
# Запуск: powershell -ExecutionPolicy Bypass -File make-zips.ps1
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = $PSScriptRoot
$out = Join-Path $root 'downloads'
New-Item -ItemType Directory -Force $out | Out-Null

foreach ($dir in Get-ChildItem (Join-Path $root 'release') -Directory) {
  $zipPath = Join-Path $out "vertical-group-$($dir.Name).zip"
  if (Test-Path $zipPath) { Remove-Item $zipPath -Force -Confirm:$false }
  $zip = [IO.Compression.ZipFile]::Open($zipPath, 'Create')
  try {
    foreach ($file in Get-ChildItem $dir.FullName -Recurse -File) {
      $rel = $file.FullName.Substring($dir.FullName.Length + 1).Replace('\', '/')
      [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file.FullName, $rel, 'Optimal')
    }
  } finally {
    $zip.Dispose()
  }
  Write-Output "OK $($dir.Name): $([math]::Round((Get-Item $zipPath).Length / 1KB)) KB"
}
