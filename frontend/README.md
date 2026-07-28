# NEXUS — Modern E-Commerce Frontend Redesign

A complete premium frontend redesign for your Spring Boot e-commerce backend.
Built with **React 18 + Vite + Axios**, featuring editorial luxury aesthetics
(Syne display font, DM Sans body, ink-on-cream palette with fire-orange accents).

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure backend URL (default: http://localhost:8080)
# Edit .env if your backend runs on a different port:
# VITE_BASE_URL="http://localhost:YOUR_PORT"

# 3. Make sure your Spring Boot backend is running

# 4. Start the dev server
npm run dev
```

Visit **http://localhost:5173** — you'll land on the new landing page.

---

## 📁 Project Structure

```
src/
├── App.jsx                   # Routing (/ = landing, /shop = store)
├── main.jsx                  # Entry point
├── axios.jsx                 # Axios instance configured with VITE_BASE_URL
├── styles/
│   └── global.css            # Design system (CSS vars, buttons, animations)
├── Context/
│   └── Context.jsx           # Cart state + product data (unchanged logic)
└── components/
    ├── LandingPage.jsx        # Full marketing landing page (8 sections)
    ├── Navbar.jsx             # Fixed navbar with search overlay + cart badge
    ├── Home.jsx               # Shop grid with category pills + sort
    ├── Product.jsx            # Product detail page
    ├── Cart.jsx               # Cart with quantity controls + order summary
    ├── CheckoutModal.jsx      # Slide-up checkout panel → POST /api/orders/place
    ├── Order.jsx              # Order history timeline
    ├── AddProduct.jsx         # Add product form with drag-and-drop image upload
    ├── UpdateProduct.jsx      # Edit product form (pre-filled)
    └── SearchResults.jsx      # Search results with keyword highlighting
```

---

## 🛣️ Routes

| Path                   | Component       | Description                        |
|------------------------|-----------------|-------------------------------------|
| `/`                    | LandingPage     | Marketing landing page             |
| `/shop`                | Home            | Product grid with filters          |
| `/product/:id`         | Product         | Product detail + Add to cart       |
| `/cart`                | Cart            | Cart + checkout modal              |
| `/orders`              | Order           | Order history                      |
| `/add_product`         | AddProduct      | Admin: create product              |
| `/product/update/:id`  | UpdateProduct   | Admin: edit product                |
| `/search-results`      | SearchResults   | Search results with highlighting   |

---

## 🔌 Backend API Integration (Unchanged)

| Method | Endpoint                        | Used in               |
|--------|---------------------------------|-----------------------|
| GET    | `/api/products`                 | Context, Home         |
| GET    | `/api/product/:id`              | Product, UpdateProduct|
| GET    | `/api/product/:id/image`        | All product views     |
| GET    | `/api/products/search?keyword=` | Navbar search         |
| POST   | `/api/product`                  | AddProduct            |
| PUT    | `/api/product/:id`              | UpdateProduct         |
| DELETE | `/api/product/:id`              | Product (admin)       |
| POST   | `/api/orders/place`             | CheckoutModal         |
| GET    | `/api/orders`                   | Order                 |

---

## 🎨 Design System

### Colors
```css
--ink:        #0D0D0D   /* Primary text / buttons */
--paper:      #F7F5F2   /* Warm off-white backgrounds */
--fire:       #E8401C   /* Accent / CTA */
--ash:        #787270   /* Secondary text */
--border:     #E2DDD8   /* Dividers */
--success:    #22A05A
```

### Typography
- **Display:** Syne (700–800 weight) — headings, logo, prices
- **Body:** DM Sans (300–500 weight) — paragraphs, labels, buttons

### Animations
- All entrance animations use `fadeUp` keyframe
- Hover states use `cubic-bezier(0.25, 0.46, 0.45, 0.94)` easing
- Scroll-triggered parallax on hero section
- Smooth category dropdown with `fadeUp` animation

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout changes                              |
|------------|---------------------------------------------|
| < 1024px   | Cart summary moves below items             |
| < 900px    | Hero goes single column, nav collapses     |
| < 768px    | Forms go single column, table headers hide |
| < 640px    | Padding reduces, checkout panel full-width |

---

## ✨ Features

### Landing Page (8 Sections)
1. **Ticker bar** — scrolling marquee announcements
2. **Hero** — full-screen dark hero with mouse parallax + floating cards
3. **Category grid** — 6 animated category cards
4. **Trending products** — live from `/api/products` (first 4)
5. **Promo banner** — sale highlight section
6. **Why Us** — 4 feature highlights
7. **Testimonials** — 3 customer review cards
8. **Newsletter** + **Footer** with social links

### Shop Experience
- Category pill filters (6 categories + All)
- Sort by: Newest / Price asc / Price desc / Name A–Z
- Inline text search filter
- Out-of-stock badges + greyed images
- Skeleton loading states
- Empty state with clear filters button

### Cart
- Persistent via `localStorage` (same as original)
- Per-row quantity controls (respects `stockQuantity`)
- Real-time totals
- Free shipping threshold (₹999)
- Slide-up checkout modal → confirms order via API

### Admin
- Drag-and-drop image upload with live preview
- Custom toggle switches (no Bootstrap)
- Form validation with error feedback

---

## 🏗️ Build for Production

```bash
npm run build
# Output in /dist — serve with nginx, Vercel, or any static host
```

---

## 🔧 Customisation

### Change accent color
```css
/* src/styles/global.css */
--fire:       #E8401C;   /* change to any hex */
--fire-hover: #C93316;   /* darker shade for hover */
```

### Change backend URL
```env
# .env
VITE_BASE_URL="http://your-backend-host:8080"
```

### Add new category
In `Navbar.jsx` and `LandingPage.jsx`, add to the `categories` array:
```js
{ name: "Gaming", icon: "bi-controller" }
```

---

Made with ❤️ for modern e-commerce.
