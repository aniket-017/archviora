@echo off
title ARCHVIORA website
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get the LTS version from https://nodejs.org then run this again. & pause & exit /b)
echo Installing packages...
call npm install
echo.
echo Starting the site at http://localhost:3000  (keep this window open, press Ctrl+C to stop)
start "" http://localhost:3000
call npm run dev
pause
