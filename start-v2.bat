@echo off
echo ============================================
echo   Fast Fatehpura v2 - Multi-vendor Platform
echo ============================================
echo.

echo [1/3] Starting Backend API Server...
start "FF Backend - Port 5001" cmd /k "cd /d %~dp0server && node server.js"

echo [2/3] Waiting for backend...
timeout /t 4 /nobreak > nul

echo [3/3] Starting Next.js Frontend...
start "FF Frontend - Port 3000" cmd /k "cd /d %~dp0client && npm run dev"

echo.
echo ============================================
echo  Both servers starting...
echo.
echo  API:      http://localhost:5001
echo  Frontend: http://localhost:3000
echo  Admin:    http://localhost:3000/admin
echo  Owner:    http://localhost:3000/owner
echo ============================================
echo.
echo Opening in browser in 8 seconds...
timeout /t 8 /nobreak > nul
start http://localhost:3000

echo Done!
