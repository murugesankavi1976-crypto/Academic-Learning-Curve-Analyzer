@echo off
setlocal

set "ROOT=%~dp0"
set "SERVER_DIR=%ROOT%server"
set "CLIENT_DIR=%ROOT%client"

if not exist "%SERVER_DIR%\package.json" (
  echo [ERROR] Server package.json not found at "%SERVER_DIR%"
  pause
  exit /b 1
)

if not exist "%CLIENT_DIR%\package.json" (
  echo [ERROR] Client package.json not found at "%CLIENT_DIR%"
  pause
  exit /b 1
)

echo Seeding demo users...
call cmd /c "cd /d "%SERVER_DIR%" && npm run seed:admin"
if errorlevel 1 (
  echo [ERROR] Failed to seed demo users.
  pause
  exit /b 1
)

echo Seeding sample records...
call cmd /c "cd /d "%SERVER_DIR%" && npm run seed:records"
if errorlevel 1 (
  echo [ERROR] Failed to seed sample records.
  pause
  exit /b 1
)

echo Starting backend in background...
start /min "ALCA Backend" cmd /c "cd /d "%SERVER_DIR%" && npm run dev"

echo Starting frontend in background...
start /min "ALCA Frontend" cmd /c "cd /d "%CLIENT_DIR%" && npm run dev"

echo.
echo ALCA started.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173 or the next available Vite port
echo.
echo You can close this launcher window.
pause
