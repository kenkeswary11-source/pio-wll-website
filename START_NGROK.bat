@echo off
echo.
echo ========================================
echo Starting ngrok Tunnel...
echo ========================================
echo.

if exist ngrok.exe (
    echo Starting ngrok...
    echo.
    echo Your public URL will appear below:
    echo.
    ngrok http 3000
) else (
    echo.
    echo ERROR: ngrok.exe not found!
    echo.
    echo Please download ngrok:
    echo 1. Go to: https://ngrok.com/download
    echo 2. Download Windows version
    echo 3. Extract ngrok.exe to this folder
    echo 4. Run this script again
    echo.
    pause
    exit
)

