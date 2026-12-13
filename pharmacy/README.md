# Nazeer Pharmacy — Clinical Pharmacy & GST Billing Web App

Nazeer Pharmacy is a modern, responsive, front-end only pharmacy web application built with **React (Vite)**, **React Router v6**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**. All catalogue data, disease mappings, authentication sessions, cart state, and GST invoices run locally in the browser using static JS data and `localStorage` (no backend, API calls, or database).

> **Disclaimer:** This is a demo project. All data is dummy and not medical advice.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Demo Credentials & Coupon Codes

- **Login / Sign Up:** Dummy authentication — enter **any non-empty valid email** and **any password** (default pre-filled demo credentials on `/login`: `pharmacist@nazeerpharmacy.demo` / `demo1234`).
- **Dummy Coupon Codes (in Cart):**
  - `HEALTH10` — 10% OFF (up to ₹500)
  - `WELCOME5` — 5% OFF on all orders (up to ₹300)
  - `FIRST50` — Flat ₹50 OFF on orders above ₹299

---

## Key Features

1. **Public Landing Page (`/`)**: Glassmorphic navbar, hero with live search preview & scroll parallax, animated stats counter, 12 therapy categories, 6 clinical features, 4-step workflow, testimonials carousel, FAQ accordion, newsletter signup, and multi-column footer.
2. **Dummy Auth (`/login`, `/signup`)**: Split-screen layout, form validation, password visibility toggle, remember me (`localStorage` vs `sessionStorage`), 800ms loading state, and protected `/app/*` routes.
3. **Pharmacist Dashboard (`/app`)**:
   - **Smart Search**: Matches medicine name, generic salt, brand, category, disease, and symptom with debounced autosuggestions, highlighted text, and recent searches.
   - **Multi-Facet Filters**: Category, disease/condition, price range slider, brand/manufacturer, dosage form, Rx vs OTC toggle, in-stock filter, rating, and discount.
   - **Quick Disease Chips**, Grid/List view toggle, Sort options, Skeleton loaders, and Load More pagination.
4. **Medicine Details (`/app/medicine/:id`)**: Composition, uses, dosage guidance, side effects, precautions, interactions, storage, FAQs, price-compare alternatives, and related medicines.
5. **Cart & Checkout (`/app/cart`, `/app/checkout`)**: Slide-in cart drawer + full cart page, save-for-later, split 5% & 12% GST calculation, mandatory Rx prescription verification checkbox when Rx medicines are in cart, dummy Cash / UPI QR / Card / NetBanking checkout with processing & confetti success animation.
6. **Printable A4 Receipt & Orders History (`/app/receipt/:orderId`, `/app/orders`)**: Itemized GST invoice with batch/expiry, QR & barcode, dedicated `@media print` A4 stylesheet (`Print Receipt` / `Download as PDF`), and persistent invoice history.

---

## Folder Structure

```text
src/
├── assets/
│   └── packshots.js          # Pharma SVG packshot generator & error fallbacks
├── components/
│   ├── ui/                   # Button, Card, Badge, Input, Modal, Skeleton, BrandLogo
│   ├── AppNavbar.jsx
│   ├── CartDrawer.jsx
│   ├── FilterPanel.jsx
│   ├── Footer.jsx
│   ├── LandingNavbar.jsx
│   ├── MedicineCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── Receipt.jsx
│   └── SearchBar.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── ToastContext.jsx
├── data/
│   ├── diseases.js           # 28 diseases/conditions with linked medicine IDs
│   ├── landingData.js        # Categories, features, testimonials, FAQs, coupons
│   └── medicines.js          # 90 realistic medicines with Indian INR pricing & GST
├── hooks/
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── pages/
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── DashboardPage.jsx
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── MedicineDetailsPage.jsx
│   ├── NotFoundPage.jsx
│   ├── OrdersHistoryPage.jsx
│   ├── ReceiptPage.jsx
│   └── SignupPage.jsx
├── styles/
│   └── print.css             # Dedicated A4 print stylesheet
├── utils/
│   ├── calculateBill.js
│   └── formatCurrency.js
├── App.jsx
├── index.css
└── main.jsx
```
