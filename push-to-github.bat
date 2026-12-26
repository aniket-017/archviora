@echo off
title Push ARCHVIORA to GitHub
cd /d "%~dp0"
where git >nul 2>nul || (echo Git is not installed. Get it from https://git-scm.com/download/win then run this again. & pause & exit /b)
if not exist .git git init
git add .
git commit -m "ARCHVIORA website: new design, Flow imagery, catalogue"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/aniket-017/archviora.git
git push -u origin main
echo.
echo Done. Check https://github.com/aniket-017/archviora
pause
