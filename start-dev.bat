@echo off
echo 🚀 Starting Inventory Management Platform...
echo ===============================================

echo 🔧 Starting Backend Server...
start "Backend Server" cmd /k "cd apps\backend && npm run start:dev"

echo ⏳ Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo 🌐 Starting Frontend Server...
start "Frontend Server" cmd /k "cd apps\frontend && npm run dev"

echo ⏳ Waiting for services to start...
timeout /t 5 /nobreak >nul

echo 🌐 Opening your platform...
start http://localhost:3000

echo ✅ Development environment started!
echo 📱 Backend: http://localhost:3001
echo 🌐 Frontend: http://localhost:3000
echo 🔄 Both services will auto-reload on file changes!
echo.
echo 💡 To stop services: Close the command windows or press Ctrl+C
pause
