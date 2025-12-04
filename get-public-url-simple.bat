@echo off
echo.
echo ========================================
echo Creating Public URL (No Password)
echo ========================================
echo.
echo Trying alternative method...
echo.

REM Try using serveo via SSH
ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=NUL -R 80:localhost:3000 serveo.net 2>&1 | findstr /i "https://" > PUBLIC_URL.txt

if exist PUBLIC_URL.txt (
    echo.
    echo ========================================
    echo YOUR PUBLIC URL:
    echo ========================================
    echo.
    type PUBLIC_URL.txt
    echo.
    echo ========================================
    echo.
) else (
    echo.
    echo Using npx localtunnel with random subdomain...
    echo.
    npx -y localtunnel --port 3000 --subdomain pio-wll-%RANDOM%
)

pause

