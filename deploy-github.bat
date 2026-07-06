@echo off
cd /d "%~dp0"
title SOLID - Deploy to GitHub

set GH=C:\Program Files\GitHub CLI\gh.exe

echo.
echo ========================================
echo   SOLID - Deploy to GitHub
echo ========================================
echo.

"%GH%" auth status >nul 2>&1
if errorlevel 1 (
    echo ERROR: GitHub not logged in.
    echo.
    echo Run this first:
    echo   "%GH%" auth login
    echo.
    pause
    exit /b 1
)

for /f "delims=" %%U in ('"%GH%" api user --jq .login 2^>nul') do set GH_USER=%%U
for /f "delims=" %%E in ('"%GH%" api user --jq .email 2^>nul') do set GH_EMAIL=%%E

if "%GH_USER%"=="" (
    echo ERROR: Could not read GitHub username.
    pause
    exit /b 1
)

if "%GH_EMAIL%"=="" set GH_EMAIL=%GH_USER%@users.noreply.github.com

echo GitHub user: %GH_USER%
echo.

if not exist ".git\" (
    git init
    git branch -M main
)

git config user.name "%GH_USER%"
git config user.email "%GH_EMAIL%"

git add .

git diff --cached --quiet
if errorlevel 1 (
    git commit -m "Initial commit: SOLID premium landing page"
)

echo.
echo Creating repo and pushing to GitHub...
"%GH%" repo create solid-perfume --public --source=. --remote=origin --push 2>nul
if errorlevel 1 (
    echo Repo may already exist. Pushing to origin...
    git remote remove origin 2>nul
    git remote add origin https://github.com/%GH_USER%/solid-perfume.git
    git push -u origin main
)

echo.
echo ========================================
echo   DONE!
echo   Repo: https://github.com/%GH_USER%/solid-perfume
echo.
echo   Live URL - deploy on Vercel:
echo   1. Open https://vercel.com/new
echo   2. Import "solid-perfume"
echo   3. Environment variable:
echo      NEXT_PUBLIC_INSTAGRAM_URL
echo      = https://www.instagram.com/solides_perf/
echo   4. Click Deploy
echo ========================================
echo.
pause
