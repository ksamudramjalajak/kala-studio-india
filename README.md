# KALA STUDIO (काला इंडिया) — Modern Indian E-Commerce Storefront

![React](https://img.shields.io/badge/React-18.3-1A2744?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-1A2744?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-6.0-1A2744?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Lucide](https://img.shields.io/badge/Lucide_Icons-0.468-D95D24?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-0F6E6E?style=for-the-badge&logo=github)

> **Live Storefront (GitHub Pages):** https://ksamudramjalajak.github.io/kala-studio-india/ *(enable **Settings → Pages → Source: GitHub Actions** once in your repo settings)*

### About
> **Modern Indian craft, audio & lifestyle e-commerce storefront built with React 18, TypeScript & Vite — featuring INR (₹) default pricing, UPI / RuPay / COD checkout, PIN-code delivery estimation, and Ivory Silk / Midnight Indigo themes.**

A full-featured, responsive Indian lifestyle, audio, workspace, and everyday-carry e-commerce web application built with **React 18**, **TypeScript**, and **Vite**. Designed around a warm Indian heritage-meets-modern color palette (**Ivory Silk**, **Peacock Indigo**, **Saffron Terracotta**, **Peacock Teal**, and **Temple Gold**) with both Light and Midnight Indigo Dark themes.

---

## Tech Stack

- **Frontend Framework:** React 18 (`react`, `react-dom`)
- **Language:** TypeScript 5.6 (strict mode enabled)
- **Build Tool & Dev Server:** Vite 6 (`@vitejs/plugin-react`)
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Google Fonts (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`)
- **Styling:** Custom CSS Design System with CSS Custom Properties (`src/styles/global.css`), Light/Dark theme tokens, Glassmorphism, Responsive CSS Grid/Flexbox, and Print-ready GST Receipt styles
- **State & Persistence:** React Context API (`StoreContext`) with `localStorage` persistence for cart, wishlist, comparison list, reviews, saved Indian addresses, orders, theme, and currency
- **Currency & Localization:** `Intl.NumberFormat` (`en-IN` lakh/crore grouping for `₹ INR`, plus live conversion to `USD`, `EUR`, `GBP`, and `AED`)

---

## Key Features

### Storefront & Visual Design
- **Dual Theme System:** Warm Ivory Silk & Peacock Indigo (Light Mode) and Midnight Indigo & Burnished Gold (Dark Mode).
- **Multi-Slide Hero Showcase:** Auto-advancing editorial hero with spotlight product card, category quick-pills, and Pan-India trust guarantees.
- **Festive Drop Flash Deals:** Live countdown timer, discount badges, and real-time stock claimed progress bars.

### Discovery, Filtering & Comparison
- **Multi-Faceted Filtering:** Filter by keyword, category (`Audio`, `Workspace`, `Watches`, `Travel & Apparel`, `Home & Chai`, `Optics`), max price slider (`₹5,000 – ₹1,00,000`), minimum star rating, finish/color tone, festive offers, and in-stock availability.
- **Sorting & Layout Toggle:** Sort by Featured, Price (Low/High), Highest Rated, Newest, and Biggest Savings; switch between Grid and List views.
- **Instant Keyboard Search (`Ctrl + K`):** Quick search modal with trending Indian queries and one-click Add to Bag.
- **Side-by-Side Comparison:** Compare up to 4 products simultaneously with a "Highlight differences" toggle.

### Product Details, Bag & Indian Checkout
- **Quick View / Product Modal:** Multi-image gallery with hover zoom, finish & edition/size selectors, quantity stepper, **Pan-India PIN Code Delivery Estimator**, Technical Specifications table, and Verified Buyer Reviews with a live **"Write a Review"** form.
- **Slide-Over Shopping Bag:** Free Pan-India Express Shipping meter (`₹2,999` threshold), Save for Later, **Handloom Silk Potli & Brass Box** gift wrap (`+₹199`), recommended add-ons, and Indian promo codes (`NAMASTE15`, `FESTIVE500`, `FREESHIP`).
- **4-Step Indian Checkout Flow:**
  1. **Address:** Indian PIN Code, City, State, `+91` mobile number.
  2. **Delivery:** Delhivery Surface Standard, BlueDart Priority Air Express, or Metro Same-Day Hand Courier.
  3. **Payment:** **UPI Instant Pay** (GPay / PhonePe / Paytm / BHIM), **RuPay / Visa Card** with live virtual card preview, or **Cash on Delivery (COD)**.
  4. **Confirmation:** Printable GST Invoice & AWB tracking receipt.
- **Account & Order Tracker:** Member portal (`Kala Member` / `Royal Patron`), saved Indian addresses, one-click Reorder, and a 4-stage visual shipment tracker (`Placed` → `Packed` → `In Transit` → `Delivered`).

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```text
├── public/
│   └── images/              # Local studio product & hero photography
├── src/
│   ├── components/          # Modular UI drawers, modals, cards & sections
│   ├── context/             # StoreContext (state, cart, checkout, persistence)
│   ├── data/                # Curated Indian product catalog, coupons & sample orders
│   ├── styles/              # Light/Dark CSS design tokens & responsive layouts
│   ├── utils/               # Multi-currency formatter (INR default)
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
└── vite.config.ts
```
