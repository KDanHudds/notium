# Notium Suite — build both apps for Windows
$Root = Split-Path $PSScriptRoot -Parent

Write-Host "Building Notium..." -ForegroundColor Cyan
Set-Location "$Root\apps\notium"
npm install
npm run build

Write-Host "Building Notium Code..." -ForegroundColor Cyan
Set-Location "$Root\apps\notium-code"
npm install
npm run build

Write-Host "Build complete!" -ForegroundColor Green
Write-Host "  Notium:      $Root\apps\notium\dist\"
Write-Host "  Notium Code: $Root\apps\notium-code\dist\"
