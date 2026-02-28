
@echo off
title KFZ Wesermarsch – Auto Setup & Run

echo ==============================================
echo KFZ Wesermarsch Enterprise Auto Setup Script
echo ==============================================
echo.

REM Check if Docker is installed
where docker >nul 2>nul
IF %ERRORLEVEL% EQU 0 (
    echo Docker detected.
    echo Starting with Docker...
    echo.
    docker compose up --build
    goto END
)

echo Docker not found. Using local Node environment...
echo.

REM Create .env if missing
IF NOT EXIST .env (
    echo Creating .env file from .env.example ...
    copy .env.example .env
)

echo Installing dependencies...
call npm install

echo Generating Prisma client...
call npx prisma generate

echo Running migrations...
call npx prisma migrate dev --name init

echo Seeding database...
call npx prisma db seed

echo.
echo Starting development server...
start http://localhost:3000
call npm run dev

:END
echo.
echo Script finished.
pause
