@echo off
title KFZ Wesermarsch – Local Dev Setup (No Docker)

echo ==============================================
echo KFZ Wesermarsch Local Setup Script
echo ==============================================
echo.

set /p PGPASSWORD=Bitte PostgreSQL Passwort fuer User "postgres" eingeben: 

echo.
echo Checking database "kfz"...
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'kfz'" | findstr 1 >nul
IF %ERRORLEVEL% NEQ 0 (
    echo Creating database kfz...
    psql -U postgres -c "CREATE DATABASE kfz;"
) ELSE (
    echo Database already exists.
)

echo.
echo Writing .env file...
echo DATABASE_URL="postgresql://postgres:%PGPASSWORD%@localhost:5432/kfz" > .env
echo JWT_SECRET="SuperSichererKey123" >> .env

echo.
echo Installing npm dependencies...
call npm install

echo Installing dev dependencies...
call npm install -D ts-node typescript @types/node

echo.
echo Generating Prisma client...
call npx prisma generate

echo.
echo Running Prisma migration...
call npx prisma migrate dev --name init

echo.
echo Ensuring prisma seed config exists...
findstr /C:"\"prisma\"" package.json >nul
IF %ERRORLEVEL% NEQ 0 (
    powershell -Command "(Get-Content package.json) -replace '}\s*$', ',"prisma":{"seed":"ts-node prisma/seed.ts"}}' | Set-Content package.json"
)

echo.
echo Seeding database...
call npx prisma db seed

echo.
echo Starting development server...
start http://localhost:3000
call npm run dev

echo.
echo ==============================================
echo Local setup complete.
echo ==============================================
pause
