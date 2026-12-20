# PURUSHOTTAM VASTRALAYA & DRESSES — Design System

**Status:** Phase 1 planning specification  
**Scope:** Customer storefront and admin dashboard.  
**Non-negotiable:** No black in website UI; English and Hindi are first-class experiences; mobile-first.

This document defines semantic design decisions. Implementation in Phase 2 should translate these into Tailwind/CSS custom properties once, not duplicate hex values in components.

Related: [Brand Guidelines](./BRAND_GUIDELINES.md), [UX Strategy](./UX_STRATEGY.md), [Animation Strategy](./ANIMATION_STRATEGY.md), [I18N Strategy](./I18N_STRATEGY.md).

---

## 1. Design principles

1. **Warm luxury, not dark luxury.** Ivory and burgundy replace black templates.
2. **Editorial rhythm.** Alternating image scales, considered negative space, and readable type create hierarchy.
3. **Product first.** Brand flourishes never obstruct photography, product details, search, or contact.
4. **Restrained signature.** Spend boldness on one hero moment and disciplined burgundy/champagne accents; keep controls quiet.
5. **Bilingual by construction.** Every component must survive longer Hindi labels and text expansion without clipping.
6. **Accessible by default.** Contrast, keyboard operation, touch size, and reduced motion are component requirements, not later fixes.
7. **Semantic tokens only.** Components reference roles such as `surface`, `text-primary`, and `action-primary`, never raw hex values.

---

## 2. Colour system

### 2.1 Core palette

| Token | Hex | Role |
|---|---|---|
| `--color-ivory` / `bg-base` | `#F8F4EA` | Primary page background, light text on burgundy |
| `--color-paper` / `surface-raised` | `#FFFDF8` | Quietly lifted forms, drawers, and editorial panels when separation is needed |
| `--color-beige` / `bg-alternate` | `#E9DFD0` | Alternating sections, secondary surfaces, disabled fills |
| `--color-burgundy` / `brand-primary` | `#702D40` | Primary action, links, emphasis headings, brand surfaces |
| `--color-champagne` / `accent` | `#D6B878` | Decorative rules, selected accents, icon detail, highlight on burgundy |
| `--color-brown` / `text-secondary` | `#765B49` | Body and secondary text on ivory/beige |
| `--color-cocoa` / `text-primary` | `#4A3035` | Strong body copy, headings where burgundy is not required |

**No black token exists.** Do not introduce `#000000`, `#111111`, `#0B0B0B`, `black`, or an equivalent charcoal. Soft warm-brown shadows are the only allowed shadows.

### 2.2 Semantic colour tokens

#### Surfaces and text

| Semantic token | Value | Notes |
|---|---|---|
| `background` | Warm Ivory | Default canvas |
| `background-alternate` | Soft Beige | Section variation only; do not stack beige cards on beige sections without boundary |
| `surface` | Warm Ivory or Warm Paper | Cards generally use spacing/rules, not a heavy shadow |
| `text-primary` | Deep Cocoa | Long-form and general copy |
| `text-brand` | Deep Burgundy | Headlines and high-emphasis text |
| `text-secondary` | Warm Brown | Supporting copy, metadata, captions |
| `text-on-brand` | Warm Ivory | Text/icons on burgundy |
| `text-on-accent` | Deep Burgundy | Text/icons on champagne gold |
| `border-subtle` | `#CDBFA9` proposed warm border | Section separators where non-text boundary is decorative |
| `border-control` | `#9B8262` proposed bronze | Inputs, selects, outline buttons; ≥3:1 on ivory |
| `focus-ring-light-bg` | Deep Burgundy | Focus indicator on ivory/beige/paper |
| `focus-ring-brand-bg` | Champagne Gold | Focus indicator on burgundy |

#### Interaction states

| State | Primary action | Secondary/outline action | Text link |
|---|---|---|---|
| Default | Burgundy `#702D40`, ivory label | Transparent/ivory, bronze border, burgundy label | Burgundy, underline available |
| Hover | `#5C2435`, ivory label | Soft Beige fill, burgundy label | `#5C2435` |
| Active/pressed | `#4C1D2B`, ivory label | Champagne tint fill, burgundy label | `#4C1D2B` |
| Focus-visible | 2 px burgundy ring, 2 px offset in page colour | Same pattern using surrounding background contrast | Same |
| Disabled | Beige fill, brown label, no hover response | Beige fill/brown text, `aria-disabled` | Not used for unavailable navigation; use plain text |

Do not create interaction states through opacity on text. Use defined tokens so contrast remains predictable. Disabled controls must still be identifiable and are exempted from normal contrast rules but use accessible labels and explanations where needed.

#### Status colours

| Meaning | Foreground/icon | Suggested supporting fill | Rule |
|---|---|---|---|
| Success / confirmed | `#4F674E` | Ivory or pale warm sage after contrast test | Always pair with text/icon |
| Error / destructive | `#9A3B36` | Ivory or pale warm blush after contrast test | Name the problem and fix inline |
| Warning / attention | `#8A5A44` | Ivory or pale warm sand after contrast test | Never colour alone |
| Information | Deep Burgundy | Ivory | Use plain language |

Do not use champagne gold for error/warning states. Availability badges must include a text label ("Available", "Check availability", "Out of stock") and must not imply verified quantity unless inventory is live.

### 2.3 Contrast verification

Verified WCAG relative-luminance ratios for key colour pairs:

| Foreground | Background | Ratio | Permitted use |
|---|---|---:|---|
| `#702D40` | `#F8F4EA` | 8.94:1 | Any text size; links; focus |
| `#F8F4EA` | `#702D40` | 8.94:1 | Any text/icon on primary |
| `#765B49` | `#F8F4EA` | 5.69:1 | Body text AA |
| `#765B49` | `#E9DFD0` | 4.74:1 | Body text AA on alternate surface |
| `#4A3035` | `#F8F4EA` | 10.83:1 | Any text |
| `#4A3035` | `#E9DFD0` | 9.02:1 | Any text |
| `#702D40` | `#D6B878` | 5.14:1 | Text/icon on gold accent |
| `#D6B878` | `#702D40` | 5.14:1 | Decorative/accent text on burgundy |
| `#8A5A44` | `#F8F4EA` | 5.27:1 | Warning text or neutral strong border |
| `#4F674E` | `#F8F4EA` | 5.65:1 | Success text |
| `#9A3B36` | `#F8F4EA` | 6.26:1 | Error text |
| `#9B8262` | `#F8F4EA` | 3.32:1 | Control boundary, not text |
| `#D6B878` | `#F8F4EA` | 1.74:1 | **Decorative only — never informative text or sole control boundary** |
| `#F8F4EA` | `#D6B878` | 1.74:1 | **Not permitted for text** |

Any new pair must be measured before use. Contrast applies to icons carrying meaning as well as text, normally at 3:1; normal text requires 4.5:1. Large text may use 3:1 only where it genuinely meets the large-text definition.

### 2.4 Background and photographic overlays

- Do not use dark mode in Phase 1. The site is intentionally light.
- On photography, overlays use burgundy or a warm brown-to-burgundy gradient at the minimum opacity needed to reach 4.5:1 text contrast across the entire text area. Test against actual photos, not average colour.
- Do not place champagne text directly on mixed imagery; use a controlled burgundy block where text must remain readable.
- Avoid glass blur as a default. If a functional overlay (e.g., mobile modal backdrop) needs separation, use a warm burgundy translucent layer, not black.

---

## 3. Typography

### 3.1 Typefaces

| Usage | Family | Weights |
|---|---|---|
| English display/headings | Playfair Display | 500, 600; italic 500 only where editorially appropriate |
| English UI/body | DM Sans | 400, 500, 600 |
| Hindi display/headings | Noto Serif Devanagari | 500, 600 |
| Hindi UI/body | Noto Sans Devanagari | 400, 500, 600 |

Fonts are self-hosted through `next/font` in Phase 2. Load only required subsets/weights for the active locale where practical. Do not fetch font CSS from a third-party CDN at runtime.

Font stacks:

- English display: `"Playfair Display", "Noto Serif Devanagari", Georgia, serif`
- Hindi display: `"Noto Serif Devanagari", "Playfair Display", serif`
- English body/UI: `"DM Sans", "Noto Sans Devanagari", system-ui, sans-serif`
- Hindi body/UI: `"Noto Sans Devanagari", "DM Sans", system-ui, sans-serif`

### 3.2 Type scale

Fluid `clamp()` values should be used, with generous mobile minimums.

| Token | Mobile → desktop guidance | Typical use |
|---|---|---|
| `display-xl` | 38 → 72 px, line-height 1.05 English / 1.2 Hindi | Hero editorial statement only |
| `display-lg` | 32 → 56 px, 1.1 / 1.25 | Major collection titles |
| `heading-1` | 28 → 44 px, 1.15 / 1.3 | Page title |
| `heading-2` | 24 → 34 px, 1.2 / 1.35 | Section heading |
| `heading-3` | 20 → 24 px, 1.25 / 1.4 | Card/story subheading |
| `body-lg` | 17 → 19 px, 1.55 English / 1.7 Hindi | Introduction, hero support |
| `body` | 16 px minimum, 1.55 English / 1.7 Hindi | General copy |
| `body-sm` | 14 px minimum, 1.5 / 1.7 | Metadata, compact UI only |
| `label` | 14–16 px, 1.4 | Forms, buttons, chips |
| `price` | 16–20 px, tabular numerals where available | Price and compare-at price |

Rules:

- Never set body copy below 16 px on mobile.
- Long-form paragraphs max out around 65–72 English characters; Hindi may use a similar measure but with looser line height.
- Avoid `text-transform: uppercase` in Hindi. Avoid it for sentences in English too; the official tagline casing is controlled by the brand.
- Do not use negative letter spacing on Devanagari.
- Avoid justified text.
- Do not place Hindi text inside fixed-height controls or cards.
- Numerical labels, sizes, and prices use tabular numerals when this improves scanning, while preserving locale formatting.

### 3.3 Hindi typography requirements

- Explicit `lang="hi"` on Hindi document/content regions enables correct shaping and font fallback.
- Use a minimum body line-height of about 1.7; headings are more open than English serif headings.
- Allow words and labels to wrap; avoid `white-space: nowrap` except for genuinely atomic items like a short price token.
- Check ₹/INR formatting and Devanagari punctuation with actual copy, not pseudo-localization alone.
- Test at 320 px width and 200% zoom with the longest real category labels and product names.
- Never clip descenders or matras with `overflow: hidden` on a fixed-height text box.
- Keep font fallback installed locally rather than relying on a system that may have no Devanagari font.

---

## 4. Layout, spacing, and shape

### 4.1 Spacing

Use a 4 px base scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`.

- Section vertical padding: 48–64 px mobile, 72–96 px tablet, 96–128 px desktop; dense catalogue toolbars use smaller spacing.
- Inline icon-to-label gap: 8–12 px.
- Form field vertical gap: 16–24 px.
- Minimum touch target: 44 × 44 CSS px, with at least 8 px between adjacent targets.
- Cards do not all need padding boxes. Product imagery, captions, and actions may sit directly on the page canvas.

### 4.2 Grid and containers

| Breakpoint | Viewport | Columns | Container/gutter |
|---|---|---|---|
| Small | 0–599 px | 4 | 20 px gutters |
| Medium | 600–767 px | 6 | 24 px gutters |
| Tablet | 768–1023 px | 8 | 32 px gutters |
| Desktop | 1024–1439 px | 12 | 40 px gutters, max content 1320 px |
| Wide | 1440+ px | 12 | 48 px gutters, max content 1320 px unless media is intentionally full-bleed |

Building mobile-first is mandatory. Desktop asymmetry must degrade into a clear reading order on mobile, never hidden duplication or reordered focus traps.

### 4.3 Shape and borders

- Primary expression is rectangular with crisp edges or a subtle 2–4 px radius on controls and editorial media.
- Avoid applying the same large pill/rounded-card radius to every surface.
- Pills are reserved for chips, filter tokens, and small status badges where their shape communicates interactivity or category.
- Hairline rules use champagne or warm border tokens where decorative, bronze where they convey a control boundary.
- Avoid heavy drop shadows. Use spacing, warm borders, and background shifts first.

### 4.4 Elevation

| Level | Use | Treatment |
|---|---|---|
| 0 | Most page content | No shadow |
| 1 | Sticky header after scroll, raised small control | Warm brown shadow at low alpha, subtle bottom hairline |
| 2 | Drawer, popover, modal | Ivory/paper surface, warm brown shadow, burgundy translucent backdrop |
| 3 | Toast/urgent feedback | Paper surface, burgundy rule/icon; no black |

Shadows always use warm brown/cocoa RGB (for example `rgba(74, 48, 53, 0.10)`), never black RGB.

---

## 5. Component standards

### 5.1 Buttons and links

| Variant | Surface | Label | Use |
|---|---|---|---|
| Primary | Burgundy | Ivory | Main action per view: enquire, apply filters, sign in |
| Secondary | Transparent/ivory with bronze border | Burgundy | Supporting actions such as view details |
| Quiet | Transparent | Burgundy with underline on hover/focus | Lower emphasis actions |
| Gold accent | Champagne | Burgundy | Rare promotional/editorial CTA with verified contrast and no more than one per section |
| Destructive | Error tone `#9A3B36` | Ivory | Admin delete/archive confirmation only |

Rules:

- Minimum height 44 px; wide enough for the longest Hindi label.
- Loading state preserves width, shows a spinner plus accessible status text, and blocks duplicate submission.
- Icon-only buttons require an accessible name and tooltip where meaning is not universally understood.
- Visible focus must never be removed.
- Links inside body copy remain underlined by default or on hover/focus with a non-colour distinction.

### 5.2 Forms and inputs

- Visible persistent labels above fields; placeholders are examples only, never labels.
- 44 px minimum control height; comfortable 48 px preferred on mobile.
- Border uses `border-control`; focus uses burgundy ring with offset; error uses icon/border/text together.
- Validation messages appear next to the field and in an error summary when multiple errors occur.
- Preserve entered values after errors. Never reset a product form on a recoverable validation failure.
- Required/optional status is stated in text.
- Autocomplete and input modes are set appropriately (`tel`, `email`, numeric where relevant).
- Number inputs for stock/price must support paste and keyboard entry; price display formatting must not make editing ambiguous.

### 5.3 Navigation and language switcher

- Desktop header contains logo, primary navigation, search, language switcher, wishlist, and WhatsApp/contact route without crowding.
- Language switcher is a visible text control with a clear current-state indicator and an accessible name (for example, "Language: English"). It must not be icon-only.
- Options: **English** and **हिंदी**. In compact mobile view, labels remain explicit; do not use only flag icons.
- Mobile menu is a full-height ivory/paper drawer with scroll lock handled accessibly, clear close action, focus return, and 44 px targets.
- Browser controls are not mimicked; language choice uses links/buttons with correct semantics.

### 5.4 Product cards

- Image area with fixed aspect ratio to prevent layout shift; neutral Warm Beige placeholder while loading.
- Product title, price state, optional compare-at price, available colour swatches with names in accessible text, and optional quick wishlist action.
- Wishlist and share actions must not sit over critical product details on mobile.
- Hover can reveal a second image/slight depth on fine-pointer devices; touch devices always receive the full base card.
- Text is not baked into images. Alt text comes from approved localized media metadata.
- Whole-card click targets must not conflict with nested buttons; use one primary link with independent labelled actions layered correctly.

### 5.5 Badges, chips, and availability

- "New", "Trending", "Featured", "Available", "Check availability", and "Out of stock" are text tokens, not colour-only dots.
- Gold is not used for stock status.
- Filter chips show selected state with text, border/fill, and `aria-pressed` or equivalent.
- Remove-filter controls have accessible names ("Remove size M filter").

### 5.6 Modals, drawers, and popovers

- Built on accessible primitives in Phase 2; focus trapped inside modal dialogs, Esc closes where appropriate, focus returns to trigger.
- Mobile filter sheet has a visible heading, apply/reset commands, and result count. Do not apply filters invisibly on a hidden layer.
- Use ivory/paper surfaces and burgundy backdrops; never black overlays.
- Page scroll remains stable; reserve scrollbar width when locking.

### 5.7 Tables and admin UI

- Admin uses the same palette and type system, with higher information density.
- Tables are keyboard accessible; horizontal overflow is contained in a labelled scroll region on small screens, or rows become cards where appropriate.
- Bulk actions show selected count and require confirmation for destructive/archive operations.
- Side-by-side translation fields identify language with explicit labels, not flags.
- Missing translations are flagged with text plus icon, not colour alone.

---

## 6. Iconography and imagery

- Use one approved outline icon set (Lucide is a suitable default) with consistent 1.5–2 px strokes; custom brand icons (WhatsApp) use official, licence-compliant vector artwork.
- No emojis as UI icons.
- Decorative icons are hidden from assistive technology; meaningful icon-only controls have accessible names.
- Product imagery aspect ratios should be set by context: portrait for apparel, square where product shape requires, and consistent within a grid row.
- Keep media colour faithful to the garment. Champagne/ivory filters should not wash out product colours.
- Alt text describes the product/view truthfully in the active language; purely decorative art uses empty alt.

---

## 7. Motion tokens

Detailed effects and fallbacks are in [ANIMATION_STRATEGY.md](./ANIMATION_STRATEGY.md).

| Token | Duration | Use |
|---|---:|---|
| `motion-fast` | 150 ms | Button and focus feedback |
| `motion-base` | 250 ms | Drawer, accordion, small fades |
| `motion-slow` | 400 ms | Editorial reveal / page continuity |
| `motion-signature` | ≤ 1200 ms once | Logo or silk hero moment, non-blocking |

Easing is calm and material: ease-out for entering, ease-in for leaving, no bouncing UI controls. Under `prefers-reduced-motion: reduce`, non-essential transforms and continuous motion are removed and content appears in its final state immediately.

---

## 8. Accessibility acceptance criteria

Target WCAG 2.2 AA for customer and admin interfaces.

- All functionality works by keyboard and touch.
- Focus indicators are clearly visible; sticky elements do not completely cover focused controls.
- Text remains readable at 200% zoom and 320 px width without loss of content or two-dimensional page scrolling (except genuine data tables/embedded media).
- Colour is never the only method to convey meaning, state, or validation.
- Forms have labels, instructions, inline errors, and status announcements.
- Modals/drawers manage focus and return it correctly.
- Images have meaningful localized alt text where informative.
- Motion respects reduced-motion preference; no flashing or auto-playing audio.
- Language is declared with `lang`; language switching updates document language.
- Loading, empty, error, offline, and session-expiry states are designed, not blank.

---

## 9. Reusable component inventory (planned)

Build these once in Phase 2+ and compose pages from them. Names are implementation guidance, not an instruction to create every component before its feature is scheduled.

| Category | Components | Shared rules |
|---|---|---|
| Primitives | `Button`, `IconButton`, `TextLink`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Field`, `FieldError`, `Chip`, `Badge`, `Dialog`, `Drawer`, `Popover`, `Tabs`, `Accordion`, `Toast`, `Tooltip`, `Skeleton`, `Breadcrumbs`, `Pagination` | Token-only colours, 44 px touch targets, visible focus, accessible names/states, no black |
| Layout and brand | `Container`, `Section`, `EditorialGrid`, `BrandLogo`, `TaglineLockup`, `AnnouncementBar`, `SiteHeader`, `DesktopNav`, `MobileMenu`, `LanguageSwitcher`, `SiteFooter`, `WhatsAppCta` | Locale-aware links, responsive lockup rules, exact tagline, no empty nav items |
| Homepage | `HeroSilk`, `CategoryMosaic`, `FeaturedCollection`, `NewArrivals`, `TrendingProducts`, `WeddingChapter`, `EditorialStory`, `BrandIntro`, `ValueProps`, `TestimonialSection`, `InstagramGallery`, `StoreVisit`, `HomepageRenderer` | Render only when data/config exists; admin-orderable; static fallback for motion |
| Catalogue | `ProductCard`, `ProductGrid`, `ProductRail`, `SearchInput`, `FilterPanel`, `FilterSheet`, `ActiveFilterChips`, `SortSelect`, `PriceDisplay`, `AvailabilityBadge`, `ColourSwatches`, `SizeSelector`, `ProductGallery`, `ZoomDialog`, `ProductVideo`, `WishlistButton`, `ShareButton`, `RecentlyViewedRail`, `EmptyState`, `ErrorState` | URL-driven state where relevant, localized data, no fake stock/price, touch alternatives |
| Admin | `AdminShell`, `AdminNav`, `DataTable`, `AdminFilterBar`, `StatusBadge`, `TranslationFields`, `TranslationStatusBadge`, `MediaUploader`, `MediaPicker`, `SortableList`, `VariantEditor`, `InventoryInput`, `FormErrorSummary`, `ConfirmDialog`, `PermissionMatrix`, `AuditTimeline`, `EnquiryStatusControl` | Density without sacrificing touch targets or Hindi field width; permission-aware actions; explicit save/error feedback |

Promote a component to `components/ui` only when it is genuinely shared; feature-specific pieces stay beside their feature. Avoid a giant drag-and-drop page builder or a third-party component kit with a conflicting visual theme.

---

## 10. Tailwind implementation contract (Phase 2)

- Define palette, typography, spacing, shadows, and breakpoints as CSS variables/theme tokens.
- Reference semantic utilities (e.g., `bg-background`, `text-text-primary`, `bg-action-primary`) in components.
- Do not scatter arbitrary hex values or write `bg-black` / `text-black`.
- Add a lint or review check rejecting prohibited dark/black tokens and raw `rgba(0,0,0,...)`.
- Keep component variants typed and finite rather than ad hoc class strings in pages.
- Document any new token in this file before adoption.
