
# KFZ Wesermarsch Enterprise

## Voraussetzungen
- Node 20+
- Docker (optional)
- PostgreSQL

## Setup ohne Docker

npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run dev

## Setup mit Docker

docker compose up --build

## Admin Login
admin@gutachter-wesermarsch.de
Admin123!

## Production (IONOS VPS Empfehlung)

- VPS Linux (Ubuntu 22.04)
- 2 vCores
- 4GB RAM
- Docker installieren
- SSL via Certbot
