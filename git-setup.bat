@echo off
echo.
echo ========================================
echo Setting Up Git for Railway Deployment
echo ========================================
echo.

REM Check if git is initialized
if exist .git (
    echo Git already initialized!
    echo.
) else (
    echo Initializing Git...
    git init
    echo.
)

echo Adding all files...
git add .

echo.
echo Committing files...
git commit -m "PIO W.L.L website - ready for Railway deployment"

echo.
echo ========================================
echo Git Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Create GitHub repository at: https://github.com/new
echo 2. Run these commands:
echo    git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo Then deploy on Railway!
echo.
pause

