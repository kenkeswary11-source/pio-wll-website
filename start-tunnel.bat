@echo off
echo ========================================
echo Starting Public URL Tunnel...
echo ========================================
echo.
echo Your server should be running on port 3000
echo.
echo Starting LocalTunnel...
echo.
echo IMPORTANT: Copy the URL shown below (it will look like: https://xxxxx.loca.lt)
echo Share this URL with your client!
echo.
echo Press Ctrl+C to stop the tunnel
echo.
npx -y localtunnel --port 3000
pause

