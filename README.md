# Dibakar Debnath Photography — Next.js Website

A fully functional, production-grade photography website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Pages Included

| Route | Page |
|-------|------|
| `/` | Home — hero, portfolio grid, testimonials, CTA |
| `/about` | About — bio, philosophy, press features |
| `/portfolio` | Portfolio — alternating showcase layout |
| `/weddings` | Weddings — gallery grid + article |
| `/editorial` | Editorial — masonry image grid |
| `/proposals` | Proposals & Engagements |
| `/pricing` | Investment — packages, process, FAQ |
| `/testimonials` | Client reviews |
| `/blog` | Blog + Client galleries |
| `/contact` | Fully functional enquiry form |
| `/privacy` | Privacy policy |

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)

## Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Mobile hamburger navigation with full-screen overlay
- ✅ Transparent navbar on homepage, opaque on scroll / inner pages
- ✅ Contact form with loading state, success screen, and error handling
- ✅ Cookie consent banner with localStorage persistence
- ✅ Ken Burns hero animation
- ✅ Image zoom hover effects
- ✅ Reveal animations with staggered delays
- ✅ Custom gold scrollbar
- ✅ SEO metadata on every page
- ✅ 404 Not Found page
- ✅ Privacy Policy page

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Connecting a Real Contact Form

The contact form in `/components/ContactForm.tsx` currently simulates a submission. To make it real, replace the `setTimeout` mock with one of:

- **[Resend](https://resend.com)** — simple email API
- **[EmailJS](https://emailjs.com)** — client-side email sending
- **Next.js Route Handler** — create `app/api/contact/route.ts`

Example route handler:

```ts
// app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  // Send email via Resend, Nodemailer, etc.
  return NextResponse.json({ success: true });
}
```

## Image Credits

All images from [Unsplash](https://unsplash.com). Replace with real portfolio images for production use.

## Customisation

- **Brand name**: Search & replace "Dibakar Debnath" across all files
- **Colours**: Edit `tailwind.config.ts` — gold is `#c9a84c`, primary is `#1a1a1a`
- **Fonts**: Edit `app/globals.css` Google Fonts import (currently Cormorant Garamond + Jost)
- **Contact details**: Update in `components/Footer.tsx` and `components/ContactForm.tsx`
