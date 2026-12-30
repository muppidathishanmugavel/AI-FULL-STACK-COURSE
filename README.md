# HAPTECH DIGITAL — Digital Products E-Commerce Marketplace (Phase 1 Frontend)

> **"Digital Products. Smarter Solutions. Better Possibilities."**  
> *"Discover, Download and Grow with HAPTECH DIGITAL."*

HAPTECH DIGITAL is a single-seller digital products e-commerce marketplace targeting customers across India, built with **INR (₹)** pricing, **Asia/Kolkata (IST)** date formatting, and an English-first UI with Tamil-ready i18n architecture.

> **Important Scope Notice (Phase 1 — Frontend Only):**  
> This application is a Phase 1 frontend demonstration backed by local mock data and `localStorage`. No real databases, authentication providers, Cashfree payment gateways, Google Drive APIs, or external AI APIs are connected yet.

---

## Technology Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite** + **Tailwind CSS v4**
- **React Router DOM**
- **Lucide React** (icons)
- **Zustand** (Cart, Wishlist, Auth & Language state with `localStorage` persistence)
- **React Hook Form** + **Zod** (form handling & schema validation)
- **Recharts** (admin analytics & overview charts)
- **date-fns** (IST date formatting)

---

## Installation & Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck and build for production
npm run build

# Preview production build
npm run preview
```

---

## Demo Login Details (Phase 1 Simulated Auth)

Authentication in Phase 1 is simulated locally in the browser. Do **not** use frontend-only checks as production security.

### Customer Demo Access (`/login`)
- **Email:** `customer@haptechdigital.in`
- **Demo Passphrase:** any 4+ characters (e.g., `demo1234`) — or click **"Fill Demo Credentials"**

### Admin Demo Access (`/admin/login`)
- **Email:** `admin@haptechdigital.in`
- **Demo Passcode:** any 4+ characters (e.g., `admin-demo`) — or click **"Fill Demo Admin Credentials"**

> Note: The admin area is intentionally **not** linked from customer navigation. Navigate directly to `/admin/login`.

---

## Folder Structure

```text
src/
  components/
    common/         # BrandLogo, Button, Badge, Card, Input, Select, Modal, DemoModeNotice
    layout/         # CustomerLayout, AdminLayout
    navigation/     # Sticky Header with Categories dropdown & mobile drawer
    products/       # ProductCard (grid & list views)
  data/             # 64 sample digital products, 12 categories, demo orders, customers, reviews, coupons
  pages/
    customer/       # Home, Shop/Category, ProductDetails, Cart, Wishlist, Checkout, Auth, Account, Info
    admin/          # Overview, Products, Add/Bulk Upload, Categories, Orders, Customers, Coupons, Analytics, Reviews, Storage, AI Assistant, Settings
  routes/           # AppRouter with all 15 customer routes and 14 admin routes
  services/         # productService, orderService, customerService, authService, paymentService, storageService, aiService
  store/            # cartStore, wishlistStore, authStore
  types/            # Strict TypeScript domain interfaces
  utils/            # INR formatting, IST date formatting, SVG cover generator, i18n dictionary
```

---

## Features Implemented (Phase 1)

### Customer Storefront
- **Homepage (`/`)**: Hero with digital product mockup, 12 Featured Categories, Trending Products, Best Sellers, New Arrivals, Special Offers, Why Choose HAPTECH DIGITAL, Sample Testimonials, Newsletter UI, and Footer.
- **Shop & Category Pages (`/shop`, `/category/:slug`)**: Search, category filter, min/max INR price filter, sorting (newest, popularity, rating, price low-high/high-low), featured/bestseller filters, grid/list view, and Load More pagination.
- **Product Details (`/product/:slug`)**: Multi-image gallery, INR pricing & discount %, file format & size specs, what's included, benefits, compatibility, related products, Add to Cart, Buy Now (Demo), and Wishlist.
- **Cart & Wishlist (`/cart`, `/wishlist`)**: Duplicate prevention, default quantity 1, quantity updates, demo coupons (`HAPTECH10`, `WELCOME50`, `BUNDLE20`), `localStorage` persistence, and move-to-cart.
- **Demo Checkout (`/checkout`)**: Zod-validated billing form, Cashfree placeholder notice (never requests card/UPI PINs), and simulated order confirmation that adds items to My Digital Library.
- **Customer Account & Digital Library (`/my-account`, `/my-library`, `/my-orders`)**: Demo profile, order history, and simulated digital downloads.

### Admin Dashboard
- **Overview (`/admin`)**: 9 KPI cards, date-range filter, and 5 Recharts visualizations.
- **Product & Bulk Management (`/admin/products`, `/admin/products/add`, `/admin/products/:id/edit`)**: Full CRUD, publish/unpublish, duplicate, and local drag-and-drop bulk upload simulation.
- **Category, Order, Customer, Coupon & Review Management**: Full interactive tables, status toggles, and filters.
- **Analytics (`/admin/analytics`)**: Gross sales, AOV, category revenue, monthly sales, and coupon usage (clearly labelled as demonstration data).
- **Google Drive Storage (`/admin/storage`)**: Strictly marked **Not Connected** in Phase 1 with local file-to-product association metadata.
- **AI Listing Assistant (`/admin/ai-assistant`)**: Deterministic Phase 1 demo copy generator for titles, descriptions, SEO metadata, and tags.

---

## Features Reserved for Phase 2 Backend Integration

- Real database persistence (PostgreSQL / Supabase / MongoDB)
- Server-side customer & admin authentication with secure HTTP-only sessions
- **Cashfree** server-side payment order creation & webhook signature verification
- **Google Drive API** server-side OAuth 2.0 & signed expiring download links
- **Gemini / Groq API** server-side endpoints for the AI Listing Assistant
- Full Tamil (`ta`) translation content & automated email receipts
