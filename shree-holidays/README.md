# Shree Holidays — Tours & Travels Website
React + Vite + Tailwind CSS v4 (static website)

## 1. Run on your computer
Open this folder in VS Code (the folder that contains package.json), then in the terminal:

    npm install
    npm run dev

Open the link shown (usually http://localhost:5173).

## 2. Build for hosting
    npm run build
Upload everything inside the `dist` folder to your hosting (Netlify, Vercel, cPanel public_html...).

## 3. Add a NEW TOUR  (+ pop-up notification)
File: src/data.js  ->  find `export const PACKAGES = [`
Copy the sample tour block, paste it as the first item, edit it, keep `isNew: true`.
Visitors see a "NEW" label on the card and a pop-up "New tour just added".
When it is no longer new, delete `isNew: true`.

## 4. Change your details
src/data.js -> BRAND (phone, WhatsApp number, email, address, social links)
Prices / packages / reviews / FAQ are in the same file.

## 5. Photos
Put your photos in the `public` folder and use  img: "/your-photo.jpg"  in src/data.js.

## 6. Colours
src/index.css -> `@theme { ... }` block.
