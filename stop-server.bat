@echo off
cd /d "%~dp0"
title SOLID - Stop server

echo.
echo Stopping server on port 80...
echo.

netstat -ano | findstr ":80 " | findstr "LISTENING" > "%TEMP%\solid_port80.txt" 2>nul

set FOUND=0
for /f "tokens=5" %%P in (%TEMP%\solid_port80.txt) do (
    echo Killing PID %%P
    taskkill /F /PID %%P >nul 2>&1
    set FOUND=1
)

del "%TEMP%\solid_port80.txt" >nul 2>&1

if "%FOUND%"=="0" (
    echo Port 80 is already free.
) else (
    echo Port 80 is free now.
)

echo.
pause
