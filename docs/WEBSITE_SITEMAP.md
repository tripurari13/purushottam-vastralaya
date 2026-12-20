# PURUSHOTTAM VASTRALAYA & DRESSES — Website Sitemap and URL Structure

**Status:** Phase 1 planning specification  
**Default locale:** English (`/en/`)  
**Second locale:** Hindi (`/hi/`)  
**Model:** Catalogue-first website with WhatsApp enquiries; no checkout in the initial release.

Related: [UX Strategy](./UX_STRATEGY.md), [I18N Strategy](./I18N_STRATEGY.md), [Technical Architecture](./TECHNICAL_ARCHITECTURE.md), [Database Design](./DATABASE_DESIGN.md).

---

## 1. URL rules

1. Every customer-facing URL begins with a locale prefix: `/en/` or `/hi/`.
2. Use consistent trailing slashes, matching the brief's examples: `/en/`, `/en/shop/`, `/hi/shop/`, `/en/product/example-product/`.
3. Root `/` resolves to `/en/` (default language). It does not rely on IP geolocation for redirects.
4. Structural route segments (`shop`, `product`, `collections`) remain the same in both languages for routing stability. Visible titles, navigation labels, metadata, and content are translated.
5. Product and category/collection slugs are shared stable identifiers across locales in Phase 1. Do not translate slugs per language until a migration plan exists.
6. Locale prefixes are never omitted on canonical customer URLs.
7. Filter, sort, pagination, and search query parameters do not create new canonical landing pages.
8. No cart, checkout, payment, customer order, or account routes exist in Phase 1.

### Why shared slugs

Shared slugs make language switching deterministic, preserve links, simplify hreflang mapping, and avoid duplicate-slug management between scripts. Localized slugs can be added later through a redirect map if SEO research proves demand. See [I18N_STRATEGY.md](./I18N_STRATEGY.md).

---

## 2. Customer-facing route map

The table shows the English path; replace `/en/` with `/hi/` for Hindi. Static routes are structural templates, not claims that every section has launched with content.

| Page | Route | Template/data source | Indexing | Notes |
|---|---|---|---|---|
| Home | `/en/` | Configurable homepage sections | Index | `x-default` destination |
| Shop / all products | `/en/shop/` | Paginated published product list | Index | Primary catalogue hub |
| Search | `/en/search/` | Server-side product search | `noindex, follow` | Query examples: `?q=shaadi`, `?page=2` |
| Category | `/en/c/[category-slug]/` | Category + descendants as configured, product listing | Index if published and has content/products | Slugs admin-controlled |
| Collection | `/en/collections/[collection-slug]/` | Manual or rule-based collection | Index if published and non-empty or editorially useful | E.g. wedding, festive; only create when approved |
| New arrivals | `/en/new-arrivals/` | Published products ordered by `publishedAt`/newness window | Index if populated | Equivalent to a system collection template |
| Trending | `/en/trending/` | Manually curated collection initially | Index only when populated and published | Never fabricate trend claims without curation |
| Product detail | `/en/product/[product-slug]/` | Published product, variants, media | Index if published | Shared slug; canonical handles redirects |
| Lookbook index | `/en/lookbook/` | Published editorial stories | Index if published content exists | Hide nav if empty |
| Lookbook story | `/en/lookbook/[story-slug]/` | Editorial story with linked products | Index if published | Optional hierarchy, planned as extensible |
| About | `/en/about/` | Managed bilingual page + store/brand facts | Index | No invented history |
| Contact | `/en/contact/` | Verified contact options, WhatsApp, optional lead form | Index | Details pending owner |
| Store location | `/en/store-location/` | Verified address, hours, map/visit info | Index | Pending verified details |
| Wishlist | `/en/wishlist/` | Device-local saved product IDs | `noindex, follow` | No account required |
| Recently viewed | `/en/recently-viewed/` | Device-local history | `noindex, follow` | No account required |
| Privacy policy | `/en/privacy/` | Managed legal content | Index once approved | Legal review required |
| Terms and conditions | `/en/terms/` | Managed legal content | Index once approved | Legal review required |
| Not found | Any unknown route | 404 template | Not applicable | Helpful links to shop/home |
| Error | Runtime error boundary | Error template | Not applicable | Safe, non-technical explanation |
| Maintenance/service unavailable | Temporary response | Static/service page | `noindex` if rendered | Avoid masking real errors |

All routes include `language` switcher in header, localized metadata, and correct document language.

---

## 3. Configurable taxonomy

All categories and collections come from the admin dashboard. The list below is a **planning vocabulary**, not an assertion that stock exists.

### Potential categories / departments

- Men's Collection — proposed `/c/men/`
- Women's Collection — proposed `/c/women/`
- Kids Collection — proposed `/c/kids/`
- Ethnic Wear — proposed `/c/ethnic-wear/`
- Western Wear — proposed `/c/western-wear/`
- Sarees — proposed `/c/sarees/`
- Lehenga — proposed `/c/lehenga/`
- Sherwani — proposed `/c/sherwani/`

### Potential collections

- Wedding Collection — proposed `/collections/wedding/`
- New Arrivals — system page `/new-arrivals/`
- Trending Collections — curated `/trending/` and/or named collections
- Festive/Occasion edits — only created when approved and stocked

### Publication and navigation rules

- Only `PUBLISHED` categories/collections can appear in navigation, homepage sections, and sitemaps.
- Empty published categories intended as editorial landing pages may remain navigable only if they include genuinely useful content and links to available products. Otherwise hide them.
- A category can have a parent/child hierarchy for browsing, but products may belong to multiple categories (for example, Sarees and Wedding Collection via a collection).
- Removing a category from navigation does not delete its history; use status controls and redirects when a public URL changes.
- URLs are generated from stable admin-approved slugs; renaming a display title does not silently change the slug. If a slug must change, create a 301 redirect from the old localized URLs.
- Do not generate geographic, price, or attribute landing routes (e.g. `/sarees-under-2000/`) in Phase 1. They create thin/duplicative pages.

---

## 4. Shop and filtering URL behaviour

### Canonical shop hub

- `/en/shop/` is the canonical all-products page.
- Category and curated collection pages have their own self-referencing canonicals and are not duplicates of shop simply because they share a listing component.
- `/en/shop/?category=sarees` should canonicalize to `/en/c/sarees/` if that category exists. Prefer linking directly to the canonical category route in navigation and homepage sections.
- Multiple filters (`?size=M&colour=...&sort=...&page=2`) render the filtered result state for users but canonicalize to the base listing path and are excluded from sitemaps. Search result pages are always `noindex, follow`.

### Parameters (proposed contract; exact names finalized in implementation)

| Parameter | Purpose | Notes |
|---|---|---|
| `q` | Search phrase | Search page only; never in sitemap |
| `category` | Optional shop refinement | Prefer direct category URLs |
| `collection` | Optional shop refinement | Prefer direct collection URLs |
| `size` | Selected size codes | Repeatable/comma-separated contract documented in Phase 2 |
| `colour` | Selected colour codes/slugs | Avoid raw names with unstable spelling |
| `minPrice`, `maxPrice` | Price filtering in base currency minor units or documented input format | Only shown when pricing policy is approved |
| `availability` | Availability facet | Semantics depend on verified inventory model |
| `sort` | `newest`, `price-asc`, `price-desc`, `featured` | Only offer sorts the data supports |
| `page` | Cursor/page number | Cursor preferred for deep data, readable page number acceptable for small catalogue; do not mix contracts |

Language switching preserves the same path, equivalent query parameters, and valid page only when the target locale route exists.

---

## 5. Navigation structure

### Desktop header

- Brand lockup linking to locale home.
- Primary nav: Shop, New Arrivals, Categories/Collections as configured, Lookbook (if present), About, Contact or Store.
- Utility: visible language switcher, search, wishlist, WhatsApp/contact CTA where space permits without crowding.
- Mega menu/dropdowns only if the real category tree warrants them; mobile navigation must expose the same destinations.

### Mobile navigation

- Ivory/paper menu drawer opened from 44 px menu button.
- Locale home logo, scrollable primary links, expandable category groups, language switcher near the top, store/contact details, wishlist entry.
- Focus moves into drawer, is trapped while open, and returns to trigger on close.

### Footer

- Shop/category links.
- Help/contact/store links.
- About, Lookbook, policies.
- Language switcher repeated as a text control.
- Verified social links only; do not render empty icon links.
- Business name, tagline, and verified contact details. No unverified legal entity details.

---

## 6. Admin routes

Admin URLs are outside the public locale tree in Phase 1 and are never indexed. Admin interface copy is English initially; full Hindi admin localization is pending D-12 in the roadmap.

```text
/admin/sign-in/
/admin/forgot-password/
/admin/reset-password/
/admin/accept-invitation/

/admin/                         Dashboard overview
/admin/products/                Product list and filters
/admin/products/new/            Create product
/admin/products/[id]/           Edit product, variants, media, translations
/admin/categories/              Category tree/list
/admin/categories/new/
/admin/categories/[id]/
/admin/collections/             Collections, including curated/new-arrivals config
/admin/collections/new/
/admin/collections/[id]/
/admin/homepage/                Section order, visibility, scheduling
/admin/banners/                 Promotional banner/media content
/admin/media/                   Signed uploads and media metadata
/admin/enquiries/               Intent/lead records
/admin/enquiries/[id]/          Assignment and notes
/admin/analytics/               Aggregate catalogue/contact metrics
/admin/staff/                   Owner-only user invitations and roles
/admin/staff/[id]/              Role assignment/status
/admin/settings/store/          Verified public store details
/admin/settings/translations/   Missing/outdated translation report
/admin/settings/seo/            Defaults if configurable
/admin/audit-log/               Owner-only history
```

Rules:

- No admin link appears in public navigation or sitemap.
- All admin routes return `noindex, nofollow` metadata and appropriate headers.
- Authorization applies to data/actions, not just route visibility.
- Authentication screens use the light brand system, not a black login template.

---

## 7. Redirects, archive status, and errors

| Situation | Behaviour |
|---|---|
| Slug changes for published product/category/collection/page | Store 301 redirect from old localized URL to new localized URL |
| Product unpublished/archived | Return 404 or 410 by explicit policy; do not reveal internal draft content. Recommended 404 with related links |
| Product only in draft | Not publicly routable; admin preview requires signed, expiring access |
| Missing locale translation | Keep same slug route with English fallback per i18n policy; may be `noindex` until complete |
| Unknown category | 404 with search/shop links |
| Deleted category with published products | Require reassignment or hide navigation first; redirects recorded |
| Trailing slash variant | Consistent redirect to canonical slash form |
| Locale omitted on an old link | Resolve only through explicit handled redirect table; otherwise 404 |
| `/admin` unauthenticated | Redirect to `/admin/sign-in/?next=...` with validated internal path |
| Expired admin session on action | Return to sign-in or show re-auth dialog; never silently lose form without warning |

Redirects are stored in the database for catalogue entities and managed in code/config for structural routes when necessary.

---

## 8. Search engine files and feeds

- `robots.txt`: allow public assets/pages; disallow `/admin/`, `/api/`, search, wishlist, recently viewed where useful; point to sitemap index.
- Sitemap index: `/sitemap.xml`.
- Language sitemaps (proposed): `/sitemap-en.xml`, `/sitemap-hi.xml`. Only indexable, fully localized, canonical URLs in each.
- Each sitemap URL includes accurate `lastmod` for meaningful content changes, not every deploy.
- Include product/category/collection/editorial pages and approved static pages; exclude drafts, noindex fallback pages, filtered/sorted URLs, wishlist, recently viewed, search, admin, API.
- Optional image sitemap entries for approved product images with meaningful localized titles/captions if implemented after core SEO review.
- No separate sitemap for unpublished taxonomy.

hreflang, canonical, metadata, and fallback indexing details are defined in [I18N_STRATEGY.md](./I18N_STRATEGY.md).

---

## 9. Phase boundary

**In Phase 1:** this route plan and admin map are documentation only.

**In Phase 2+:** routes are built incrementally in this order: shell/static pages → catalogue listings → product detail → homepage modules → admin. A cart, checkout, payment, order-history, or customer-dashboard route is intentionally absent and must be designed as a separate future phase.
