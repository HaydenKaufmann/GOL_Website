$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Building image..." -ForegroundColor Cyan
docker build -t react-game-of-life .

Write-Host "Stopping existing container (if any)..." -ForegroundColor Cyan
docker rm -f react-game-of-life 2>$null

Write-Host "Starting container on http://localhost:3000" -ForegroundColor Green
docker run -d --name react-game-of-life -p 3000:80 react-game-of-life

Write-Host "Done." -ForegroundColor Green
