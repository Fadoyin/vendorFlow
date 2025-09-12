# 🚀 Start Development Environment Script
# This script starts both backend and frontend with live reload

Write-Host "🚀 Starting Inventory Management Platform..." -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Cyan

# Start Backend in background
Write-Host "🔧 Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'apps/backend'; npm run start:dev"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend in background
Write-Host "🌐 Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'apps/frontend'; npm run dev"

# Wait for services to start
Write-Host "⏳ Waiting for services to start..." -ForegroundColor Cyan
Start-Sleep -Seconds 5

# Open browser
Write-Host "🌐 Opening your platform..." -ForegroundColor Green
Start-Process "http://localhost:3000"

Write-Host "✅ Development environment started!" -ForegroundColor Green
Write-Host "📱 Backend: http://localhost:3001" -ForegroundColor Cyan
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🔄 Both services will auto-reload on file changes!" -ForegroundColor Yellow
Write-Host ""
Write-Host "💡 To stop services: Close the PowerShell windows or press Ctrl+C" -ForegroundColor Gray
