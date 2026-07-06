@echo off
cd /d "%~dp0"
title SOLID - Production Server

echo.
echo ========================================
echo   SOLID - Production mode
echo   http://0.0.0.0:80
echo ========================================
echo.
echo Local:  http://localhost
echo.
echo Port 80 needs Administrator rights.
echo Right-click this file - Run as administrator
echo.

if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: npm install failed.
        pause
        exit /b 1
    )
)

echo Freeing port 80...
netstat -ano | findstr ":80 " | findstr "LISTENING" > "%TEMP%\solid_port80.txt" 2>nul
for /f "tokens=5" %%P in (%TEMP%\solid_port80.txt) do taskkill /F /PID %%P >nul 2>&1
del "%TEMP%\solid_port80.txt" >nul 2>&1

echo Building project...
call npm run build
if errorlevel 1 (
    echo ERROR: Build failed.
    pause
    exit /b 1
)

echo.
echo Starting production server...
echo.

call npm run start

echo.
echo Server stopped.
pause
