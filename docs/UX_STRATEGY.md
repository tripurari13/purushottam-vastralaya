# PURUSHOTTAM VASTRALAYA & DRESSES — UX Strategy

**Status:** Phase 1 planning specification  
**Design concept:** The Ivory Drape  
**Primary mode:** Mobile-first responsive web  
**Languages:** English (default) and Hindi  
**Commercial mode:** Catalogue and WhatsApp enquiry; no checkout.

Related: [Brand Guidelines](./BRAND_GUIDELINES.md), [Design System](./DESIGN_SYSTEM.md), [Website Sitemap](./WEBSITE_SITEMAP.md), [I18N Strategy](./I18N_STRATEGY.md), [Animation Strategy](./ANIMATION_STRATEGY.md).

---

## 1. Experience goals

A visitor should be able to answer three questions quickly:

1. *Does PURUSHOTTAM VASTRALAYA & DRESSES have something for me or my family?*
2. *Can I see useful product information and trust what I am viewing?*
3. *How do I ask the store about this item without friction?*

Success is not measured by time on page alone. It is measured by qualified product views, searches, wishlist saves, language switches that work, and WhatsApp handoffs that include useful context.

### Audience considerations

- Men, women, children, and families across age groups.
- Customers may browse on mid-range Android phones with intermittent data.
- Some visitors prefer Hindi; others prefer English. Neither should feel like a translation afterthought.
- Customers may arrive from WhatsApp, Instagram, search, or a shared product link.
- Admin users are the owner and family/shop staff, often on mobile, and may not be technical.

Do not infer age, gender, or spending power from a user or restrict navigation by assumed identity.

---

## 2. Core journeys

### 2.1 First-time discovery

Landing on home → understand the store and its range → choose a category/collection → view product → start WhatsApp enquiry. The hero and first category section must establish the offering without requiring carousel interaction.

### 2.2 Direct product arrival

Shared `/en/product/slug/` or `/hi/product/slug/` link → product photos, price/availability facts as configured → choose size/colour if relevant → enquire on WhatsApp. Do not trap direct arrivals in an app-install prompt, mandatory language screen, or heavy intro animation.

### 2.3 Search and filtered discovery

Search or Shop → refine by category/collection/size/colour/price where supported → broad enough results or a useful empty state → product. Filter state should be visible, removable, and understandable in the selected language.

### 2.4 Bilingual switch

Reading any page in English → choose हिंदी from header/mobile drawer → arrive at corresponding Hindi URL with same page context and query state → preference remembered after refresh. If product content is not professionally translated, English fallback is clearly and accessibly marked per policy rather than mixing invisible languages.

### 2.5 Returning visitor

Return to site → preference and wishlist/recently viewed on the same device remain available (subject to browser storage) → continue product exploration. No account is required in Phase 1.

### 2.6 Store visit / contact

Contact or Store Location → verified address, hours, map link, phone/WhatsApp → customer chooses contact method. Never display invented location details.

### 2.7 Staff catalogue update

Staff signs in on phone/desktop → opens assigned product → updates stock/photo/Hindi field within permission → sees clear save confirmation and translation status → owner can review audit log.

---

## 3. Homepage strategy

Every section earns its place. The 18 requested elements are grouped into editorial chapters so they do not become a sequence of equally weighted boxes.

| # | Section | Purpose and content | Display/behaviour |
|---:|---|---|---|
| 1 | Announcement bar | One verified store update: hours, festive note, or shipping/visit info | Dismissible on mobile, not auto-rotating; no unverified offer |
| 2 | Premium navigation | Logo, core destinations, search, language, wishlist, WhatsApp/contact | Sticky on desktop after sensible scroll point; ivory surface, no black bar |
| 3 | Language switcher | Visible English/हिंदी control | Lives in header and mobile menu; keeps current page/query |
| 4 | Cinematic hero | Brand image, PURUSHOTTAM VASTRALAYA & DRESSES mark/context, exact tagline, primary catalogue CTA and secondary WhatsApp/visit action | One clear composition; image loads as priority; static on constrained devices |
| 5 | Brand tagline | **WEAR YOUR OWN STYLE.** | Exact featured expression in hero; optional approved Hindi supporting line nearby |
| 6 | Shop by category | Real published categories in a browseable editorial mosaic/swatch layout | Hide unavailable categories; max 6–8 visible with "View all" |
| 7 | Featured collections | Curated collections supported by real imagery/inventory | One lead collection (larger) plus secondary collections; omit entirely if none |
| 8 | New arrivals | Recent published products in a clean scan-able grid | 4–8 products; link to full page; based on real publication/new-arrivals rule |
| 9 | Trending products | Manually curated products, not fabricated popularity data | Render only when a curated collection is published |
| 10 | Wedding and occasion collections | Editorial story linking to occasion collections/products | Burgundy/ivory feature chapter; omit when not stocked/approved |
| 11 | Editorial fashion storytelling | Fabric, styling, occasion, or care story connected to real products | Asymmetric image/type composition; avoid generic blog filler |
| 12 | Brand introduction | Who PURUSHOTTAM VASTRALAYA & DRESSES is and what the catalogue offers | Short, verified, human; no invented heritage |
| 13 | Why choose Purushottam Vastralaya & Dresses? | Concrete visit/enquiry benefits: in-person guidance, family range, WhatsApp assistance | Only claims owner confirms; combine with brand intro when brief |
| 14 | Customer testimonials | Verified customer quotes with permission | No invented reviews/ratings/names; hide until approved |
| 15 | Instagram gallery | Selected approved posts/images linking to real account/posts | Manual curated gallery first; hide until account/URLs supplied |
| 16 | Physical store introduction | Warm invitation to visit with verified store info | Photograph only if real or clearly illustrative; no fake storefront |
| 17 | WhatsApp contact | Explain how to ask about an item or visit | Opens WhatsApp with language-correct general message; number pending |
| 18 | Premium footer | Complete navigation, contact, policies, language switcher, tagline | Calm ivory/burgundy closing chapter |

### Homepage narrative

1. **Arrival:** announcement → navigation → hero statement.
2. **Orient:** categories → featured collections.
3. **Discover:** new arrivals → curated trending.
4. **Aspire:** wedding/occasion editorial and storytelling.
5. **Trust:** brand introduction, reasons to choose, verified social proof.
6. **Connect:** Instagram if real → physical store → WhatsApp → footer.

Admin can reorder, schedule, and hide modules. Empty optional modules are omitted, not filled with placeholders visible to customers.

---

## 4. Responsive wireframes

### 4.1 Desktop (approximately 1280–1440 px)

```text
+--------------------------------------------------------------------------+
| Announcement bar — single centred line, optional dismiss                |
+--------------------------------------------------------------------------+
| [PURUSHOTTAM VASTRALAYA & DRESSES]      Shop  Collections  New  Lookbook  About   EN|हिंदी  [Search] [Wishlist] [WhatsApp] |
+--------------------------------------------------------------------------+
| HERO: 5-col editorial text          | 7-col silk/product visual         |
| PURUSHOTTAM VASTRALAYA & DRESSES                     |  priority poster/image            |
| WEAR YOUR OWN STYLE.                |  optional refined silk enhancement |
| [Explore collection] [Enquire]      |                                   |
| optional Hindi supporting line      |                                   |
+--------------------------------------------------------------------------+
| SHOP BY CATEGORY — asymmetric editorial mosaic, real images      [View all] |
| [large 6-col]        [3-col] [3-col]                                        |
|                      [ 3-col ] [3-col]                                      |
+--------------------------------------------------------------------------+
| FEATURED COLLECTIONS — lead story 7-col visual / 5-col copy                 |
+--------------------------------------------------------------------------+
| NEW ARRIVALS — 4 product columns, honest price/availability text  [View all]|
+--------------------------------------------------------------------------+
| WEDDING & OCCASION — full-bleed real editorial image + burgundy copy field   |
+--------------------------------------------------------------------------+
| TRENDING — manually curated 4 products, omitted if no curation              |
+--------------------------------------------------------------------------+
| STORY / BRAND INTRO — 6-col image + 6-col copy, quiet rules                 |
+--------------------------------------------------------------------------+
| WHY PURUSHOTTAM VASTRALAYA & DRESSES — 3 concise service truths, not icon-card repetition     |
+--------------------------------------------------------------------------+
| TESTIMONIALS (only if genuine) — 2-3 quotes with names                      |
+--------------------------------------------------------------------------+
| INSTAGRAM (only if real) — controlled image strip linking to approved posts  |
+--------------------------------------------------------------------------+
| STORE + WHATSAPP — verified details | contact actions                       |
+--------------------------------------------------------------------------+
| FOOTER — catalogue, company, contact, policies, EN/हिंदी, tagline           |
+--------------------------------------------------------------------------+
```

At 1024–1199 px reduce hero columns/gutters and keep product grids at 3–4 columns based on real card width. Never shrink body copy to force columns.

### 4.2 Tablet (approximately 768–1023 px)

```text
+--------------------------------------------------------------+
| Announcement                                                   |
| [Logo]                         [Language] [Menu] [Search]     |
+--------------------------------------------------------------+
| HERO: image below or behind controlled burgundy panel             |
| Text block stays left-aligned and unclipped                       |
+--------------------------------------------------------------+
| CATEGORIES: 2-column mosaic (no tiny captions over busy photos)   |
+--------------------------------------------------------------+
| FEATURED: stacked visual then copy, generous spacing              |
+--------------------------------------------------------------+
| NEW ARRIVALS: 3-column product grid                               |
| WEDDING: image with burgundy text strip                           |
| TRENDING: 3-column grid; omitted if absent                        |
+--------------------------------------------------------------+
| STORY: stacked alternating image/copy                             |
| WHY: 2–3 rows; TESTIMONIALS stacked                               |
| STORE + CONTACT: two clear blocks                                 |
| FOOTER: 2-column link groups                                      |
+--------------------------------------------------------------+
```

### 4.3 Mobile (approximately 360–599 px)

```text
+----------------------------------+
| Slim announcement (dismissible)  |
| [Logo/mark]   [हिंदी] [Search] [Menu] |
+----------------------------------+
| HERO: image first with warm overlay or controlled panel below     |
| PURUSHOTTAM VASTRALAYA & DRESSES                   |
| WEAR YOUR OWN STYLE.              |
| supporting copy                   |
| [Explore collection]              |
| [Enquire on WhatsApp]             |
+----------------------------------+
| CATEGORY: 2-col tiles or editorial vertical list, 44px targets     |
+----------------------------------+
| FEATURED: horizontal snap strip or stacked lead story + link       |
| (native swipe, visible next cue, no hidden content)                |
+----------------------------------+
| NEW ARRIVALS: 2-column product grid where text fits;              |
| 1-column editorial fallback if labels/cards become cramped         |
+----------------------------------+
| WEDDING STORY: image then burgundy copy panel                      |
| TRENDING: 2-col grid or horizontal snap cards, omitted if absent   |
+----------------------------------+
| STORY → WHY → TESTIMONIALS → INSTAGRAM (only if real)              |
| STORE → WHATSAPP → FOOTER accordions or stacked groups             |
+----------------------------------+
| Small safe-area-aware WhatsApp contact action (see §8.3)           |
+----------------------------------+
```

Order follows the actual visual and DOM order. Do not create separate hidden mobile copy for SEO. Test with the longest approved Hindi labels and 200% zoom.

---

## 5. Catalogue and search UX

### 5.1 Product listing

- Page heading names the current category/collection/search phrase.
- Breadcrumbs show Home → parent category → current page.
- Result count is accurate and language-formatted.
- Controls: search entry where relevant, category/collection facet, size, colour, price and availability facets only when data exists, sort select.
- Desktop: stable sidebar or top toolbar. Mobile: clear "Filter & sort" button opening an accessible sheet; applied-filter chips remain visible above results.
- URL represents the active state so Back/Forward and sharing work.
- Filtering fetches/renders without jumping to top unexpectedly; announce updated result counts to assistive technology.
- Loading skeleton matches card geometry, not a spinner replacing the entire page.
- A zero-result state explains what failed, lists active filters with individual removal and "Clear all", and offers search/browse links. Never leave a blank page.

### 5.2 Search

- Search entry available in header and mobile menu.
- On search page, query remains visible and editable; results show matched product names/descriptions in the active language (with English fallback where allowed).
- Debounce suggestions only if autocomplete is implemented; do not use client-side fuzzy magic that contradicts server results.
- Keep recent searches device-local only if useful, with clear option.
- A broad query should not silently match unrelated products; show honest zero-result guidance.

### 5.3 Sorting

Offer only meaningful sorts: featured/curated, newest, price low-to-high, price high-to-low. Price sorts are disabled or hidden if price data is unavailable for products. Default sort is explained by admin curation, not labelled "popular" without evidence.

### 5.4 Product cards

Each card includes:

- Primary product image (approved crop, fixed ratio).
- Product title.
- Price, or "Price on enquiry" only if the business confirms that policy; never invent a number.
- Optional compare-at price with clear, non-misleading original/current formatting; discount only if genuine.
- Colour swatches with accessible names and selected/hover feedback; optional secondary image.
- Availability label from verified stock status, not fake urgency.
- Wishlist toggle with pressed state and accessible product-specific name.
- Entire primary card links to product; wishlist/share are separate controls.

Do not show quick-add/cart in the catalogue-first release.

---

## 6. Product detail page UX

### 6.1 Gallery order

1. Breadcrumb and product identity.
2. Media gallery first on mobile; beside summary on desktop.
3. Product name, optional short descriptor, price/discount facts.
4. Colour selector (if multiple).
5. Size selector (if multiple) with clear availability/disabled state.
6. Primary **Enquire on WhatsApp** action and secondary wishlist/share.
7. Availability/fabric/care/description information in scannable sections.
8. Similar products, then recently viewed if useful.

### 6.2 Media and zoom

- Support multiple approved images and product video where supplied.
- Thumbnail rail/tap targets ≥44 px; keyboard arrow navigation and visible focus.
- Swipe is a convenience, never the only way to change images.
- Image zoom: click/tap opens an accessible dialog/pan-zoom view with a close button, focus return, and non-drag alternative (zoom buttons/keyboard). On touch, pinch zoom inside the viewer should not cause page pinch zoom conflicts.
- Zoom must not be hover-only. Provide explicit "Zoom image" control.
- Product video has native controls, poster image, captions if speech, no autoplay with sound, and respects reduced motion. If no video exists, omit the tab/control.
- Alt text is localized and descriptive. Decorative editorial backgrounds use empty alt.

### 6.3 Selection and availability

- Size/colour choices are grouped with fieldsets/legends or equivalent accessible group names.
- Selecting a variant updates the displayed price if a verified override exists and stock availability from that exact variant.
- Do not silently substitute a different size/colour in the WhatsApp message.
- If user has not selected a required option, explain what is needed before handoff; focus moves to the missing group.
- If a variant is out of stock, label it and do not fabricate a restock date.
- Do not show countdown timers, fake low-stock warnings, or invented "X people viewing".

### 6.4 Details and similar products

- Description uses approved bilingual content; preserve paragraphs and fabric/care facts.
- Fabric composition and care instructions appear only if supplied by the business. Missing data is omitted, not guessed.
- "Similar products" comes from same collection/category or manual relation; label honestly.
- If content is English fallback in Hindi UI, mark its language and explain fallback per [I18N_STRATEGY.md](./I18N_STRATEGY.md).

### 6.5 Price and discount rules

- Prices are shown only from the database; never hardcode example prices in components.
- Format using locale-aware number formatting and the configured currency.
- Compare-at price only appears if it is higher than current price and business confirms the strike-through reflects a real reference price.
- Discount percentage is derived from real values, not typed manually unless admin explicitly controls a campaign label.
- If price display policy is "enquiry only", every component uses consistent wording such as "Price on enquiry" and no fake zero price.

---

## 7. Wishlist, recently viewed, and sharing

### 7.1 Wishlist

- Stored on the device in `localStorage` under a namespaced versioned key; no login required in Phase 1.
- Maximum 100 product IDs/slugs with timestamps; oldest removed when limit reached, with no silent loss of active user action.
- Toggle buttons expose state via accessible pressed/selected semantics and visible label/icon change.
- Wishlist page resolves current product records; archived/unpublished products are shown as unavailable or removed with a clear explanation.
- Language switch preserves wishlist.
- Provide "Clear wishlist" with confirmation.
- Storage unavailability (private mode/quota/blocked) falls back to in-memory state and explains that saving is unavailable on this device.

### 7.2 Recently viewed

- Up to 12 unique products, most recent first, stored device-local with timestamps and visited locale.
- Only record when a product detail page is actually viewed/meaningful content rendered; do not record admin previews or bot requests.
- Exclude from search indexing and clearable by the visitor.
- Cards handle products that later become unavailable.

### 7.3 Sharing

- Use Web Share API when available with localized title and canonical URL.
- Fallback: copy-link button with success/failure feedback; if clipboard is blocked, show selectable URL.
- Share URL uses current locale and canonical product path, not admin/preview links or tracking-heavy query strings.
- Do not inject personalized or unknown price claims into share text.

---

## 8. WhatsApp enquiry UX

### 8.1 Deep-link handoff

1. Customer selects product/options and activates **Enquire on WhatsApp**.
2. Client/server validates selected variant and constructs a language-specific message using verified store number and product facts.
3. Open `https://wa.me/<verified-number>?text=<encoded-message>` in a new tab/window where browser permits; never trap the page in an iframe.
4. Record an `INTENT` event (product reference, locale, selected variant snapshot, timestamp) only as permitted by privacy policy; do not call it a sent enquiry.
5. Show a brief confirmation that WhatsApp is opening, with a manual reopen/copy fallback if popup is blocked.

The customer can edit the prefilled message in WhatsApp. The website cannot know whether they pressed Send, what they typed, or whether the store replied.

### 8.2 Message content

Include only real fields:

- Greeting in selected language.
- "I'm interested in ..." + product name as displayed (or English fallback marked if needed).
- Product URL with locale.
- Optional SKU if present.
- Selected size and colour display names.
- A question such as "Could you share availability and store details?"

Do not insert an invented price, stock assertion, offer, or delivery promise. The exact message templates are specified in [I18N_STRATEGY.md](./I18N_STRATEGY.md) and must be tested for URL length and encoding. The store WhatsApp number must come from verified settings; if absent, hide CTAs rather than linking to a placeholder.

### 8.3 Floating contact action

- Small, keyboard-reachable WhatsApp action using safe-area insets; minimum 44 px target.
- Must not obscure product CTA, pagination, filter sheet actions, cookie/legal controls, or form fields.
- On mobile product pages, prefer the in-flow primary CTA; floating action may be hidden while the in-flow CTA is on screen or inside form/modal views.
- Label "WhatsApp" or accessible "WhatsApp enquiry" always accompanies the icon where space allows; icon-only state still needs a visible tooltip/accessible name.
- No pulsing infinite animation.

### 8.4 Optional lead form (subject to D-08)

If the owner opts into saved leads beyond click intents:

- Present a short optional form (name, phone, consent) on Contact page and/or explicitly chosen product flow; do not force it before direct WhatsApp links.
- Store only fields the business needs, with purpose, retention, consent version/time, and privacy notice.
- Submission success means "received by the store", not "answered". Staff assignment/status is internal follow-up state.
- Never auto-send a WhatsApp message claiming the customer submitted something they did not.

---

## 9. Language-switch interaction UX

- Switch control shows English and हिंदी explicitly with current language visibly marked.
- On switch, resolve the equivalent URL, preserve query string and scroll intent where practical, and set locale cookie so refresh remains consistent with server HTML.
- Preserve search/filter/page state; if a route lacks an equivalent, go to the locale home or equivalent listing with an informative message rather than a 404.
- Update `<html lang>`, localized metadata, prices/dates/numbers, labels, alt text, status messages, and validation text.
- Screen reader users hear the updated page language promptly after navigation; manage focus to the main heading/page landmark on client-transition cases without causing disorientation.
- The user's choice is not overwritten by IP detection, browser language, or referral locale.

---

## 10. Admin dashboard UX

### Principles

- Mobile-friendly for quick stock checks, photo uploads, and enquiry follow-up.
- Clear navigation limited to permission-visible modules.
- No dense jargon or backend database IDs in primary labels.
- Destructive actions use plain-language confirmation and archive is preferred over delete for referenced content.

### Product editing workflow

1. **Basics:** name/description in English and Hindi with side-by-side or clearly switched panels, slug, status.
2. **Classification:** categories/collections via searchable checkboxes/chips.
3. **Media:** drag/drop and mobile photo picker, upload progress/retry, alt text, reorder, primary image, caption.
4. **Options/variants:** size/colour rows, SKU, price override, stock status/quantity, active toggle. Bulk actions limited and reversible.
5. **SEO:** localized title/description with preview and length guidance, not hard blocking at arbitrary English character counts for Hindi.
6. **Review/publish:** validation summary, translation completeness, preview link, publish/unpublish confirmation.

Autosave should not overwrite other staff edits unknowingly; use explicit save/draft plus concurrency check. Preserve unsaved input on navigation warning.

### Translation completeness

- Each content translation shows `Missing`, `Draft`, `Needs review`, or `Complete`.
- Global report lists products/categories/collections/banners missing Hindi, or marked stale after English changes.
- Admin can filter and open the exact record/field.
- Publishing workflow warns when Hindi is incomplete but does not machine-publish unreviewed copy.

### Staff safeguards

- Owner-only settings/role controls are hidden and server-denied for staff.
- Permission-denied pages explain who can grant access without exposing sensitive internals.
- Bulk import/export is not assumed in Phase 1; if added later, validated and audit logged.

---

## 11. States and feedback

Every data-driven view requires intentional states:

| State | Customer experience | Admin experience |
|---|---|---|
| Initial loading | Geometry-matching skeleton or server-rendered content; avoid flashing empty states | Table/form skeleton; page title known immediately |
| Empty catalogue | Editorial explanation and contact link; do not fake products | Guided "Add first product" action if authorized |
| No search matches | Summary, query echoed safely, removal/reset suggestions | Not applicable |
| Filtered no results | Active filter chips, clear controls, wider-search suggestions | Filtered table with reset |
| Network/server error | Warm plain-language error, retry, no stack trace | Retry and request reference; preserve form data |
| Offline/action failure | Explain action was not completed; do not claim save/upload success | Retry upload/save; queued local drafts are not assumed |
| Validation error | Inline text near field + summary; focus moves appropriately | Same |
| Missing product/unpublished | 404/410 friendly page with shop links | Admin shows archived status |
| 403 permission | Clear access message; relevant contact/owner route if appropriate | Same |
| Session expired | Re-authenticate, preserve intended internal path and draft if safe | Same |
| Successful save/enquiry | Specific past-tense confirmation ("Product published", "Enquiry received") | Same vocabulary as action |

Toast messages alone are insufficient for important errors or confirmations; pair with inline status and screen-reader live announcements.

---

## 12. Accessibility UX checklist

- Logical heading order and landmarks (`header`, `nav`, `main`, `footer`).
- Skip-to-content link at top of keyboard order.
- All controls reachable and operable by keyboard; no focus traps except managed dialogs.
- Visible focus ring on every background using approved tokens.
- 44 px touch targets and spacing.
- Text reflows at 320 px, 200% zoom, and with larger text settings; no clipping.
- Forms have persistent labels, instructions, autocomplete, and actionable errors.
- Dialogs/drawers restore focus; toasts use polite live regions unless urgent.
- Reduced motion honoured globally and per effect.
- Captions/transcripts for informational video; no audio autoplay.
- Alt text localized and meaningful; decorative images properly hidden.
- Screen-reader names for language switcher, wishlist, share, filter remove, gallery controls, and icon-only controls.
- Accessibility checks include real Hindi content, keyboard-only use, and mobile screen-reader smoke testing before launch.

---

## 13. Analytics and privacy events

Define a small event contract in Phase 2 without sending unnecessary personal data:

| Event | Useful properties |
|---|---|
| `view_home` | locale, referrer category (coarse) |
| `view_listing` | locale, page type, category/collection ID, result count |
| `search` | locale, query length/hashed query if privacy policy allows, result count |
| `apply_filter` | locale, facet names/values, result count |
| `view_product` | locale, product ID/slug, collection/category context |
| `select_variant` | product ID, option type (not customer identity) |
| `wishlist_toggle` | product ID, action |
| `language_switch` | from/to locale, page type, context preserved |
| `whatsapp_handoff` | product optional, source placement, locale, success of link-open call |
| `share_product` | method, product ID |
| `lead_submit` | only if optional form approved; no phone/name in analytics |

Do not send customer names, phone numbers, message bodies, or WhatsApp conversations to analytics. Do not describe `whatsapp_handoff` as a lead or conversation. Consent requirements for analytics are pending D-13.
