@echo off
echo ================================
echo   Fast Fatehpura - Starting App
echo ================================
echo.

echo Starting Backend Server...
start "Fast Fatehpura - Backend" cmd /k "cd /d %~dp0backend && node server.js"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Fast Fatehpura - Frontend" cmd /k "cd /d %~dp0frontend && npm run dev -- --port 3000"

echo.
echo ================================
echo Both servers are starting...
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo ================================
echo.
echo Opening browser in 5 seconds...
timeout /t 5 /nobreak > nul

start http://localhost:3000

echo Done! You can close this window.
