@echo off
echo Starting CipherStudio Development Environment...
echo.

echo Starting Django Backend Server...
start "Django Backend" cmd /k "cd cipherstudio-backend && .\venv\Scripts\Activate.ps1 && python manage.py runserver"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting React Frontend Server...
start "React Frontend" cmd /k "cd cipherstudio-frontend && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul
