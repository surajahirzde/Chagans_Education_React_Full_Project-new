@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 20 or newer from nodejs.org first.
  pause
  exit /b 1
)
if not exist "node_modules\vite" (
  call npm install
  if errorlevel 1 (
    echo Installation failed. Check your Node.js version and internet connection.
    pause
    exit /b 1
  )
)
echo Open http://localhost:3000 in your web browser after the server starts.
call npm start
pause
