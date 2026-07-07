# 🍔 FoodHub - Food Delivery Application

A modern, production-ready food delivery web application built with Next.js 15, inspired by Zomato.

## ✨ Features

### Core Features
- **Authentication**: Email/Password, Google Login, OTP, Forgot Password
- **Home Page**: Hero with search, restaurant categories, popular & nearby restaurants, offers, reviews, download app CTA
- **Search**: Full-text search with cuisine/price/rating filters, sorting, voice search
- **Restaurant Pages**: Menu categories, food items with addons/customizations, reviews, table booking
- **Cart**: Add/remove items, quantity updates, coupon system, tip delivery partner
- **Checkout**: Address selection, multiple payment methods, order summary
- **Live Order Tracking**: Status timeline, ETA countdown, delivery partner info
- **User Dashboard**: Orders, favorites, wallet, saved addresses, coupons, settings
- **Restaurant Dashboard**: Analytics, order management, menu management, earnings, reviews
- **Admin Dashboard**: User/restaurant management, approvals, platform analytics
- **Delivery Partner App**: Order acceptance, earnings tracking, availability toggle, wallet
- **AI Chatbot**: Food recommendations and assistant

### Technical Features
- **Next.js 15** with App Router and TypeScript
- **Tailwind CSS** with dark/light mode
- **Shadcn UI** components
- **Framer Motion** animations
- **Zustand** state management
- **PostgreSQL** database schema (Supabase-ready)
- **REST API** routes
- **Glassmorphism** design
- **Responsive** (mobile, tablet, desktop)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd foodhub

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📁 Project Structure

```
foodhub/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/             # Auth pages (login, register, OTP, forgot password)
│   │   ├── api/                # REST API routes
│   │   ├── checkout/           # Checkout page
│   │   ├── dashboard/          # User, Restaurant, Admin, Delivery dashboards
│   │   ├── order-tracking/     # Live order tracking
│   │   ├── restaurant/         # Restaurant detail page
│   │   └── search/             # Search page
│   ├── components/
│   │   ├── ai/                 # AI chatbot
│   │   ├── cart/               # Cart sheet
│   │   ├── home/               # Home page sections
│   │   ├── layout/             # Header, Footer, Providers
│   │   └── ui/                 # Shadcn UI + custom components
│   ├── data/                   # Mock data
│   ├── lib/                    # Utilities, constants, Supabase clients
│   ├── store/                  # Zustand stores (cart, auth, UI)
│   ├── types/                  # TypeScript type definitions
│   └── hooks/                  # Custom hooks
├── supabase-schema.sql         # PostgreSQL database schema
├── next.config.ts              # Next.js configuration
└── package.json
```

## 🗄️ Database Schema

The `supabase-schema.sql` file contains the complete PostgreSQL schema with tables for:

- Users, Addresses, Restaurants
- Menu Categories, Food Items, Addons, Customizations
- Orders, Order Items
- Reviews, Favorites
- Coupons, Wallet, Transactions
- Delivery Partners, Table Bookings
- Notifications

To deploy: Run the SQL file in your Supabase SQL editor.

## 🌐 API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/login` | POST | User authentication |
| `/api/orders` | GET | List orders (with userId/status filters) |
| `/api/orders` | POST | Create new order |
| `/api/restaurants` | GET | List/search restaurants |
| `/api/restaurants/[id]` | GET | Get restaurant with menu |
| `/api/coupons/validate` | POST | Validate coupon code |

## 🎨 Design System

- **Colors**: Red (#E23744), White, Black (#1A1A2E)
- **Glassmorphism**: `.glass`, `.glass-card` CSS classes
- **Dark Mode**: Toggle via header or system preference
- **Animations**: Framer Motion page transitions, hover effects, scroll animations

## 📦 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Docker

```bash
docker build -t foodhub .
docker run -p 3000:3000 foodhub
```

## 🔧 Tech Stack

- **Framework**: Next.js 15 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn UI
- **Animation**: Framer Motion
- **State Management**: Zustand
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Maps**: Google Maps API
- **Images**: Cloudinary

## 📄 License

MIT
