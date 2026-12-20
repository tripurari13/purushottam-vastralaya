# PURUSHOTTAM VASTRALAYA & DRESSES — Technical Architecture

**Status:** Phase 1 planning specification  
**Architecture style:** Mobile-first modular monolith on Next.js + PostgreSQL  
**Initial scope:** Bilingual catalogue, admin content management, WhatsApp enquiry handoff  
**Out of scope:** Cart, checkout, payment gateway, customer accounts, orders, delivery tracking.

This document guides Phase 2+ implementation. No application code exists in Phase 1.

Related: [Database Design](./DATABASE_DESIGN.md), [I18N Strategy](./I18N_STRATEGY.md), [UX Strategy](./UX_STRATEGY.md), [Animation Strategy](./ANIMATION_STRATEGY.md), [Development Roadmap](./DEVELOPMENT_ROADMAP.md).

---

## 1. Architectural drivers

- SEO-friendly public catalogue with fast mobile pages on mid-range Android devices.
- Reliable English/Hindi routing and content editing without duplicated page code.
- Secure separation between owner and staff capabilities.
- Images and product video handled through managed media delivery.
- WhatsApp-first conversion without pretending the site tracks conversations.
- Simple enough for a small business to operate and maintain.
- Clean extension path to future variants, cart, orders, and customer accounts without building them now.

Avoid microservices, a separate API server, event streaming, or a headless CMS overlay unless a concrete requirement emerges. The catalogue itself is the content system.

---

## 2. Stack decision

| Layer | Recommendation | Rationale / conditions |
|---|---|---|
| Web framework | Next.js App Router + TypeScript strict mode | SSR/streaming, SEO metadata, server components, route handlers, image pipeline, Vercel deployment |
| Styling | Tailwind CSS + CSS custom properties/theme tokens | Enforce the documented palette, typography, spacing, and no-black rule |
| UI model | React Server Components by default; Client Components only for interaction | Keeps catalogue/search pages light; client boundaries explicit |
| Mutations | Server Actions for authenticated admin forms; Route Handlers for client/public APIs, uploads, callbacks | One framework, typed end-to-end; enforce auth in service layer |
| Validation | Zod schemas shared where appropriate | Validate forms, actions, route handlers, environment, upload metadata |
| Database | PostgreSQL (managed) + Prisma ORM | Relational catalogue, translations, permissions, transactions; mature migrations |
| Authentication | **Better Auth as primary recommendation**, provided a Phase 2 spike confirms current credentials, database sessions, TOTP, and recovery-code support. Auth.js is the fallback. | Native database sessions and revocation are important for an admin panel; credentials providers in Auth.js have historically required JWT strategies. Do not assume library behaviour without the spike |
| Password hashing | Current library/recommended memory-hard hashing (Argon2id where supported by chosen auth stack) | Never custom hashing; verify exact adapter support |
| Media | Cloudinary | Signed direct uploads, transformations, responsive delivery, image/video support |
| Transactional email | Resend or comparable provider | Staff invitations, recovery, security notices |
| Rate limiting / abuse | Upstash Redis or Vercel-compatible managed store | Login, password reset, lead submissions, signed upload requests |
| Hosting | Vercel | Native Next.js support, preview deployments, CDN |
| Tests | Vitest + Testing Library, Playwright | Unit/service, component, end-to-end bilingual/accessibility flows |
| Quality | ESLint, Prettier, strict TypeScript, CI checks | Consistent code, accessibility/static checks in CI |
| UI motion | CSS + Framer Motion | Interaction and page continuity |
| Scroll motion | GSAP + ScrollTrigger only if approved editorial sequence warrants it | Dynamic import, isolated, progressive enhancement |
| 3D | Three.js + React Three Fiber only for the optional silk hero enhancement | Lazy, desktop-capable devices only; never core content |

### Auth recommendation note

The original brief allows "Auth.js or an appropriate secure alternative". The architecture deliberately recommends validating Better Auth in Phase 2 before committing schema/auth UI because admin sessions must be revocable. If the spike identifies incompatibility with Next.js/Prisma versions, use Auth.js with JWT sessions plus a server-side session version/user status check on privileged requests. The fallback still requires logout-all, suspension, session expiry, and CSRF protection. Record the spike result and exact versions in the repository's implementation decision log during Phase 2.

Pin and review versions at implementation time; do not rely on this document for a current release number.

---

## 3. System context

```text
                         +------------------------------+
                         |        Customer / Staff      |
                         |  browser (mobile first)      |
                         +--------------+---------------+
                                        |
                                        v
+--------------------------------------------------------------------------------+
|                        Vercel / Next.js application                            |
|                                                                                |
|  app/[locale]                  app/admin                    app/api/v1         |
|  Server Components             Protected UI                  Route Handlers     |
|  Public catalogue              Admin forms                   Public/client APIs |
|       |                            |                              |              |
|       +------------+---------------+------------------------------+              |
|                    v                                                             |
|         features/* application services                                          |
|         (catalogue, collections, enquiries, content, staff)                     |
|             | authorization, validation, transactions, audit                    |
|             v                                                                    |
|         Prisma data access + PostgreSQL (managed)                               |
+---------+---------------------+----------------------+--------------------------+
          |                     |                      |
          v                     v                      v
   Managed Cloudinary     Transactional Email   Optional Redis rate-limit
   (signed uploads/CDN)   (staff invites/reset) and monitoring/analytics

External handoff: customer browser -> WhatsApp (wa.me deep link)
No WhatsApp message delivery confirmation is returned to the website.
```

Single deployment and single primary database. Route groups separate public and admin for layout/caching, not as separate applications.

---

## 4. Folder structure (proposed)

```text
purushottam-vastralaya-dresses/
  assets/                              # Supplied original brand reference (keep untouched)
  docs/                                # Phase 1 documentation baseline
  prisma/
    schema.prisma
    migrations/
    seed.ts                            # Permissions/system options only; no fake products
  public/
    brand/                             # Approved logo/favicon/social assets
    icons/
  src/
    app/
      [locale]/
        layout.tsx
        page.tsx
        shop/page.tsx
        search/page.tsx
        c/[categorySlug]/page.tsx
        collections/[collectionSlug]/page.tsx
        new-arrivals/page.tsx
        trending/page.tsx
        product/[productSlug]/page.tsx
        lookbook/page.tsx
        lookbook/[storySlug]/page.tsx
        about/page.tsx
        contact/page.tsx
        store-location/page.tsx
        wishlist/page.tsx
        recently-viewed/page.tsx
        privacy/page.tsx
        terms/page.tsx
        not-found.tsx
        error.tsx
      admin/
        layout.tsx
        sign-in/page.tsx
        forgot-password/page.tsx
        reset-password/page.tsx
        accept-invitation/page.tsx
        page.tsx
        products/...
        categories/...
        collections/...
        homepage/...
        banners/...
        media/...
        enquiries/...
        analytics/...
        staff/...
        settings/...
        audit-log/...
      api/
        auth/[...all]/route.ts
        v1/
          enquiries/route.ts
          media/sign/route.ts
          revalidate/route.ts         # If an external trigger is needed later
          webhooks/cloudinary/route.ts # Only if cleanup/signing workflow requires it
      sitemap.xml/route.ts
      sitemap-en.xml/route.ts
      sitemap-hi.xml/route.ts
      robots.ts
      layout.tsx
      not-found.tsx
      global-error.tsx
    components/
      ui/                              # Button, Input, Dialog, Drawer, Tabs, Toast, etc.
      brand/                           # Logo, Monogram, TaglineLockup
      layout/                          # Header, Nav, MobileMenu, Footer, Announcement
      catalogue/                       # ProductCard, Grid, Filters, Gallery, Variants
      home/                            # Section composers only
      SEO/                             # Structured data, metadata helpers
      admin/                           # DataTable, TranslationFields, MediaPicker, etc.
    features/
      catalogue/
        product.service.ts
        product.repository.ts
        product.schemas.ts
        product.queries.ts
      categories/
      collections/
      homepage/
      enquiries/
      content/
      staff/
      auth/
      audit/
    lib/
      db/                              # Prisma singleton, transactions
      auth/                            # Auth server helpers, permission guards
      i18n/                            # Locale config, routing, message loader
      media/                           # Cloudinary signing, deletion, transformations
      email/
      seo/                             # Metadata, hreflang, JSON-LD builders
      security/                        # Headers, rate limit, redirect validation
      validation/
      utils/                           # money, dates, cn, safe formatting
    messages/
      en/
        common.json, nav.json, shop.json, product.json, contact.json, admin.json, errors.json
      hi/
        ...
    styles/
      globals.css
      tokens.css
    types/
  tests/
    unit/
    integration/
    e2e/
  .env.example                         # Names only, no real secrets
  next.config.ts
  tailwind.config.ts                   # Or Tailwind CSS v4 CSS-first equivalent
  tsconfig.json
  package.json
```

Exact config filenames follow the major versions selected in Phase 2. Keep feature logic out of route files and presentational logic out of repositories.

---

## 5. Module boundaries and data flow

### Layer responsibilities

| Layer | Responsibility | Must not |
|---|---|---|
| `app/**` routes/layouts | Parse route/query params, call services/queries, compose UI, define metadata | Contain raw SQL, authorization rules hidden in JSX, or business calculations duplicated across pages |
| `components/**` | Accessible presentation and interaction | Fetch directly from Prisma or assume admin permissions |
| `features/*` services | Authorization, validation, invariants, transactions, audit logging, cache invalidation | Depend on React components or request-only APIs that block reuse in CLI/tests |
| Repositories | Prisma queries, joins, pagination, filters | Decide who is allowed to perform an action |
| `lib/**` | Cross-cutting infrastructure | Hold feature-specific page composition |
| `prisma/**` | Schema/migrations/seeding system data | Seed invented products, prices, testimonials, store address |

### Core invariants enforced server-side

- Only `PUBLISHED` products/categories/collections are publicly readable.
- Admin actions require active user session and specific permission.
- Owner-only permissions cannot be self-granted by staff.
- Slug uniqueness within entity type; redirect record maintained on change.
- Product/variant references validated; one primary image per product (or deterministic fallback where no image yet).
- Translation completeness rules applied consistently at read and publish time.
- Enquiry `INTENT` cannot be mutated into a `LEAD`/sent state without actual submitted data and action trail.
- All writes affecting published content trigger appropriate cache invalidation after transaction commit.

### Rendering and caching

- Public catalogue pages use Server Components and server-side data access; never fetch one's own API over HTTP during render.
- Indexable catalogue/home/editorial pages can be statically generated/revalidated on a schedule and invalidated on publish/unpublish using tags keyed by entity/locale/listing.
- Inventory/stock can change frequently; use a short cache window or dynamic rendering for variant availability so customers do not see stale stock for hours. Choose per data volatility and document in Phase 2.
- Admin pages and personal/local-only pages (`wishlist`, `recently-viewed`) render dynamically/no-store as appropriate. These pages contain no sensitive customer data unless optional leads exist later.
- Search queries are dynamic and never placed in a full-page CDN cache.
- Avoid `useEffect` fetching for initial catalogue content; client fetching is reserved for interactive refinement, uploads, and actions.
- Server-render enough product content for SEO and no-JS readability. Progressive enhancement should remain usable for browsing and WhatsApp links where technically possible.

---

## 6. API and action conventions

### 6.1 Public/client route handlers

Base prefix: `/api/v1/`. Internal admin forms normally use Server Actions, not public REST endpoints.

Initial candidate endpoints:

| Method/path | Purpose | Auth/controls |
|---|---|---|
| `POST /api/v1/enquiries` | Record an optional lead submission or handoff intent | Zod validation, rate limit, consent validation if lead, honeypot/CAPTCHA escalation if abused |
| `POST /api/v1/media/sign` | Produce short-lived signed Cloudinary upload parameters | Admin session + upload permission; folder/resource constraints |
| `GET /health` (or `/api/health`) | Deployment health/liveness | No secrets; minimal response |
| Auth handler catch-all | Chosen auth library endpoints | Library-managed CSRF/cookies/rate controls plus custom email flow |

Do not expose unrestricted product search endpoints in Phase 1 unless client-side filtering needs them; if added later, follow the same envelope, pagination, and rate limiting.

### 6.2 Conventions

- JSON UTF-8; camelCase transport fields; database snake_case optional via Prisma mapping is a later implementation choice, but be consistent.
- Dates ISO 8601 UTC. Display formatting is localized at presentation.
- IDs opaque UUIDs; public routes use slugs, not database IDs.
- List endpoints use cursor pagination (`cursor`, `limit`, `nextCursor`) with bounded limits; small admin filters may use page numbers if consistently implemented.
- Errors use a stable problem envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Localized user-safe message key",
    "fieldErrors": { "phone": "Enter a valid phone number" },
    "requestId": "opaque-request-id"
  }
}
```

  In practice, API codes are language-neutral and client maps to localized messages or server supplies localized text from an allowlisted catalogue. Never return raw exception text, SQL, or secrets.
- HTTP status usage: 200/201 success, 204 no content, 400 malformed, 401 unauthenticated, 403 unauthorized, 404 absent/not publicly visible, 409 conflict/stale version, 422 domain validation, 429 rate limited, 500 unexpected.
- State-changing requests validate origin/CSRF, content type, and schema. Do not accept mass-assigned roles/status fields the caller isn't authorized to set.
- Idempotency: optional form leads can accept an idempotency key scoped to locale/session/time; double-click/retry must not create duplicate records where avoidable.
- Never log passwords, auth tokens, full message bodies if optional lead data, or Cloudinary secrets.

### 6.3 Server actions

- Each action authenticates, authorizes, validates with Zod, invokes a service, revalidates tags/paths, and returns a typed result.
- Actions are not public trust boundaries just because they are not HTTP endpoints; treat every input as hostile.
- Return field-level errors and stable error codes; preserve values client-side on failure.
- Admin list filters/search use URL params where shareable/bookmarkable; sensitive data is never placed in URLs.

---

## 7. Authentication, authorization, sessions

### 7.1 Accounts and roles

Phase 1 users are admin users only (`OWNER`, `STAFF` via system/custom roles). Future customer accounts should use a distinct customer profile/table or explicit `User.kind = CUSTOMER`; never allow customer signup to inherit staff roles.

| Capability | Owner | Staff |
|---|---|---|
| View dashboard | Yes | Only permitted summary modules |
| Products: view/create/edit | Yes | Per permission |
| Products: publish/unpublish/archive | Yes | Per permission; default denied |
| Categories/collections | Yes | Per permission |
| Homepage/banners/content | Yes | Per permission |
| Media upload/delete | Yes | Upload per permission; delete any media default owner |
| Inventory update | Yes | Per permission |
| Enquiries view/assign/status | Yes | Assigned/permitted scope |
| Analytics | Yes | Optional permission |
| Staff invite/edit roles/suspend | Yes | No |
| Store/SEO settings | Yes | No by default |
| Audit log | Yes | No by default |

Permission keys should be explicit strings such as `product:view`, `product:create`, `product:update`, `product:publish`, `product:archive`, `inventory:update`, `media:upload`, `enquiry:view`, `enquiry:manage`, `staff:manage`, `settings:manage`, `audit:view`. Permission checks occur in services and query scopes.

### 7.2 Security requirements

- Owner role is seeded via a controlled bootstrap/CLI mechanism, not a public default account/password. System cannot be left without at least one active owner; owner cannot demote last owner.
- Staff invitations are single-use, expiring, bound to email/user, and audited. Reset tokens are hashed at rest, expire quickly, invalidate after use, and never leak through logs/referrers.
- Database-backed sessions preferred; cookies `HttpOnly`, `Secure` in production, `SameSite=Lax` or stricter as auth flow requires. Session idle and absolute expiry configurable (e.g., 8 hours idle for admin, shorter for privileged operations; max lifetime).
- Owner MFA (TOTP + hashed recovery codes) required before production; staff MFA strongly recommended and supportable. No SMS-only MFA.
- Rate-limit sign-in/reset/invite acceptance/lead endpoints by IP + account identifier with progressive backoff. Provide clear lockout/password-manager friendly UX without blocking paste.
- Suspension/role changes revoke or invalidate active sessions immediately or on next privileged request.
- Re-authentication for high-risk changes (changing owner email/MFA, deleting data, managing staff) is desirable after auth library capabilities are confirmed.
- No self-registration for admin. Public customer registration does not exist.
- Audit login successes/failures (privacy-safe), invitations, role changes, content publish/archive, stock adjustments, media deletes, settings changes, enquiry updates.

---

## 8. Media and upload architecture

### Flow

1. Authorized admin requests signed upload payload from `/api/v1/media/sign` with intended context/resource type.
2. Server checks session + `media:upload`, validates requested type/size/folder mapping, generates short-lived signature with constrained public ID/folder and transformation/eager rules.
3. Browser uploads directly to Cloudinary with progress; the app server never proxies large files.
4. Client sends resulting public ID, version, dimensions, format, secure URL metadata to an authenticated completion action; server validates asset exists and belongs to the signed context, then stores `MediaAsset` and product/banner association.
5. Alt text is added per locale before publishing; missing required alt flags incomplete content.

### Controls

- Allowlists: JPEG/PNG/WebP/AVIF as supported; SVG uploads are prohibited for general media (same-origin script risk) unless a separately sanitized brand workflow exists. PDFs are not product imagery.
- Proposed limits (validate before implementation): images up to 10 MB and generous pixel dimensions; product video up to 100 MB or shorter Cloudinary limits, formats MP4/WebM/MOV as supported, with owner education to upload short phone videos. Limits are config and displayed in UI.
- Validate MIME plus actual asset metadata; reject mismatched types, oversized dimensions, or unexpected resource types.
- Use randomized public IDs; never use raw filenames or customer names as public IDs. Preserve originals in a controlled Cloudinary folder; serve transformed responsive variants, not original camera files.
- `next/image` with either a custom Cloudinary loader or direct secure delivery with explicit width/height and responsive `sizes`; no unoptimized full-size originals.
- Store public IDs and metadata; derive delivery URLs. Deleting media requires permission and checks references before remote destroy; schedule orphan cleanup only after grace period and audit.
- Alt text/captions live in database translation tables, not only in Cloudinary metadata, so admin can edit and locale-switch them.
- Use a separate Cloudinary unsigned preset only if the security model explicitly allows it; default is signed uploads. Never ship API secret in client code.
- Brand logos live in the repository/public static assets, not the product media library.

---

## 9. Validation and error handling

- Zod schemas for each domain command/query; shared client hints are convenience only, server validation is authoritative.
- Trim text; reject empty/whitespace-only required fields; enforce sane field lengths and valid slugs (lowercase Latin letters, digits, hyphens for stable URLs).
- Validate referenced IDs exist and relationships are allowed; enforce variant uniqueness and price/compare-at invariants in database + service.
- Prices edited as formatted decimal strings are converted carefully to integer minor units; never use floating-point arithmetic for money. Define currency minor-unit exponent explicitly.
- Rich text is avoided for product descriptions where plain text with controlled line breaks suffices. If markdown/HTML is ever added, sanitize server-side with strict allowlist and no raw `dangerouslySetInnerHTML` of admin input.
- Redirect targets after auth are validated internal relative paths only; prevent open redirects.
- User-facing errors follow UX guidance: what happened, how to fix it, no stack traces. Server logs include correlation/request ID.
- Error boundaries at route-group level; global error fallback is branded light/ivory, not browser default black screen.
- Background job failures (email send, media cleanup) are logged/retried safely; avoid making successful database transactions appear failed after email side effects. For invitations, send/resend workflow makes delivery failure recoverable.

---

## 10. Security baseline

| Risk | Control |
|---|---|
| Broken access control | Server-side permission checks on every read scope/command; tests for staff attempting owner/staff/settings actions |
| XSS | React escaping, no unsafe HTML, sanitize any rich text, strict CSP, validated URL schemes |
| CSRF | Auth library protections + origin checks on state changes; SameSite cookies |
| SQL injection | Prisma parameterization; raw SQL only with reviewed parameter binding for search/triggers |
| Credential attacks | Strong KDF, rate limiting, generic sign-in errors, MFA, session revocation, no public signup |
| File upload abuse | Signed uploads, permission/SHA context checks, type/size validation, no SVG/HTML media, asset ownership checks |
| Secrets exposure | Server-only env variables, `.env*` ignored, no secrets in `NEXT_PUBLIC_*`, secret scanning |
| Open redirect | Relative allowlisted post-auth paths |
| PII leakage | Data minimisation in enquiries/analytics, redact audit diffs, retention/deletion policy |
| Abuse/spam leads | Rate limiting, honeypot, provider CAPTCHA escalation only when needed |
| Dependencies/supply chain | Minimal dependencies, lockfile, automated audit/review before upgrades |
| Backups loss | Managed Postgres automated backups/PITR, periodic restore rehearsal |
| Traffic/availability | Vercel/CDN, bounded queries/indexes, rate limits, graceful errors |

Recommended security headers in Phase 2: HSTS, `X-Content-Type-Options: nosniff`, strict `Referrer-Policy`, `Permissions-Policy` limited to required features, frame-ancestors denial except needed embeds, and a tested Content-Security-Policy allowing Next.js, Cloudinary, and approved analytics only. Avoid `unsafe-eval` in production; nonce/hash strategy for scripts must be verified with Next.js version. Security headers are tested in preview and production.

---

## 11. Environment variables

Names are proposed; values/credentials must never be committed. Only browser-exposed values use `NEXT_PUBLIC_`.

| Variable | Exposure | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical origin `https://...` after domain confirmed |
| `DATABASE_URL` | Server | Pooled/runtime Postgres connection |
| `DIRECT_URL` | Server | Direct migration connection if provider requires it |
| `AUTH_SECRET` / auth library equivalents | Server | Session/token signing/encryption |
| `AUTH_URL` | Server/public config as library requires | Auth origin in deployment |
| `EMAIL_FROM` | Server | Verified sender address |
| `RESEND_API_KEY` | Server | Transactional email |
| `CLOUDINARY_CLOUD_NAME` | Public as needed by client upload | Public cloud identifier |
| `CLOUDINARY_API_KEY` | Server (unless library signing spec requires public key separately) | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Server only | Signing |
| `CLOUDINARY_UPLOAD_FOLDER` | Server | Restrict product/banner folders |
| `UPSTASH_REDIS_REST_URL` / `TOKEN` | Server | Rate limiting if enabled |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` or DB setting | Use DB setting preferred for verified number | Keep number editable and auditable; E.164 validation |
| `SENTRY_DSN` (optional) | Server/appropriate SDK config | Error monitoring; scrub PII |
| `NEXT_PUBLIC_ANALYTICS_*` (optional provider-specific) | Public | Privacy-conscious aggregate analytics only after consent policy confirmed |
| `BOOTSTRAP_OWNER_EMAIL` (one-time setup) | Server | Controlled initial owner creation; not a permanent default password |

Validate env with a typed schema at startup/build. Fail clearly when required variables are missing. Provide `.env.example` with placeholders only. Do not put store address, legal text, WhatsApp number, or editable content in env unless it is infrastructure config.

---

## 12. SEO implementation summary

- Locale-aware metadata generated from database translations with English fallback rules.
- Self-referencing canonical per locale; trailing slash consistency.
- `hreflang` for English, Hindi, `x-default`; include only valid indexable alternates per I18N policy.
- Per-locale sitemaps generated from published, translated, indexable URLs.
- Structured data: `Organization`/`ClothingStore` only with verified name/URL/contact/address fields; `Product` only with true fields; `Offer` only when price/currency/availability data is verified and eligible; `BreadcrumbList`; `ImageObject`/`VideoObject` for real media. Never fabricate ratings or stock.
- Open Graph/Twitter metadata localized, with real product image and brand fallback.
- 301/308 redirect map on slug changes (permanent 301/308 chosen consistently; use 308 where method preservation matters, 301 for moved content).
- Legal pages and contact/store pages should be indexable only with approved final copy and verified business facts.

Details live in [I18N_STRATEGY.md](./I18N_STRATEGY.md) and [WEBSITE_SITEMAP.md](./WEBSITE_SITEMAP.md).

---

## 13. Performance strategy

### Budgets and techniques

- Core Web Vitals targets at 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS < 0.1 on representative mobile hardware/network.
- Establish and enforce initial route JS and image budgets in Phase 2 before feature expansion. Keep catalogue pages mostly Server Components.
- Hero poster and first product image get priority/fetchpriority where appropriate; below-fold images lazy-load with dimensions set.
- Use `next/image` responsive `sizes`, AVIF/WebP where supported, and quality settings appropriate for fashion detail. Avoid serving multi-megabyte originals.
- Font subsets/weights limited, `display: swap`, preload only active display/body fonts used above the fold. Beware preloading four families on every locale.
- Paginate/filter on server; select only needed columns; add indexes for published status, slug, locale joins, and filter relations.
- Do not install client-side search, state managers, or component libraries for functionality better served by server queries and native platform features.
- 3D and GSAP bundles are dynamically imported only on eligible pages/devices after core content loads; no Three.js in catalogue listing bundle.
- Third-party scripts (analytics, maps) are deferred/consent-gated; prefer a static map link with verified address over heavy embed.
- Measure with Lighthouse CI/manual mid-tier device tests and real-user metrics once analytics approved. Do not trade accessibility for a visual score.

---

## 14. Deployment and operations

- Git repository with main branch deploy to production and previews for pull requests.
- Vercel environment variables scoped to development/preview/production; previews protected from indexing (`X-Robots-Tag`/auth where suitable) and never point at production DB for destructive tests.
- Prisma migrations reviewed and applied through controlled deployment/CI step; never auto-reset production. Backward-compatible expand/contract migrations where needed.
- Use separate production and non-production Postgres databases. Non-production seeded with fictional demonstration data clearly excluded from production.
- Managed Postgres backups/PITR enabled; document restore procedure and test before launch.
- Define data retention/deletion for enquiries, logs, invitations, abandoned uploads; depends on D-08 and D-15.
- Verify domain, TLS, redirects, canonical, sitemaps, robots, email authentication (SPF/DKIM/DMARC), and WhatsApp number before launch.

---

## 15. Future extension points (not built now)

- `ProductVariant` already models size/colour/price override/stock so Cart/Order lines can reference variants rather than duplicating product attributes.
- Money stored in integer minor units supports future taxes/shipping without float math.
- Service modules isolate catalogue, enquiry, and content logic; future `cart`, `orders`, `payments`, `customers`, `loyalty` features can be added without restructuring public pages.
- A future customer account system is distinct from admin roles; wishlist/recently viewed can later sync behind opt-in.
- Payment gateway, shipping, tax, returns, inventory reservations, gift cards, virtual try-on, and recommendations each require separate product, legal, security, and architecture phases. Do not add placeholder checkout UI or unused order tables in Phase 1.
