@echo off
title SmartPark AI - Launching Full-Stack Application
echo ============================================================
echo   SmartPark AI - Smart Parking Management System
echo ============================================================
echo.

echo [1/2] Starting Backend Server (FastAPI + Uvicorn)...
start "SmartPark AI - Backend" cmd /k "cd backend && python run.py"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend Dev Server (React + Vite)...
start "SmartPark AI - Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================================
echo   SmartPark AI is now starting up!
echo   Frontend : http://localhost:5173
echo   Backend  : http://localhost:8000
echo   API Docs : http://localhost:8000/docs
echo ============================================================
echo.
pause
