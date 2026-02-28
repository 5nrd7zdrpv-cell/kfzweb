
@echo off
title Prisma Seed Fix – KFZ Wesermarsch

echo ==============================================
echo Prisma Seed Auto-Fix Script
echo ==============================================
echo.

REM 1. Install required dev dependencies
echo Installing required dev dependencies...
call npm install -D ts-node typescript @types/node

REM 2. Add prisma.seed config if missing
echo Checking package.json for prisma seed configuration...

findstr /C:"\"prisma\"" package.json >nul
IF %ERRORLEVEL% NEQ 0 (
    echo Adding prisma seed configuration...
    powershell -Command "(Get-Content package.json) -replace '}\s*$', ',\"prisma\":{\"seed\":\"ts-node prisma/seed.ts\"}}' | Set-Content package.json"
) ELSE (
    echo Prisma seed configuration already exists.
)

REM 3. Ensure Docker DB is running
echo.
echo Starting Docker containers...
docker compose up -d

REM 4. Run Prisma migration
echo Running Prisma migration...
call npx prisma migrate dev --name init

REM 5. Run Prisma seed
echo Running Prisma seed...
call npx prisma db seed

echo.
echo ==============================================
echo Prisma Seed Setup Completed.
echo ==============================================
pause
