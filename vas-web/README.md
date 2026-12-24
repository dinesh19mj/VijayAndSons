# Vijay and Sons – Responsive Web Application & PWA

Premium Forest & Lime Next.js (App Router) Progressive Web Application for **Vijay and Sons**, specializing in Invisible Grills, Sports Nets, Safety Nets, and Cloth Drying Hanger Systems.

## Tech Stack
- **Next.js (App Router)** + **React 19** + **TypeScript (strict)**
- **Tailwind CSS v4** with centralized CSS variables (`src/app/globals.css`)
- **Framer Motion** (subtle animations with `prefers-reduced-motion` support)
- **React Hook Form** + **Zod** validation + **Sonner** notifications
- **Lucide React** icons
- **PWA**: `manifest.json`, custom `sw.js` service worker, offline fallback (`/offline`), and custom install banner with iOS Safari guidance

## Getting Started

1. Copy `.env.example` to `.env.local` and configure your verified business contact details:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Centralized Configuration
- Business identity, contact numbers, WhatsApp, email, address, and theme tokens: `src/config/site.ts`
- Services, applications, FAQs, gallery items, and testimonials: `src/config/services.ts`
- Enquiry API service layer (backend-ready): `src/services/enquiryService.ts` & `src/app/api/enquiries/route.ts`
