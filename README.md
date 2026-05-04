# Raipur Estates — Premium Real Estate Website

A production-ready, luxury real estate website for Raipur Estates built with Next.js 14, Tailwind CSS, Framer Motion, and Three.js.

## Features

- **3D Hero Section** — Three.js floating city animation with gold-themed buildings
- **Fully Responsive** — Mobile-first design optimized for all devices
- **Dark + Gold luxury theme** — Premium aesthetic like high-end Dubai real estate sites
- **Admin Dashboard** — Add/edit/delete properties and manage leads
- **WhatsApp Integration** — Click-to-chat on every page
- **SEO Optimized** — Meta tags, structured data, sitemap, robots.txt
- **Lead Capture** — Contact forms saved to MongoDB
- **Blog Section** — SEO-focused blog with property guides
- **Google Analytics + Facebook Pixel** — Analytics ready
- **Framer Motion animations** — Smooth page transitions and scroll animations

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

**Required variables:**
- `MONGODB_URI` — Your MongoDB Atlas connection string
- `JWT_SECRET` — A random 32+ character secret string
- `ADMIN_USERNAME` — Admin login username (e.g., `admin`)
- `ADMIN_PASSWORD` — Admin login password (choose a secure one)

**Optional but recommended:**
- `CLOUDINARY_*` — For image uploads
- `NEXT_PUBLIC_GA_ID` — Google Analytics ID
- `NEXT_PUBLIC_FB_PIXEL_ID` — Facebook Pixel ID

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## MongoDB Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (free tier M0 works)
3. Create a database user with read/write access
4. Add your IP to the allowed list (or allow all: `0.0.0.0/0`)
5. Get the connection string and add to `MONGODB_URI` in `.env.local`

## Cloudinary Setup (for Image Uploads)

1. Create free account at [cloudinary.com](https://cloudinary.com)
2. Go to Dashboard → API Keys
3. Copy Cloud Name, API Key, and API Secret to `.env.local`

## Admin Panel

Access the admin panel at `/admin/login`

Default credentials (set in `.env.local`):
- Username: `admin` (set `ADMIN_USERNAME`)
- Password: `raipur@2024` (set `ADMIN_PASSWORD`)

**Features:**
- View/add/edit/delete property listings
- Manage leads and inquiries
- Track property views

## Deployment on Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and import repository
3. Add all environment variables in Vercel project settings
4. Deploy!

```bash
# Or deploy via CLI
npx vercel --prod
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero + Featured listings + Stats + Testimonials |
| Properties | `/properties` | Filter & browse all listings |
| Property Detail | `/properties/[slug]` | Full property page with inquiry form |
| About | `/about` | Brand story, team, values |
| Blog | `/blog` | SEO blog articles |
| Blog Post | `/blog/[slug]` | Individual blog post |
| Contact | `/contact` | Contact form + Google Maps |
| Admin Login | `/admin/login` | Admin authentication |
| Admin Dashboard | `/admin` | Manage properties and leads |
| Add Property | `/admin/properties/new` | Add new listing |

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Custom CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** Jose (JWT)
- **Forms:** React Hook Form + Zod
- **Images:** Next.js Image Optimization + Cloudinary
- **UI Icons:** React Icons
- **Notifications:** React Toastify

## Contact Information (Configured)

- **Phone/WhatsApp:** +91 9993053058
- **Email:** raipurestates2026@gmail.com
- **Location:** Raipur, Chhattisgarh, India

## SEO Keywords Targeted

- Real estate in Raipur
- Property in Raipur
- Plots in Raipur
- Flats in Raipur
- Villas in Raipur
- Commercial property Raipur
- Raipur Estates consultancy
- Buy property Raipur Chhattisgarh

## Environment Variables Reference

```env
# Database
MONGODB_URI=mongodb+srv://...

# Auth
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password
JWT_SECRET=your_32_char_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Email
EMAIL_USER=raipurestates2026@gmail.com
EMAIL_PASS=your_app_password

# Public
NEXT_PUBLIC_PHONE=919993053058
NEXT_PUBLIC_WHATSAPP=919993053058
NEXT_PUBLIC_EMAIL=raipurestates2026@gmail.com
NEXT_PUBLIC_SITE_URL=https://raipurestates.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_FB_PIXEL_ID=XXXXXXXXX
```

## License

All rights reserved — Raipur Estates © 2024
