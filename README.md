# Beds & Sofas Spain — Online Store + Admin

Professional furniture store with WhatsApp checkout and admin panel.

## Features

### Customer store
- Beautiful product catalogue with search & categories
- Multi-image product gallery (different angles)
- Cart with live total calculation
- Checkout → WhatsApp (+34 693 47 74 40)
- English / Spanish language toggle
- PWA (installable on phone & desktop)
- About Us page with team photos
- Fast even with many products

### Admin panel (`/admin`)
- Login (demo email gate — replace with Google Auth)
- Add / edit / delete unlimited products
- Multiple images per product
- Prices, colours, categories, featured flag

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

Admin: http://localhost:3000/admin

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import in Vercel
3. Deploy (build command: `npm run build`, output: `dist`)

## WhatsApp number

Orders go to: **+34 693 47 74 40**

Change in `src/lib/store.jsx` if needed (`WHATSAPP` constant).

## PWA icons

Uses `/public/logo.png` for app icons.

## Notes

- Products are stored in the browser (localStorage) for the demo admin.
- For multi-device admin + real Google login, connect Firebase later.
- Seed products are included so the store looks full immediately.
