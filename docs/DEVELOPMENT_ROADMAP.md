# PURUSHOTTAM VASTRALAYA & DRESSES — Development Roadmap and Decision Register

**Status:** Phase 1 documentation baseline  
**Current phase:** Phase 1 — brand, UX, bilingual, architecture, and data planning  
**Next phase:** Phase 2 — foundation and vertical-slice implementation, only after approval.

Related: [Technical Architecture](./TECHNICAL_ARCHITECTURE.md), [Database Design](./DATABASE_DESIGN.md), [UX Strategy](./UX_STRATEGY.md), [I18N Strategy](./I18N_STRATEGY.md), [Animation Strategy](./ANIMATION_STRATEGY.md).

---

## 1. Project guardrails

Every future phase must preserve these decisions unless the owner approves a documented change:

- Brand name: **PURUSHOTTAM VASTRALAYA & DRESSES**.
- Official English tagline, unchanged: **WEAR YOUR OWN STYLE.**
- No black in the website UI, including dark headers, cards, buttons, overlays, text, shadows, or almost-black substitutes.
- Warm ivory/burgundy/champagne design direction grounded in the supplied logo reference.
- English default + complete Hindi customer experience, with visible language switcher.
- Mobile-first responsive design.
- Catalogue-first release with WhatsApp enquiries; **no cart, checkout, payment gateway, or order processing** in Phase 1 release.
- All categories/collections configurable through admin; never assume inventory exists.
- Never invent prices, stock, contact details, store address, business history, testimonials, product facts, or social accounts.
- Owner full access; staff granular, server-enforced permissions.
- Selective 3D and motion only after performance/accessibility gates pass.
- Future ecommerce remains an architectural extension, not hidden current scope.

---

## 2. Assumptions register

| ID | Assumption | Impact / validation |
|---|---|---|
| A-01 | The workspace began as an empty project except `assets/Golden Monogram on Ivory Silk.png`. | No legacy code/data constraints; production docs created fresh. |
| A-02 | The supplied artwork is brand reference, not a complete production asset suite. | Clean masters required before final logo implementation (D-01). |
| A-03 | The business initially operates as a physical boutique using WhatsApp for questions rather than online transactions. | Catalogue only; conversation and visit are conversion outcomes. |
| A-04 | Catalogue data will be entered/approved by the owner or staff; no invented demo records in production. | Empty states and admin onboarding matter; launch checklist needs real content. |
| A-05 | Product imagery/video will be supplied or commissioned with appropriate rights. | No scraped brand imagery or unlicensed stock used as real products. |
| A-06 | Internationalization target is English and Hindi for Indian fashion customers; country/region, legal jurisdiction, store timezone, and currency still require confirmation. | Locale language codes `en`/`hi`; SEO region and currency formatting depend on D-13/D-06. |
| A-07 | Cloudinary and Vercel are reasonable proposed providers, not existing accounts. | Accounts/credentials/budget need owner setup. |
| A-08 | Admin users are trusted owner/family/shop staff, not thousands of concurrent enterprise editors. | Simple role-based admin and optimistic concurrency are proportionate; no microservices. |
| A-09 | Phase 1 has no payment/transactional customer data to migrate later. | Future commerce needs separate schema/privacy design. |

---

## 3. Business and product decision register

Items marked **Pending** need owner approval or supply before the dependent feature launches. Phase 2 may scaffold neutral placeholders or implement behind flags, but production must not present invented details.

| ID | Decision / missing fact | Recommended default in this documentation | Needed by | Owner input required |
|---|---|---|---|---|
| D-01 | Final approved logo lockups, clean vector/transparent masters, simplified favicon; wordmark spelling/capitalisation beyond brand name | Use supplied hanger/monogram idea unchanged; create/obtain production lockup suite | Phase 2 brand components / launch | Designer/owner supplies/approves assets |
| D-02 | Approval of optional Hindi supporting line `अपना अंदाज़, अपनी पहचान।` | Keep official tagline exact; use Hindi line only if approved | Homepage copy sign-off | Owner + Hindi reviewer |
| D-03 | Verified WhatsApp Business number(s), country code, contact hours, whether multiple departments/numbers exist | Single verified store number in E.164; hide CTAs until supplied | WhatsApp handoff production | Owner |
| D-04 | Verified store details: address, city, region, postal code, map pin/link, phone, email, public hours, timezone | DB-managed settings; no fabricated defaults | Store/Contact/SEO structured data | Owner |
| D-05 | Actual initial categories, collections, size scales, and which ranges (men/women/kids) are stocked | Configurable taxonomies; only create published entries for real ranges | Catalogue content entry | Owner/merchandiser |
| D-06 | Price display policy: mandatory/optional prices, "price on enquiry", currency, tax/discount presentation, rounding | Integer minor units; nullable price with validation policy; no fake discounts | Catalogue launch | Owner/finance |
| D-07 | Inventory granularity: exact quantity vs simple availability, whether stock is tracked per variant, low-stock thresholds, update frequency | Variant-level structured options/stock; default unknown until staff sets it | Admin inventory feature | Owner/store operations |
| D-08 | Enquiry model: click-intent only vs optional lead form; assigned enquiries, staff notes, consent text, retention/deletion period | Direct WhatsApp default + intent metric; optional lead form only after privacy/retention approval | Enquiry admin/PII collection | Owner + privacy/legal adviser |
| D-09 | Owner/staff accounts, emails/usernames, invitation/recovery process, staff roles/matrix, MFA policy | Owner MFA mandatory; staff MFA supported/recommended; least privilege | Auth/admin launch | Owner + each staff member |
| D-10 | Who writes/reviews professional Hindi product/content copy; SLA for syncing after English updates; who publishes | Side-by-side workflow; no automatic customer-facing machine translation; stale report | Hindi content launch / sitemap inclusion | Owner + translator/reviewer |
| D-11 | Approved product photography/video rights, real testimonials with permission, Instagram account/posts, use of customer images | Hide optional modules until real approved content exists | Homepage complete launch | Owner/customers/photographer |
| D-12 | Does the admin interface itself need full Hindi localization at launch, or English admin UI with bilingual content fields? | Admin content fields bilingual; admin UI English first, Hindi UI as later enhancement unless owner requires | Admin usability | Owner/staff |
| D-13 | Production domain, target geography/market, region code, analytics provider/consent approach, cookie/privacy jurisdiction | Language codes `en`/`hi`; add regional hreflang only after confirmation; defer non-essential analytics until policy approved | SEO/deployment | Owner + legal/SEO |
| D-14 | External service budget/accounts: hosting, managed Postgres, Cloudinary plan, email, error monitoring, rate limiting | Use free/low tiers for development if suitable; confirm paid limits before launch | Phase 2 setup/production | Owner |
| D-15 | Final Privacy Policy, Terms, legal business name/jurisdiction, returns/exchange/store-visit policies, shipping claims if any | No checkout/shipping promise in Phase 1; legal copy reviewed before publication | Public policy pages/launch | Owner + legal adviser |

### Status rule

A decision is only "approved" when recorded with date and owner confirmation in the repository. Until then, implementation must not silently choose a risky option such as collecting personal data, publishing unlicensed logos, or displaying invented prices.

---

## 4. Phase roadmap

### Phase 1 — Brand, Design System, UX, and Architecture (this documentation set)

**Deliverables:** nine documents in `docs/`; consistent palette/tagline/bilingual rules; sitemap; wireframes; data/architecture plan; animation selection; assumptions and decision register.

**Exit gate:** owner/team reviews and approves direction and identifies owners/dates for pending decisions. No code is expected.

### Phase 2 — Foundation and design system implementation

**Objective:** establish a deployable, testable Next.js application foundation without inventing catalogue content.

**Scope:**

- Initialize repository/tooling (Next.js + TypeScript strict + Tailwind tokens/fonts + lint/test/CI).
- Configure localization routing (`/en/`, `/hi/`), trailing slash policy, locale cookie, error/404 templates, baseline metadata.
- Build design primitives and brand/layout shell: Button, Input, Dialog, Drawer, Header, Footer, MobileMenu, LanguageSwitcher, ProductCard skeleton, page states using approved tokens and light/burgundy system.
- Configure auth spike and choose Better Auth vs fallback; database project and migration workflow; basic RBAC-safe admin shell/sign-in.
- Provision Cloudinary/Vercel non-production environments; define media signing spike.
- Set performance/accessibility baselines and automated checks.

**Dependencies:** D-01 for final logo components; D-14 for accounts; D-09 direction for auth; D-13 for domain metadata. Can begin with neutral brand placeholders behind clearly marked dev flags while decisions are pending.

**Exit gate:** shell renders correctly in EN/HI, theme tokens enforce no black, keyboard/reduced-motion baseline passes, CI green, auth/RBAC proof-of-concept works with database sessions and permission tests.

### Phase 3 — Admin, catalogue data, translations, and media

**Objective:** let owner/staff create real catalogue/content safely.

**Scope:**

- Prisma schema/migrations for users/roles/permissions, products/variants/options, categories, collections, translations, media, home sections/banners, pages, store settings, redirects, audit logs (enquiry module can follow or be included).
- Admin product/category/collection workflows, side-by-side EN/HI fields, required-field/translation completeness, media upload to Cloudinary with signed flow, variant/stock management.
- Quality checks: optimistic concurrency, owner protection, audit log, validation errors, permission-denied states, mobile admin forms.
- Staff invitations/recovery/MFA owner setup. Decide whether email auth workflows use Resend in staging.
- Store settings restricted to verified owner input.
- Translation completeness dashboard and publish validation.

**Dependencies:** Phase 2 auth/data foundation, D-10 translation workflow, D-09 accounts, D-14 Cloudinary; D-03/D-04 only when configuring real store profile.

**Exit gate:** owner/staff can create and publish a real bilingual product with multiple images and variants; staff cannot access unauthorized settings; audit entries recorded; no fake seed catalogue reaches production.

### Phase 4 — Public catalogue and discovery

**Objective:** deliver the core browse/view journey.

**Scope:**

- Shop, category, collection, new arrivals, trending pages driven by real published data.
- Search, filters, sort, result counts, empty/error/loading states, pagination, URL state.
- Product detail page: localized gallery, zoom dialog, optional video, variant selection, availability, pricing policy behavior, details, similar products.
- Shared slug/canonical/hreflang metadata and redirects; sitemap generation.
- Device-local wishlist and recently viewed; sharing.
- Admin draft preview via signed access if included.

**Dependencies:** Phase 3 content models; D-05 taxonomy, D-06 pricing, D-07 stock, D-01 enough for public shell; D-13 domain for production canonical.

**Exit gate:** full catalog journey in both languages with real sample content; direct links/language switch/filters work; no cart CTAs; accessibility/performance checks pass on representative pages.

### Phase 5 — Homepage, brand storytelling, store/contact, and WhatsApp conversion

**Objective:** complete the boutique experience and enquiry journey.

**Scope:**

- Configurable homepage sections with editorial composition and responsive wireframes, hiding empty optional modules (testimonials, Instagram).
- About, Contact, Store Location, Privacy, Terms pages with verified/managed content and approved legal copy.
- WhatsApp deep-link builder for general/product/variant context in both languages; CTA placement and floating contact action constraints.
- Enquiry intent logging; optional lead form only if D-08 approved and privacy/retention implemented first.
- Admin enquiry views/assignment/notes/status; analytics events if consent model approved.
- Hero poster/media and baseline motion; optional logo reveal.

**Dependencies:** Phase 4 product data; D-02 tagline approval; D-03 WhatsApp; D-04 store facts; D-08 lead model; D-15 legal; D-11 media/testimonials/Instagram; D-13 analytics consent.

**Exit gate:** real customer can browse home → product → language switch → WhatsApp with correct message; admin/RBAC enquiry flow truthful; legal/contact/store pages only contain verified facts.

### Phase 6 — Motion enhancement, hardening, and launch

**Objective:** add only signature enhancements that pass standards and launch safely.

**Scope:**

- Prototype/implement optional GSAP editorial sequence and R3F silk hero behind capability checks; compare performance to static baseline. Drop or simplify any enhancement exceeding budgets.
- Full EN/HI content QA, translation completeness clearing, SEO technical verification (canonicals, hreflang, sitemaps, structured data, redirects).
- Accessibility audit, security review, load/privacy review, backup restore test, error monitoring, analytics verification without PII.
- Real-device mobile testing, performance optimization, cross-browser checks, policy publication, domain/email auth.
- Launch checklist and owner/staff training.

**Dependencies:** Phases 2–5 complete; D-01 assets, D-10 content review, D-13 analytics/market, D-14 production plans, D-15 legal.

**Exit gate:** no unresolved critical/high accessibility/security/data defects; performance budgets met with enhancements enabled and disabled; verified production content and store info; owner signs off.

### After launch — Future ecommerce and enhancements (separate approval)

Not part of the initial release: cart, checkout, payment gateway, customer accounts, synced wishlist, orders, tracking, loyalty, gift cards, pickup/shipping operation, live inventory integrations, virtual try-on, advanced recommendations, additional locales. Each requires its own discovery, legal/privacy review, schema evolution, and phase plan. The current data model's variants and money representation intentionally reduce future rework.

---

## 5. External services and dependencies

| Service | Need | Required at launch? | Setup/approval |
|---|---|---|---|
| Vercel | Next.js hosting/previews/CDN | Yes | Owner account/domain/D-14 |
| Managed PostgreSQL | Primary database, point-in-time backups | Yes | Provider choice based on region/budget; production vs staging DBs |
| Cloudinary | Product/banner media storage/transforms | Yes if catalogue uses images in production | Account, upload folder, limits; secrets only on server |
| WhatsApp Business number | Customer enquiry handoff | Yes | Verified E.164 number/settings; not supplied yet (D-03) |
| Domain + DNS | Canonical production URLs, email authentication | Yes | Domain pending (D-13) |
| Transactional email (e.g., Resend) | Staff invitations/password reset/security notices | Yes for admin onboarding/recovery | Verified sender/domain/API key (D-14) |
| Rate-limit store (e.g., Upstash) | Protect login/lead endpoints | Strongly recommended at launch | Account/API keys |
| Error monitoring (e.g., Sentry) | Diagnose production faults without leaking PII | Recommended | DSN with scrubbing config |
| Privacy-conscious analytics | Aggregate catalogue/contact metrics | Optional if consent/legal approves | Provider/consent mode D-13; default event contract in UX doc |
| Google Search Console / Bing Webmaster | Indexing/sitemap diagnostics | Recommended | Domain verification after launch prep |
| Maps | Store directions | Not necessarily an embedded API | Prefer verified external map link until embed/API budget confirmed |

Any provider substitution should preserve documented security/performance requirements; do not silently swap in a black-box CMS or payment service.

---

## 6. Quality strategy and definition of done

### Testing layers

- **Unit:** money conversion/formatting, availability/status derivation, validation schemas, permission resolution, WhatsApp message encoding, locale/slug helpers.
- **Integration:** Prisma constraints/migrations, publish visibility, translation fallback/stale rules, role changes/last-owner protection, media reference/deletion checks, enquiry state transitions.
- **Component:** bilingual controls/forms, language switcher, filter sheet, gallery/zoom, product cards, accessible names/states.
- **End-to-end (Playwright):** browse → filter → product → language switch context preservation → WhatsApp link generation (intercepted, not sent); owner/staff RBAC; unauthenticated redirects; content workflow; 404/error handling.
- **Manual/assistive:** keyboard-only, screen-reader smoke (NVDA/VoiceOver/TalkBack as available), real Hindi copy, 200% zoom, reduced motion, slow/mid-tier mobile, real WhatsApp link on actual phone.

### Definition of done for a feature

1. Works in English and Hindi using translation keys/database translations; no hardcoded visible copy except intentional brand name/tagline.
2. Works mobile-first at 320 px and tested tablet/desktop; no horizontal page overflow.
3. Uses semantic design tokens; contains no black UI.
4. Server-side validation/authorization where applicable; error/empty/loading/permission states covered.
5. WCAG 2.2 AA checks pass; keyboard/focus/reduced motion verified.
6. Performance budget respected; images sized/optimized; no unnecessary client JS.
7. SEO/metadata/canonical/noindex behavior correct for public routes; admin excluded.
8. Audit log/translation completeness updated where relevant.
9. Automated tests added and CI green; docs/decision log updated.
10. No invented business data or claims.

### Release quality gates

- Critical/high accessibility and security defects closed.
- Both language experiences reviewed by a proficient Hindi speaker.
- Staff/owner permissions tested by attempting cross-role actions server-side.
- Backups configured and restore tested.
- Legal, store, WhatsApp, and contact facts verified by owner.
- Core Web Vitals target met or exceptions explicitly accepted with mitigation.

---

## 7. Key risks and mitigations

| Risk | Mitigation |
|---|---|
| Logo reference cannot become crisp responsive assets | Make D-01 a Phase 2 blocker for brand components; temporarily use clearly marked dev placeholder, not a redrawn guess |
| Hindi content lags English and pages look half-translated | Translation completeness status, stale detection, admin reports, clear fallback labels, noindex for incomplete Hindi pages, and a named professional reviewer |
| Animation/3D harms mobile speed | Baseline CSS/Framer first, lazy isolated prototypes, hard budgets, static fallbacks, cut effects that fail |
| Staff accounts/roles become insecure or unusable | Auth spike, owner MFA, database sessions, least-privilege tests, simple role presets, mobile admin UX |
| Owner mistakes click intents for real leads | Explicit INTENT vs LEAD model; UI copy; no delivered-message claims |
| “Premium” drifts into black-and-gold template | Design tokens + code review deny-list + visual QA against approved palette and reference |
| Scope expands into ecommerce | Guardrail checklist at each sprint; future-commerce register; no cart/checkout routes |
| External service lock-in/cost surprises | Small adapters around providers, documented env vars, budget confirmation, database/media ownership |
| Unverified business claims published | Decision register, publish checklist, no fabricated seed data |

---

## 8. Dependency map (summary)

- **D-01 approved logo masters** → final Header/Footer/Favicon/Hero branding and social cards.
- **Brand tokens + design system** → every UI component; no-black QA.
- **Localization routing + message catalogues + DB translation model** → all public/admin content UI.
- **Auth/RBAC + database** → admin content entry; all protected mutations.
- **Cloudinary upload pipeline + MediaAsset** → real product galleries and published homepage imagery.
- **Categories/collections + variants/options** → product creation, filters, sitemap routes.
- **Approved pricing/stock policy (D-06/D-07)** → public price and availability rendering; admin inventory fields.
- **Verified store info (D-03/D-04)** → contact/store pages, WhatsApp CTAs, structured data, footer.
- **Professional Hindi content (D-10)** → Hindi indexable pages and complete launch acceptance.
- **Legal/privacy (D-08/D-15)** → optional lead PII collection, policies, analytics consent.
- **Core catalogue + verified content + performance baseline** → optional GSAP/R3F signature effects and final production launch.

No phase should begin dependent production features by silently inventing the missing decision.
