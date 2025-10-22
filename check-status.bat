@echo off
echo Checking CipherStudio Server Status...
echo.

echo Checking Django Backend (Port 8000)...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8000/api/' -TimeoutSec 5; Write-Host 'Backend: RUNNING' -ForegroundColor Green } catch { Write-Host 'Backend: NOT RUNNING' -ForegroundColor Red }"

echo.
echo Checking React Frontend (Port 3000)...
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:3000' -TimeoutSec 5; Write-Host 'Frontend: RUNNING' -ForegroundColor Green } catch { Write-Host 'Frontend: NOT RUNNING' -ForegroundColor Red }"

echo.
echo If both servers are running, you can access:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8000/api/
echo.
pause
