# Rivera CRM

CRM dashboard for a manufacturing (textile) business, built as a single-page React app.

**Live demo:** https://rivera-sepia.vercel.app

## Features
- Materials, products and bill-of-materials (BOM) management
- Dashboards and charts for production and sales data (Recharts)
- Period exports for reporting
- Staff attendance through a face-recognition kiosk (face-api.js) with device tokens
- Multi-language UI (i18next)

## Tech stack
React · TypeScript · Vite · Tailwind CSS · Recharts · i18next · face-api.js

## Run locally
```bash
npm install
cp .env.example .env   # set the API URL
npm run dev
```

`BACKEND_GAPS.md` lists the endpoints the frontend expects from the backend.
