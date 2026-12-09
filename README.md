# Khalasi Crane Service website (React + Vite)

## Run it on your computer
1. Install Node.js 20 or newer from https://nodejs.org
2. In this folder run:
   npm install
   npm run dev
3. Open the address it prints (usually http://localhost:5173)

## Build for the web
   npm run build
This creates a `dist` folder. Upload everything inside `dist` to your web host
(Netlify, Vercel, Hostinger, cPanel public_html, etc.). It works from any folder.

## What to edit
Everything is in `src/config.js`:
- GMB_URL and GMB_REVIEW_URL: paste your Google Business Profile link and review link.
  While empty, the Google buttons open a Google Maps search for the business.
- facebookUrl: paste the real Facebook page link.
- Phone, WhatsApp, email, address, services and gallery photos.
New photos go in `public/images` plus one line in PHOTOS.

Styles are in `src/index.css` (brand colours at the top). Each section is a file in `src/components`.
