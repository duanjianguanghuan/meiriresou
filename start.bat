@echo off
chcp 65001
cd /d "%~dp0"
echo ========================================
echo        Daily Hot Search - Startup
echo ========================================
echo.

if not exist "node_modules" (
    echo [1/2] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Installation failed!
        pause
        exit /b 1
    )
    echo Installation completed!
    echo.
)

echo [2/2] Starting development server...
echo Please visit: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call npm run dev
pause
