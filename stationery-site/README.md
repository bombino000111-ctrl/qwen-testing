# Stationery Business Website

A premium wholesale & retail stationery platform built with **Next.js 14**, **Tailwind CSS**, and modern React patterns.

## 🎨 Design Features

- **"Organized Elegance"** aesthetic with warm cream paper-textured background
- Signature **"Ink Drop Reveal"** animation on page load
- Custom color palette: Deep Charcoal, Warm Cream, Burnt Orange, Forest Green, Soft Gold
- Typography: Inter Tight (display), Inter (body), Courier Prime (mono)
- Fully responsive (mobile-first breakpoints: 640px, 768px, 1024px, 1280px)
- WCAG AA accessible with keyboard navigation and screen reader support
- Reduced motion support for `prefers-reduced-motion`

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter Tight, Inter, Courier Prime)

## 📁 Project Structure

```
stationery-site/
├── src/
│   ├── app/
│   │   ├── layout.jsx          # Root layout with fonts
│   │   ├── page.jsx            # Homepage
│   │   ├── products/
│   │   │   └── page.jsx        # Product listing with filters
│   │   └── wholesale/
│   │       └── page.jsx        # B2B wholesale page
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Footer.jsx          # Site footer
│   │   └── ProductCard.jsx     # Reusable product card
│   ├── lib/
│   │   ├── data.js             # Sample product/category data
│   │   └── store.js            # Zustand cart store
│   └── styles/
│       └── globals.css         # Tailwind + custom styles
├── public/
│   └── images/
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd stationery-site
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📄 Pages Included

1. **Homepage** (`/`)
   - Hero section with Ink Drop animation
   - Curated collections grid
   - Retail vs Wholesale split section
   - Featured products carousel
   - Testimonials
   - CTA section

2. **Products Listing** (`/products`)
   - Category filter sidebar (desktop)
   - Mobile filter panel (slide-up)
   - Sort by price/name
   - Product grid with responsive columns
   - Empty states

3. **Wholesale/B2B** (`/wholesale`)
   - Hero with Forest Green theme
   - "Why Choose Us" feature cards
   - Three pricing tiers (Standard/Premium/Enterprise)
   - Bulk product finder table with search
   - FAQ accordion
   - CTA section

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Charcoal | `#1A1A1A` | Primary text, headers |
| Warm Cream | `#F9F7F4` | Background |
| Rich Slate | `#3D4856` | Secondary text |
| Burnt Orange | `#C65D3A` | Retail CTAs |
| Forest Green | `#2D5F46` | Wholesale CTAs |
| Soft Gold | `#D4A574` | Premium accents, pricing |

## ✨ Key Components

- **ProductCard**: Hover effects, stock badges, ratings
- **Header**: Sticky nav, mobile menu, cart counter
- **Footer**: Newsletter signup, social links, columns
- **Buttons**: Primary (Forest Green), Secondary (Burnt Orange), Outline, Ghost

## 🔌 Free Backend Options

For a production deployment, consider these **free backend options**:

### 1. **Supabase** (Recommended)
- PostgreSQL database (500MB free)
- Authentication included
- Real-time subscriptions
- REST API auto-generated
- [supabase.com](https://supabase.com)

### 2. **Firebase**
- Firestore NoSQL database
- Authentication
- Cloud Functions
- Hosting included
- [firebase.google.com](https://firebase.google.com)

### 3. **PlanetScale**
- MySQL-compatible serverless
- 5GB free storage
- Branching workflow
- [planetscale.com](https://planetscale.com)

### 4. **Neon**
- Serverless PostgreSQL
- 500MB free storage
- Auto-scaling
- [neon.tech](https://neon.tech)

### 5. **Strapi Cloud** (Free Tier)
- Headless CMS
- Self-hosted option available
- REST + GraphQL APIs
- [strapi.io](https://strapi.io)

### Integration Example (Supabase):

```bash
npm install @supabase/supabase-js
```

```js
// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default supabase
```

## 🚢 Deployment

### Frontend (Free)
- **Vercel** - Native Next.js support, automatic deployments
- **Netlify** - Great alternative with form handling
- **Railway** - Full-stack hosting

### Recommended Setup
1. Deploy frontend on **Vercel** (free)
2. Use **Supabase** for database/auth (free tier)
3. Store images on **Cloudinary** (free 25GB) or Supabase Storage

## 📝 License

MIT License - feel free to use this template for your projects!

---

Built with ❤️ for stationery lovers everywhere.
