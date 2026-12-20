# Purushottam Vastralaya & Dresses

Premium fashion boutique catalogue website — bilingual (English/Hindi), mobile-first, WhatsApp enquiry handoff. No black design system; warm ivory/burgundy/champagne palette.

> **Status:** Phase 2 — Technical Foundation (complete)  
> **Next:** Phase 3 — Admin, catalogue data, translations, and media

## Table of Contents

- [Project Identity](#project-identity)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Database Setup](#database-setup)
- [Running the Project](#running-the-project)
- [Available Scripts](#available-scripts)
- [Design System](#design-system)
- [Internationalization](#internationalization)
- [Architecture Overview](#architecture-overview)
- [Verification](#verification)
- [Roadmap](#roadmap)

## Project Identity

- **Business Name:** Purushottam Vastralaya & Dresses
- **Official Tagline:** `WEAR YOUR OWN STYLE.`
- **Business Type:** Clothing retail store (physical boutique)
- **Business Model:** Catalogue-first website with WhatsApp enquiry handoff
- **Target Audience:** All age groups — men, women, children, families
- **Languages:** English (default) and Hindi, with visible language switcher
- **Design Direction:** Premium, elegant, modern, visually engaging — no black UI

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v3 + CSS custom properties |
| UI Primitives | Custom (Button, Input, Card, etc.) |
| Animations | Framer Motion |
| Database | PostgreSQL + Prisma ORM |
| Authentication | Better Auth (primary), Auth.js (fallback) |
| API Client | Axios (centralized) |
| Media | Cloudinary (signed uploads) |
| Email | Resend (transactional) |
| Rate Limiting | Upstash Redis |
| Hosting | Vercel |
| Testing | Vitest + Testing Library, Playwright |
| Linting | ESLint |
| Formatting | Prettier |

## Folder Structure

```
purushottam-vastralaya-dresses/
├── assets/                    # Supplied original brand reference (untouched)
├── docs/                      # Phase 1 planning documentation
├── prisma/
│   ├── schema.prisma          # Database schema (Phase 2 foundation)
│   └── migrations/
├── public/
│   ├── brand/                 # Approved logo/favicon/social assets (Phase 2+)
│   └── icons/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout
│   │   ├── [locale]/                  # Bilingual routes (/en/, /hi/)
│   │   │   ├── layout.tsx             # Locale shell (header, footer)
│   │   │   ├── page.tsx               # Homepage
│   │   │   ├── not-found.tsx          # 404
│   │   │   └── error.tsx              # Error boundary
│   │   ├── admin/                     # Admin routes (English UI)
│   │   │   ├── layout.tsx
│   │   │   └── sign-in/page.tsx
│   │   ├── api/
│   │   │   └── health/route.ts        # Health check
│   │   ├── not-found.tsx              # Root 404 (redirects to /en/)
│   │   ├── error.tsx                  # Root error boundary
│   │   ├── global-error.tsx           # Global error boundary
│   │   ├── robots.ts                  # robots.txt
│   │   └── sitemap.xml/route.ts       # Sitemap
│   ├── components/
│   │   ├── ui/                        # Button, Input, Card primitives
│   │   ├── brand/                     # BrandLogo
│   │   └── layout/                    # Header, Footer, MobileMenu, LanguageSwitcher
│   ├── lib/
│   │   ├── db.ts                      # Prisma client singleton
│   │   ├── api/                       # Axios client + route constants
│   │   ├── auth/                      # Better Auth configuration
│   │   ├── i18n/                      # Locale config + message loader
│   │   └── utils.ts                   # Shared utilities
│   ├── messages/
│   │   ├── en/common.json             # English translations
│   │   └── hi/common.json             # Hindi translations
│   ├── styles/
│   │   ├── globals.css                # Global CSS + design tokens
│   │   └── tokens.css                 # Tailwind component token overrides
│   └── types/
│       └── index.ts                   # Shared TypeScript types
├── .env.example                       # Environment variable template
├── .eslintrc.js                       # ESLint flat config
├── .prettierrc                        # Prettier config
├── next.config.ts                     # Next.js configuration
├── tailwind.config.ts                 # Tailwind configuration
├── tsconfig.json                      # TypeScript configuration
├── package.json
└── README.md
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

### Required Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | Pooled PostgreSQL connection | `postgresql://user:pass@localhost:5432/db` |
| `DIRECT_URL` | Direct connection for migrations | `postgresql://user:pass@localhost:5432/db` |
| `AUTH_SECRET` | Session/token signing secret | `openssl rand -base64 32` |
| `AUTH_URL` | Auth origin | `http://localhost:3000` |

### Optional (production)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical production origin |
| `RESEND_API_KEY` | Transactional email |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Media storage |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Rate limiting |
| `SENTRY_DSN` | Error monitoring |

> **Never commit real secrets.** `.env*` files are gitignored. Only `NEXT_PUBLIC_*` variables are browser-exposed.

## Getting Started

### Prerequisites

- Node.js >= 20 (tested with v24)
- PostgreSQL database (local or managed)
- npm or yarn

### Installation

```bash
# Clone the repository
cd purushottam-vastralaya-dresses

# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Copy environment template
cp .env.example .env.local
# Edit .env.local with your database and auth values
```

## Database Setup

### 1. Create a PostgreSQL database

```sql
CREATE DATABASE purushottam_vastralaya;
```

### 2. Push the Prisma schema

```bash
npm run prisma:db:push
```

This creates all Phase 2 foundation tables:
- `User`, `Account`, `Session` — authentication
- `UserPermission` — RBAC permissions
- `MediaAsset` — Cloudinary-backed media
- `StoreSetting` — verified store settings (D-03, D-04)
- `Redirect` — slug change management
- `AuditLog` — security audit trail
- `ContentTranslation` — i18n content tracking

### 3. (Optional) Prisma Studio

```bash
npm run prisma:studio
```

## Running the Project

### Development

```bash
# Terminal 1: Start Next.js dev server
npm run dev

# Open http://localhost:3000/en/
```

### Production Build

```bash
npm run build
npm run start
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | TypeScript type check (`tsc --noEmit`) |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:db:push` | Push schema to database |
| `npm run prisma:migrate:dev` | Create and apply migration |
| `npm run prisma:studio` | Open Prisma Studio |

## Design System

### Colors (no black)

| Token | Hex | Role |
|-------|-----|------|
| Ivory | `#F8F4EA` | Primary background |
| Paper | `#FFFDF8` | Raised surfaces (forms, drawers) |
| Beige | `#E9DFD0` | Alternate sections |
| Burgundy | `#702D40` | Primary actions, brand |
| Champagne | `#D6B878` | Decorative accents |
| Brown | `#765B49` | Secondary text |
| Cocoa | `#4A3035` | Primary text |

### Typography

| Usage | Family | Weights |
|-------|--------|---------|
| English display | Playfair Display | 500, 600 |
| English body/UI | DM Sans | 400, 500, 600 |
| Hindi display | Noto Serif Devanagari | 500, 600 |
| Hindi body/UI | Noto Sans Devanagari | 400, 500, 600 |

Fonts are self-hosted via `next/font`. No black text; Deep Cocoa (`#4A3035`) is the darkest text color.

### Breakpoints

| Breakpoint | Viewport | Columns |
|------------|----------|---------|
| Small | 0–599px | 4 |
| Medium | 600–767px | 6 |
| Tablet | 768–1023px | 8 |
| Desktop | 1024–1439px | 12 |
| Wide | 1440px+ | 12 |

## Internationalization

- Locales: `en` (default), `hi`
- URL pattern: `/[locale]/` (e.g. `/en/`, `/hi/`)
- Structural route segments are identical across locales
- Translation files: `src/messages/[locale]/common.json`
- Language switcher visible in header and footer
- Selected language preserved during navigation

## Architecture Overview

Phase 2 follows the Phase 1 Technical Architecture:

- **Next.js App Router** with Server Components by default
- **Route Handlers** under `/api/v1/` for public APIs
- **Server Actions** for authenticated admin mutations
- **Prisma ORM** with PostgreSQL
- **Better Auth** for database-backed sessions
- **Axios** client for frontend API communication
- **Cloudinary** for signed media uploads
- **Mobile-first** responsive design
- **No cart, checkout, payment, or orders** (Phase 1 guardrail)

## Verification

After installation and configuration:

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npm run prisma:generate

# 3. Push schema to database
npm run prisma:db:push

# 4. Type check
npm run type-check

# 5. Lint
npm run lint

# 6. Start dev server
npm run dev

# 7. Verify health endpoint
curl http://localhost:3000/api/health
```

Expected health response:
```json
{
  "status": "ok",
  "timestamp": "2026-12-19T...",
  "database": "connected"
}
```

## Roadmap

| Phase | Objective | Status |
|-------|-----------|--------|
| Phase 1 | Brand, UX, bilingual, architecture, data planning | Complete (docs only) |
| Phase 2 | Foundation & design system implementation | Complete |
| Phase 3 | Admin, catalogue data, translations, media | Pending |
| Phase 4 | Public catalogue & discovery | Pending |
| Phase 5 | Homepage, brand storytelling, WhatsApp conversion | Pending |
| Phase 6 | Motion enhancement, hardening, launch | Pending |

> **Guardrails:** No black UI. No cart/checkout/payment in Phase 1 release. No invented prices, stock, or contact details. Owner full access; staff granular permissions.