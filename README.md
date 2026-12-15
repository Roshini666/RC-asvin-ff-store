# RC ASVIN FF STORE

A polished, zero-dependency, runnable web showcase for **RC ASVIN FF STORE** — a **fictional** Free Fire gaming-profile showcase and demo marketplace.

> **Important Demo Disclaimer:** All profiles, UID/code tags, prices, WhatsApp enquiries, UPI checkout screens, and Admin Dashboard records are purely **fictional UI/UX demonstrations**. This project does **not** collect account credentials or OTPs, and does **not** process real account transfers or real payments.

## Features

- **Premium Black / Red / Purple Neon Design:** Glassmorphic cards, cyber grid background, floating neon ember canvas, responsive mobile drawer, and custom SVG profile artwork.
- **₹3,000 – ₹1,00,000 Fictional Free Fire Example Accounts:** 8 curated example profiles spanning ₹3,000 to ₹1,00,000 with full fictional details (Demo UID, Demo IGN, BR & CS Rank, Elite/Booyah Passes, K/D & Headshot stats, Gloo Walls, Emotes, Evo Gun list, and Rare Bundles).
- **Animated Hero Spotlight:** Cycles through featured fictional profiles with quick inspect access.
- **Search, Price Range & Category Filters:** Live search across title, code, UID, IGN, Evo guns, and bundles, price-tier dropdown (`₹3,000–₹10,000` up to `₹70,001–₹1,00,000`), category pills (`All`, `Evo Max`, `Grandmaster`, `Old OG`, `Criminal & Bundles`, `Budget`), status filter, and sorting.
- **Configurable WhatsApp Enquiry:** Generates `https://wa.me/...` enquiry links using a configurable placeholder phone number (`919000000000` by default) editable in `js/config.js` or live inside **Admin Demo → Store & WhatsApp Settings**.
- **Demo UPI Checkout UI (Non-Processing):** Interactive UPI app selector, decorative `DEMO ONLY` SVG QR code, copyable placeholder UPI ID, and simulated order receipt generation (no payment processing).
- **Demo Admin Dashboard:** Create, edit, and delete fictional listings, inspect simulated checkout orders, update store/WhatsApp settings, or reset demo data—all persisted locally in browser `localStorage`.

## Project Structure

- `index.html` — Main responsive storefront and modals (Profile Details, Demo UPI Checkout, Admin Demo Dashboard)
- `css/styles.css` — Black/red/purple neon theme, responsive layout, animations
- `js/config.js` — Default store name, placeholder WhatsApp number, placeholder UPI ID
- `js/data.js` — Fictional demo listings dataset and procedural neon SVG artwork builder
- `js/app.js` — Storefront filtering, WhatsApp enquiry builder, non-processing checkout simulation, and Admin CRUD logic
- `serve.ps1` — Zero-dependency PowerShell HTTP server for Windows

## How to Run

### Option 1: Instant Open (Zero Setup)
Double-click `index.html` in File Explorer to open it directly in any modern browser.

### Option 2: Run via Local HTTP Server (PowerShell)
From the project folder, run:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open `http://localhost:8080` in your browser.
