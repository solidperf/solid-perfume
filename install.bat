@echo off
cd /d "%~dp0"
title SOLID - Install

echo.
echo ========================================
echo   SOLID - Install dependencies
echo ========================================
echo.

where npm >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm not found. Install Node.js from https://nodejs.org
    pause
    exit /b 1
)

call npm install
if errorlevel 1 (
    echo.
    echo ERROR: npm install failed.
    pause
    exit /b 1
)

echo.
echo Done. Run start-dev.bat or start-prod.bat
echo.
pause
