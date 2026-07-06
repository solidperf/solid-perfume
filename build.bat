@echo off
cd /d "%~dp0"
title SOLID - Build

echo.
echo ========================================
echo   SOLID - Build project
echo ========================================
echo.

if not exist "node_modules\" (
    echo Installing dependencies...
    call install.bat
)

call npm run build
if errorlevel 1 (
    echo.
    echo ERROR: Build failed.
    pause
    exit /b 1
)

echo.
echo Build OK. Run start-prod.bat
echo.
pause
