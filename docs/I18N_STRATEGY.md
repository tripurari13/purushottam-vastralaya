# PURUSHOTTAM VASTRALAYA & DRESSES — Bilingual (English / Hindi) Strategy

**Status:** Phase 1 planning specification  
**Locales:** `en` (English, default/fallback) and `hi` (Hindi)  
**Scope:** Full customer experience, product content, admin bilingual editing, search, SEO, WhatsApp messages, errors, and notifications.

Related: [Website Sitemap](./WEBSITE_SITEMAP.md), [Design System](./DESIGN_SYSTEM.md), [UX Strategy](./UX_STRATEGY.md), [Database Design](./DATABASE_DESIGN.md), [Technical Architecture](./TECHNICAL_ARCHITECTURE.md).

---

## 1. Objectives and non-negotiables

- English is the default language, including for `/` and `x-default` SEO targeting.
- Hindi must be a complete customer experience, not a translated product-description afterthought.
- The language switcher is visible and usable on desktop and mobile, and remembers preference after refresh.
- Switching language preserves the current page, product/category context, applicable filters/search, and relevant query parameters.
- All UI strings, catalogue content, notifications, error/empty states, SEO metadata, and WhatsApp handoff copy have an English and Hindi strategy.
- Admin can enter/maintain both languages for products, categories, collections, banners, homepage content, editorial pages, and other customer-facing content.
- Missing or outdated translations are visible to admins.
- Automatic machine translation is never the sole source of published customer-facing content.
- Do not translate the official tagline. It remains exactly **WEAR YOUR OWN STYLE.** everywhere.

---

## 2. Locale and URL policy

### 2.1 Languages

| Locale code | Language | Direction | Default | Fallback content source |
|---|---|---|---|---|
| `en` | English (Indian fashion audience) | `ltr` | Yes | None needed; English is canonical source |
| `hi` | Hindi (Devanagari) | `ltr` | No | English when Hindi content is missing/incomplete |

Both languages are left-to-right. Do not use `lang="en-IN"`/`hi-IN` until target market D-13 confirms an India-only regional targeting plan; begin with BCP 47 language tags `en` and `hi` for portable language targeting. If business later confirms India-only, update consistently with SEO review.

### 2.2 Customer URL shapes

Use localized prefix + shared route structure + trailing slash:

```text
/en/
/hi/

/en/shop/
/hi/shop/

/en/c/sarees/
/hi/c/sarees/

/en/product/example-product/
/hi/product/example-product/

/en/search/?q=lehenga&page=2
/hi/search/?q=lehenga&page=2
```

Rules:

- `/` permanently resolves to `/en/` (308/301 appropriate). Do not IP-redirect Indian visitors to `/hi/` or other visitors away from Hindi; the visible switcher and user choice drive language.
- The structural route segment remains English (`shop`, `search`, `product`, `collections`) in both locales for Phase 1. Visible labels are in the active language. This simplifies routing and tests; localizing structural slugs yields little benefit for users who click UI controls and adds duplicate-route risk.
- Category, collection, product, and editorial story slugs are stable shared identifiers across locales. The visible name/title is translated.
- A future localized-slug strategy would require stable entity IDs, a per-locale slug/translation table, language-specific redirects, and an SEO migration plan. Do not partially implement it now.
- All internal links use the current locale prefix. Never rely on client-side string replacement for language switch links.
- Canonical links are self-referencing per locale route, not pointing Hindi pages to English unless the Hindi page is a non-indexable fallback.

### 2.3 Root resolution and unsupported paths

- `/` → `/en/`; avoid based-on-IP automatic redirects.
- Unknown locale prefixes (`/fr/...`) → 404.
- Missing trailing slash → redirect to the canonical slash URL.
- Localized page with an untranslated slug? Because slugs are shared, normal 404 applies for unknown entity.
- If a static page exists only in English during development, still expose the route in Hindi with proper fallback/incomplete status; don't send Hindi users to English URL unexpectedly.

---

## 3. Preference persistence and language switching

### 3.1 Storage

- Persist selection in a first-party cookie named `ic_locale` with values `en` or `hi`, `Path=/`, `SameSite=Lax`, `Secure` in production, max-age around one year. Locale is not sensitive, so it need not be HttpOnly; server and client read paths should be standard.
- Server layout reads cookie plus route param; **route locale is authoritative for rendering**. Cookie records the preference for root handling/return visits and is set on language switch.
- Avoid storing the preference only in `localStorage`; SSR would flash wrong language. Do not use browser language detection to override the chosen locale.
- First visit without cookie uses English. Optional subtle "View in Hindi" prompt may be considered only after usability review; it must never auto-redirect.
- Wishlist and recently viewed remain device-local and independent of locale; display fields resolve from the current product translation/fallback.

### 3.2 Switch algorithm

Given current path `/en/product/example-product/?size=M&colour=maroon&sort=newest`:

1. User selects हिंदी.
2. Determine equivalent `/hi/product/example-product/` through route mapping.
3. Carry valid query params (search, filters, sort, pagination) and hash if meaningful. Exclude or translate values only when their semantics are locale-specific (e.g., sort code stays `price-asc`; labels translate).
4. Validate target path is an allowed locale route; never echo arbitrary redirect parameter.
5. Set `ic_locale=hi`; navigate to target locale URL, ideally server navigation so `<html lang="hi">` and Hindi metadata render immediately.
6. If equivalent route does not exist (e.g., future locale-specific page), navigate to localized fallback route (relevant listing or `/hi/`) and show a translated explanation.

If page state is filter-heavy, the URL is already the source of truth. No hidden in-memory search text should be lost; if inputs contain unsubmitted text, handle with clear UX before switch.

### 3.3 Switcher UI and accessibility

- Visible labels: **English** and **हिंदी**. No flags-only icons.
- Current selection indicated by text/weight/underline/check plus `aria-current` or `aria-pressed` as semantically appropriate. Use a button group/menu or two links; if implemented as client toggle, maintain accessible current state.
- Switcher appears in desktop header, mobile menu near top, and footer.
- When served as links, opening in same tab is expected for language switch; preserve keyboard focus continuity by focusing the page heading/main region after navigation if needed.
- Page `<html lang="...">` changes, as do `<title>`, meta description, breadcrumbs, labels, alt text, and status messages.

---

## 4. Two layers of translation

Do not mix UI copy and editorial catalogue content in one mechanism.

| Layer | Examples | Storage | Editing | Fallback |
|---|---|---|---|---|
| Interface messages | Navigation, buttons, filters, validation, errors, empty states, WhatsApp UI labels, legal-page notices, admin labels (if localized) | Versioned message catalogues under `src/messages/<locale>/...` in repository | Developers/content owners via reviewed pull requests | Missing key should fail tests/type checks for required namespaces, not silently render raw key |
| Content | Product names/descriptions/fabric/care, categories, collections, banners, homepage section copy, pages, testimonials, store notes, SEO fields, media alt/captions | PostgreSQL entity translation tables | Admin dashboard side-by-side editors | Hindi incomplete/missing → English content fallback with accessible language marking and SEO policy |

### Message catalogue rules

- Organize namespaces: `common`, `nav`, `home`, `shop`, `product`, `search`, `contact`, `whatsapp`, `errors`, `validation`, `policies`, `admin`.
- Use stable semantic keys (`product.actions.enquireWhatsapp`) not English sentences as keys unless typed message format permits; no string concatenation for grammar.
- Use ICU message format or library-supported interpolation/pluralization; number/currency/date formatting uses `Intl` with current locale.
- Do not embed HTML in translation strings; use rich text components with controlled placeholders only where needed (links/emphasis).
- Both `en` and `hi` catalogues have identical required key sets. CI checks missing keys and failed placeholder parity.
- Admin UI localization: content fields are always bilingual; admin interface starts in English unless D-12 requires full Hindi admin UI. Even if English-first, admin labels/errors should use the same message catalogue so future localization is straightforward.

---

## 5. Content translation model and workflow

### 5.1 What must be bilingual

| Content type | Required/translatable fields | Notes |
|---|---|---|
| Product | Name, short description, description, fabric, care instructions, SEO title/description; media alt/captions where informative | SKU/codes stay language-neutral; size labels/colour names translated through SizeTranslation/ColourTranslation |
| Category | Name, short description, SEO fields | Slug shared; no URL translation |
| Collection | Name, description, SEO fields | Includes curated pages; system new arrivals titles live in message/catalog or collection record consistently |
| Banner | Title, subtitle, CTA label, alt text if banner-specific | Link target shared entity |
| Homepage section | Heading, subheading, body, CTA labels as required by section type | Do not duplicate product names in copy when a live product reference is available |
| Editorial story/lookbook | Title, excerpt, body, captions, SEO | Captions in approved language; third-party Instagram captions may remain original with attribution |
| Testimonials | Quote; customer display name only if it genuinely has a translated/transliterated approved form | Never invent translated identity |
| Managed pages (About/privacy/terms) | Title, body, SEO | Hindi legal text reviewed professionally; fallback notice until then |
| Store/contact hours/notes | Public note content | Address may remain official English/postal form with Hindi explanation; don't transliterate legal address inaccurately |
| Media | Alt text/captions | Translate meaningfully based on image content |
| Enquiry notifications | Staff notification labels/templates; customer confirmation on-site | WhatsApp message generated from customer's selected locale |

### 5.2 Translation states

Each translation record has `DRAFT`, `REVIEW`, `COMPLETE` (see Database Design). Definitions:

- **DRAFT:** partially edited; not displayed publicly unless it is the English source under an explicit draft preview.
- **REVIEW:** content entered but awaiting bilingual reviewer/owner sign-off; not used on public pages as complete translation.
- **COMPLETE:** all required fields valid, alt text present where needed, reviewed; eligible for public rendering/indexing.

English must reach `COMPLETE` before content can be published (content status `PUBLISHED`). Hindi can remain incomplete for fallback, but the product/page is not considered fully Hindi-localized until complete.

### 5.3 Stale detection

- Track English source content revision/timestamp. When English fields that affect meaning change (name, description, required labels, etc.), Hindi is flagged `Needs review` if its `translatedFromUpdatedAt` is older than the English content update.
- Cosmetic metadata-only changes should not unnecessarily invalidate all Hindi content; use a content revision timestamp updated only for translatable field changes.
- Stale Hindi may continue displaying or may be marked for review according to policy; recommended: keep previously complete Hindi visible until reviewer replaces it, while showing a prominent stale flag in admin and excluding stale pages from "complete" reports once strictness is chosen. For simplicity in Phase 1, once English changes, mark the affected Hindi translation `REVIEW` (needs review) and fall back consistently until re-approved. Document this in admin UI.
- Editing Hindi does not invalidate English.

### 5.4 Admin workflow

- Product/category/section editor displays English and Hindi panels side-by-side on wide screens and via explicit tabs/stacked sections on mobile, never tiny cramped columns.
- Field-level character/validation hints per language; no English-length-only truncation on Hindi.
- Autosave/draft saves preserve both languages; explicit publish validates English completeness and warns clearly about incomplete/stale Hindi.
- "Copy English" is allowed only as a starting draft for non-visible fields? Do not auto-fill Hindi with English and mark it COMPLETE. Keep language tags accurate.
- Preview links support `/hi/` with fallback indication and admin-only draft preview.
- Dashboard translation report lists missing/stale Hindi by content type, entity, updated date, and quick edit link.
- Publish/unpublish action requires no machine translation; optional AI translation assist in future must be clearly labelled, never auto-published, and subject to human review/terms approval.

---

## 6. Fallback behaviour

### 6.1 Content fallback chain

`active locale COMPLETE translation` → `English COMPLETE translation` → omit optional field/module (UI label provides meaning) → safe generic/empty state.

For Hindi when the translation is missing, draft, review, stale, or incomplete:

- Render the complete English field/record content, not half-Hindi-half-English fragments where avoidable. Decide fallback at the translation-record level for prose fields so paragraphs remain coherent; optional individual fields may fall back if the template handles language marking per field.
- Mark fallback text with `lang="en"` so screen readers pronounce it correctly, even inside a `lang="hi"` UI.
- Show a clear, discreet Hindi notice: e.g., "इस प्रोडक्ट की जानकारी अभी अंग्रेज़ी में उपलब्ध है।" ("This product information is currently available in English.") Place near fallback content, not buried.
- Keep Hindi interface chrome (navigation, buttons, labels, filters, notices) in Hindi. Do not switch entire page to English automatically.
- The WhatsApp message uses Hindi template and product name as currently displayed. If product name fell back to English, insert that name once and mark the template's product field naturally; do not transliterate automatically without review.
- Metadata/SEO for fallback page uses English fallback title/description if Hindi incomplete but applies fallback indexing policy in §8.

Why fallback rather than hiding products? A Hindi-preferring visitor following a shared link or browsing a category should still see the product and be able to enquire. Hiding content would break usability and shared links. Indexing is handled separately so fallback does not create duplicate search pages.

### 6.2 Legal and static pages

If Hindi Privacy/Terms are not professionally approved, show English legal text clearly marked as English with a Hindi notice and do not claim it is the authoritative Hindi policy. If law requires a Hindi version for launch, publishing waits until supplied. Do not draft legal translation via machine alone.

### 6.3 Optional content modules

If a whole optional homepage section lacks required content in active locale but has complete English translation, fallback may be acceptable for editorial narrative, but for launch quality aim for complete Hindi across homepage. Sections with no content in either language are omitted, not filled with lorem ipsum.

---

## 7. Hindi typography and layout

- Fonts: Noto Serif Devanagari for Hindi editorial headings, Noto Sans Devanagari for Hindi UI/body. Both self-hosted, correct weights loaded.
- Line height: body ~1.7; headings ~1.25–1.4, more open than English editorial headings to preserve matras.
- Font sizes: body minimum 16 px; no shrinking Hindi labels to fit English-sized buttons. Let buttons/controls grow or wrap within layout; redesign label length with reviewer if needed.
- No uppercase transformation, no negative letter spacing, no narrow condensed font, no forced single-line ellipsis on essential product/category names. Truncation only as optional visual hint when full name is available on detail page; safest is wrapping.
- Use real Devanagari copy for testing, including conjuncts, vowel signs, anusvara/chandrabindu (ं/ँ), nukta (ज़), danda (।) where appropriate, and Latin product codes/SKUs mixed within Hindi sentences.
- Preserve correct word shaping; avoid CSS `font-feature-settings` hacks unknown to the chosen fonts.
- Set `lang="hi"` at root for `/hi/`; use `lang="en"` for English fallback spans, product codes, and official tagline if it remains a fixed English brand lockup. For screen-reader pronunciation, the official English tagline is allowed to be marked `lang="en"`; it is still displayed exactly on Hindi pages.
- Check layouts at 320 px, 360 px, 390 px, 768 px, 1024 px, 1280 px and at 200% zoom with actual Hindi content.
- Numerals: use locale-aware formatting for Arabic numerals? Hindi may use Latin digits (common in Indian e-commerce) vs Devanagari digits; `Intl.NumberFormat('hi')` default should be reviewed. For prices, sizes, phone numbers, and SKU, choose one consistent user-tested convention. Recommendation: Latin digits for technical identifiers/SKU/size codes and WhatsApp number; localized `Intl` formatting for prices/dates unless owner/Hindi reviewer explicitly prefers Devanagari digits. Document chosen formatting in design QA.

---

## 8. SEO and internationalization

### 8.1 Per-page metadata

- `<html lang="en">` for English pages, `<html lang="hi">` for Hindi pages (or regional tags after D-13).
- Localized `<title>`, meta description, breadcrumbs, headings, button/ARIA labels, image alt text where content is translated.
- Do not reuse English meta description for a fully Hindi page. Fallback pages use English fallback content but follow indexing policy below.
- Open Graph `og:locale` (`en_IN`/`hi_IN` only if regional targeting confirmed; otherwise `en`/`hi` consistent with chosen tags) and alternate locale entries only where valid localized pages exist.

### 8.2 Canonical and hreflang matrix

For a fully localized indexable English + Hindi pair:

| Page | Canonical | hreflang return tags |
|---|---|---|
| `/en/product/x/` | `https://<domain>/en/product/x/` | `en` → EN URL, `hi` → HI URL, `x-default` → EN URL |
| `/hi/product/x/` | `https://<domain>/hi/product/x/` | Same reciprocal set |

Rules:

- Canonicals are absolute production URLs after D-13 domain is confirmed, self-referencing, trailing slash, no tracking parameters.
- `x-default` points to English `/en/...` equivalent (or `/en/` for home).
- For pages without a fully translated Hindi version, Hindi page is a fallback experience: include `<meta name="robots" content="noindex, follow">` (or equivalent HTTP header for non-HTML), omit it from the Hindi sitemap, omit `hi` alternate from English page and omit English↔Hindi hreflang pairing until complete. Hindi URL remains accessible for users and language switching; English page stays indexed normally.
- A page with complete Hindi content is indexable, in `sitemap-hi.xml`, reciprocal alternates valid.
- Filter/search/pagination query states follow sitemap policy: base listing canonical, search/filter noindex/follow, not in hreflang alternates beyond canonical base pages.
- Admin, wishlist, recently viewed, API are not hreflang targets.
- Do not use `hreflang` alone instead of canonical; both align.
- A changed slug generates redirects for both localized prefixes to new slug.

### 8.3 Sitemaps and structured data

- `/sitemap.xml` indexes `/sitemap-en.xml` and `/sitemap-hi.xml` (names proposed; implementation may use Next.js generated sitemap routes).
- English sitemap includes canonical, published, complete English URLs that are indexable.
- Hindi sitemap includes only canonical, published URLs with complete reviewed Hindi content and indexable status. Never include fallback/noindex pages.
- Each URL entry includes accurate `lastmod` for content revisions that change the page, not deploy timestamps.
- JSON-LD `Product` uses current page language fields and canonical URL; if Hindi is fallback/noindex, structured data still reflects true English product data with correct `inLanguage` for page/content considerations. Do not emit fake translated names.
- `Organization`/`ClothingStore` use verified details only; address/phone unchanged across locales; `inLanguage`/description localized if available.
- `WebSite` `inLanguage` covers supported locales; don't invent a search action URL with unsupported parameters.

### 8.4 Redirects and error handling

- Slug redirect applies both locale paths (`/en/old/` → `/en/new/`, `/hi/old/` → `/hi/new/`).
- Do not redirect Hindi URL to English just because Hindi content is incomplete; serve fallback at Hindi URL with correct policy.
- Locale mismatch 404s should be handled gracefully, not silently rewrite content under wrong language.
- 404/error pages are fully localized according to route locale.

---

## 9. Search, filters, and sorting in two languages

- Search query runs against the active locale's `COMPLETE` translated fields, with English fallback fields searched when translation incomplete so users can still find products by English names.
- For Hindi queries, test Devanagari normalization. If users commonly type Latin transliterations ("lehenga", "saree"), index/search those terms when they appear in product names/descriptions/slugs; do not auto-transliterate queries without tested relevance. Consider a reviewed synonym/keyword field in a future phase if analytics shows need, not in initial schema.
- Category, size, colour, availability, and sort labels are localized UI; underlying codes/IDs remain language-neutral.
- Product and category names in filter chips come from active translation (or English fallback).
- Currency/price range inputs format locale-aware, but numeric filter semantics remain consistent.
- Search/filters preserve selected language URL and state during switch.

---

## 10. WhatsApp, notifications, and form messages

### 10.1 Message template structure

Store templates in versioned message-catalogue code, not ad hoc strings inside buttons. Variables are validated/allowed; always encode with `encodeURIComponent`.

English product enquiry template (deterministic structure, names/values from real product data):

```text
Hello PURUSHOTTAM VASTRALAYA & DRESSES, I'm interested in "{productName}"{skuSegment}.
{optionsSegment}Could you please share its availability and store details?
{productUrl}
```

Hindi product enquiry template:

```text
नमस्ते PURUSHOTTAM VASTRALAYA & DRESSES, मुझे "{productName}" के बारे में जानकारी चाहिए{skuSegment}।
{optionsSegment}क्या आप इसकी उपलब्धता और स्टोर की जानकारी दे सकते हैं?
{productUrl}
```

- `{skuSegment}` only appears when SKU is verified/configured (` (SKU: ...)` or Hindi equivalent), otherwise omitted cleanly.
- `{optionsSegment}` only includes selected variant options that exist; e.g., English `Size: M; Colour: Maroon.` / Hindi `साइज़: M; रंग: मैरून।` Use translated option display labels; do not claim stock.
- General enquiry template: greet, say interested in exploring the collection and ask for assistance/store details; no invented product.
- Store visit template only if location info verified; otherwise ask for store details.
- URL uses current locale canonical product URL; no admin/preview links.
- No price in default message unless business explicitly configures a verified price mention (D-06). Safer default: no price to avoid stale screenshot/quoted mismatch.
- Exact Hindi phrasing is subject to professional reviewer sign-off (D-10), but must retain meaning, no machine-only publishing.

### 10.2 Message length and encoding

- Keep templates short enough for `wa.me` URL limits; product names could be long. Truncate only display-safe copy? Better allow long name up to reasonable product-name admin limit, test URL length; use product URL so recipient/store sees full record.
- Encode newlines/spaces/Devanagari with `encodeURIComponent`; never manually replace spaces only.
- Preserve Sanskrit/Devanagari punctuation correctly in generated link; test generated link on Android/iOS WhatsApp and desktop browser.
- If WhatsApp number missing/invalid, CTAs are disabled/hidden; no dead links to placeholder numbers.

### 10.3 Language changes and form state

- Message builder uses current selected locale at click time; switching language before click changes template.
- If logged as `INTENT`, store locale, selected display names, product slug and version facts; do not log full prefilled URI if it contains unnecessary data.
- Server-side confirmation/error messages for optional lead form use localized messages based on route locale; if user switches mid-form, preserve entered values and update labels/messages. Validation errors re-render in new language where feasible; values never lost.
- Email/notifications to staff can be English-first internally unless D-12 says otherwise; customer-facing on-site notices are always localized.
- If an enquiry lead has a preferred language, store locale so staff can reply appropriately where possible; do not assume every customer in India reads only one language.

---

## 11. Testing and acceptance

### Automated

- Route tests: locale prefix, root redirect to `/en/`, trailing slash, unknown locale 404.
- Language switch tests for home, category, product, search/filter query, 404 context; cookie written; refresh preserves route/locale; query preserved.
- Message catalogue key/placeholder parity `en` ↔ `hi`; ICU plural tests; no untranslated visible UI key in production build.
- Translation selection tests: EN complete, HI missing → English fallback with `contentLocale=en`; HI draft/review/stale → fallback; HI complete → Hindi; editing English marks Hindi stale appropriately.
- SEO tests: `lang`, canonical, hreflang reciprocal, `x-default`, noindex fallback, sitemap inclusion rules, no alternates to noindex pages.
- Formatting tests for price/date/number in both locales.
- WhatsApp template snapshot/length/encoding tests for English, Hindi, product with SKU, options, absent fields, long names, fallback product name.
- Admin permissions: Hindi fields editable by content staff per permission; publish validation/report accurate.

### Manual acceptance with real Hindi copy

- Native/professional Hindi reviewer checks navigation, product, filter sheet, validation/error/empty states, privacy/terms notices, and WhatsApp messages for natural tone and meaning.
- Typography review on Android Chrome, iOS Safari, desktop Chrome/Firefox/Safari for Devanagari shaping and line-height.
- Layout review at 320 px, 360 px, 390 px, 768 px, 1024 px, 1440 px; mixed Hindi + English product/SKU text; 200% zoom; long product names.
- Screen-reader check verifies Hindi UI is announced with Hindi language and English fallback spans are announced appropriately.
- Language switch on direct WhatsApp-shared product link works and preserves context.
- No layout clipped text or horizontal page scroll.

### Launch quality bar

A page is "Hindi ready" only when all required content, alt text, metadata, and functional messages are reviewed/complete. For launch, priority pages are Home, navigation/footer, Shop/category/listing chrome, Product detail, Search/empty/errors, Contact/Store, Privacy/Terms (per legal need), WhatsApp product/general messages, and 404. Any page not yet complete follows documented fallback + noindex policy and appears in the admin completeness report.

---

## 12. Open decisions

- **D-02:** approval of `अपना अंदाज़, अपनी पहचान।` supporting line; official English tagline always unchanged.
- **D-10:** named Hindi writer/reviewer, approval workflow, response time for syncing after English changes, and final customer-facing Hindi copy.
- **D-12:** whether admin interface requires full Hindi localization and for which staff roles.
- **D-13:** target market/regional hreflang strategy, domain, analytics/consent implications; digit style preference (Latin digits vs Devanagari digits) for prices/sizes should be confirmed with the Hindi reviewer and usability testing.
- **D-15:** legal requirement for Hindi Privacy Policy/Terms and jurisdiction-specific disclosures.
