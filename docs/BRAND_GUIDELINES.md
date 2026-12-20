# PURUSHOTTAM VASTRALAYA & DRESSES — Brand Guidelines

**Status:** Phase 1 approved planning baseline  
**Official tagline:** **WEAR YOUR OWN STYLE.**  
**Applies to:** Customer website, admin dashboard, WhatsApp handoff copy, social previews, and future brand extensions.

Related documents: [Design System](./DESIGN_SYSTEM.md), [I18N Strategy](./I18N_STRATEGY.md), [UX Strategy](./UX_STRATEGY.md).

---

## 1. Brand foundation

### 1.1 Identity

**PURUSHOTTAM VASTRALAYA & DRESSES** is a premium fashion boutique serving men, women, children, and families. Its digital home is a bilingual clothing catalogue that connects customers to a physical store through WhatsApp.

The brand should feel:

- Elegant without being distant.
- Premium without being ostentatious.
- Contemporary while remaining welcoming to every age group.
- Rooted in Indian fashion sensibility with a modern, international boutique presentation.
- Trustworthy, warm, and personal.

The initial release is catalogue-first. Nothing in the identity should imply online checkout, guaranteed stock, or invented delivery promises.

### 1.2 Brand promise

> Help every customer find clothing that feels like their own expression, with the reassurance of a real store and a real conversation.

### 1.3 Official tagline

Always reproduce the English tagline exactly:

**WEAR YOUR OWN STYLE.**

Rules:

- Keep the period.
- Keep the capitalisation when displayed as the official lockup.
- Do not rewrite it into another English slogan.
- Do not replace it with the Hindi line.
- Do not use the tagline in the body copy so often that it loses signature status.
- On the homepage hero, it is the primary brand statement.

Optional Hindi supporting copy, subject to owner approval:

**अपना अंदाज़, अपनी पहचान।**

This line is supporting copy. It may sit beneath or near the official tagline in Hindi contexts, but it is never presented as a replacement.

---

## 2. Supplied artwork assessment

The repository currently contains one reference asset:

- `assets/Golden Monogram on Ivory Silk.png`
- 1672 × 941 px, PNG with an alpha channel.
- Shows a clothes-hanger silhouette, an interlocking decorative monogram, and champagne-gold metal treatment on ivory silk.
- The transparent cut-out is a composed scene, not a standalone production lockup. Edge fringing is visible when inspected closely.

### Decision

The supplied artwork is the **authoritative visual reference**. The identity is not being redesigned. Phase 2 must prepare approved production assets from the original artwork before building brand components.

### Required production asset set

Asset filenames below are proposed conventions; they do not yet exist.

| Asset | Purpose | Required treatment |
|---|---|---|
| `logo-primary-light` | Main light-surface lockup | Approved monogram or icon with a legible PURUSHOTTAM VASTRALAYA & DRESSES wordmark |
| `logo-primary-reversed` | Burgundy or photographic surfaces | Ivory/champagne artwork with verified contrast |
| `logo-stacked` | Editorial or compact centered use | Stacked symbol and wordmark; tagline optional |
| `monogram-standalone` | Compact navigation and loading moments | The supplied hanger/monogram idea without wordmark |
| `favicon-mark` | Browser and pinned-tab use | Simplified mark readable at 16–48 px |
| `og-brand-card` | Social sharing fallback | Approved logo on an ivory and burgundy composition |
| `tagline-lockup-en` | Signature brand moments | Exact English tagline, typeset consistently |

Preferred production formats are SVG masters plus transparent PNG exports for raster fallback. An approved designer or the original artwork owner must supply clean vectors or high-resolution, cleaned transparent masters. Do not trace or reconstruct the mark by eye unless that is explicitly approved.

No supplied asset should be automatically redrawn, recoloured, or have a generator watermark added.

---

## 3. Logo anatomy and hierarchy

### 3.1 Primary identity elements

1. **Hanger silhouette:** The recognisable fashion cue. It should remain an outline/detail, not a cartoon icon.
2. **Interlocking monogram:** The distinctive brand signature.
3. **PURUSHOTTAM VASTRALAYA & DRESSES wordmark:** Plain, elegant lettering that keeps the name readable at small sizes. It must not compete with the ornamental monogram.
4. **Tagline:** Separate supporting lockup; not permanently attached at sizes where it becomes illegible.
5. **Champagne metal:** The visual signature, expressed through accents and approved artwork, not body text.

### 3.2 Colour guidance around the logo

| Background | Recommended mark treatment | Notes |
|---|---|---|
| Warm Ivory `#F8F4EA` | Burgundy wordmark and either approved burgundy mark or approved legible deep-gold mark | Thin champagne `#D6B878` on ivory fails visual contrast and must not carry the only readable information |
| Soft Beige `#E9DFD0` | Same hierarchy as ivory | Verify master contrast after export |
| Deep Burgundy `#702D40` | Ivory/champagne reversed artwork | Champagne on burgundy provides strong contrast |
| Burgundy-tinted warm photographic scrim | Ivory reversed artwork | Treat the mark as if it sits on burgundy; do not rely on unknown photo pixels |
| Complex photography | Place an ivory or burgundy contrast field behind the artwork | A gradient alone does not guarantee legibility over every image |
| Champagne gold field | Burgundy artwork | Wine-coloured mark on gold is legible; ivory/white is not |

**Never** use black logo plates, black wordmarks, black outlines, or a dark gradient that approaches black. If the supplied artwork contains transparency or dark extraction artefacts, they are source-file defects, not license to introduce dark website surfaces.

### 3.3 Clear space

Define clear space as **one quarter of the primary lockup's total height** on all four sides. For the standalone monogram, clear space is at least one quarter of the monogram's height.

No text, navigation, photograph edge, button, or decorative rule may enter this zone. Where the logo sits inside a header, the header must have at least this padding logically, even if the visual balance uses more.

### 3.4 Minimum digital sizes

These are starting implementation limits, to be checked against approved masters and low-vision testing.

| Variant | Recommended minimum |
|---|---|
| Primary horizontal lockup | 140–160 px wide |
| Stacked lockup | 120 px wide, provided wordmark remains legible |
| Standalone detailed monogram | 32 px high |
| Simplified favicon mark | 16–32 px |
| Tagline inside lockup | Do not include below 280 px lockup width; display tagline separately instead |

At mobile widths, use the horizontal lockup if the name remains readable, or the standalone monogram paired with an accessible site name. Do not squeeze the full desktop lockup into a smaller space.

---

## 4. Backgrounds, imagery, and colour character

### 4.1 Mandatory no-black rule

Black is prohibited from the website's visual design. This includes, without exception:

- Page or section backgrounds.
- Navigation bars and mobile drawers.
- Buttons or badges.
- Cards and form surfaces.
- Headings, body copy, icons, borders, or focus rings.
- Gradients that resolve to black.
- Warm "almost black" charcoal used as a substitute.
- Black overlays/scrims on photography.
- Pure black CSS shadows.

Use Warm Ivory, Soft Beige, Deep Burgundy, Champagne Gold, Warm Brown, and Deep Cocoa as defined in the [Design System](./DESIGN_SYSTEM.md). Path or transparency data in a logo file is technical, not a reason to design black UI.

### 4.2 Photography art direction

Photography should show real clothing, real fabric, and the actual product. Acceptable treatments include:

- Warm daylight or soft indoor studio light.
- Natural skin tones with minimal filters.
- Detail shots showing weave, embroidery, drape, buttons, and stitching.
- Full-length and mid-length garment views where appropriate.
- Family and occasion imagery only when authentic and approved.

Avoid:

- Heavy black vignettes.
- Cold blue colour grading.
- Distorted bodies or garment colours.
- Unapproved stock imagery implying a real collection or store.
- Fake luxury interiors presented as the business's own store.
- Retouched imagery that materially changes product colour or design.

The actual colour of garments in photographs must remain trustworthy. Champagne, ivory, and burgundy are website dressings; they must not be painted over product colours.

### 4.3 Graphic language

The visual system borrows from:

- Folded silk and fabric edges.
- Asymmetric editorial layout.
- Fine champagne rules and restrained ornament.
- The curve of the hanger as an occasional framing motif.

It avoids:

- Generic repeated cards in identical rounded containers.
- Ornamental gold on every heading.
- Glowing gold gradients.
- Gold sparkle effects.
- Repeated all-caps eyebrow labels.
- Decorative icons that imply unprovided services.

---

## 5. Typography in the brand

Full type scale and implementation rules live in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

| Role | English | Hindi |
|---|---|---|
| Editorial display and headings | Playfair Display | Noto Serif Devanagari |
| Interface and body | DM Sans | Noto Sans Devanagari |

The serif carries editorial warmth and premium character. The sans serif carries clear navigation, prices, controls, and product details. Hindi is never treated as a secondary-styled afterthought: it gets a complete Devanagari typographic system.

The official tagline may use the editorial typeface with exact casing. Interface labels generally use sentence case and readable sentence-style wording rather than ornamental capitals.

---

## 6. Voice and copy

### 6.1 Voice attributes

- **Warm:** Sounds like a helpful boutique team member, not a luxury gatekeeper.
- **Clear:** Says what is known and does not imply what has not been confirmed.
- **Graceful:** Avoids hype, pressure, and exaggerated promises.
- **Personal:** Invites a conversation on WhatsApp without pretending to be an automated stylist.
- **Inclusive:** Speaks naturally to men, women, children, and families without stereotypes.

### 6.2 Writing rules

- Name actions by their outcome: "Enquire on WhatsApp", "View product", "Try another search".
- Say "Check availability on WhatsApp" rather than "Buy now" or "In stock" when live stock is not confirmed.
- Never invent prices, discounts, stock counts, delivery times, store awards, or customer reviews.
- Avoid fake urgency: no "Only 2 left" unless that figure comes from verified inventory.
- Mention the physical store only with owner-verified information.
- Keep product copy factual and sensorial without inventing fabric composition or craft history.

### 6.3 Bilingual voice

English is the default language. Hindi copy should sound natural and respectful, not like a word-for-word translation. Product names, collection names, and calls to action must be professionally reviewed. Machine translation is a drafting aid at most and never the sole source of published customer content.

Useful tone examples:

| Context | English direction | Hindi direction |
|---|---|---|
| Primary catalogue action | Explore the collection | कलेक्शन देखें |
| Product action | Enquire on WhatsApp | WhatsApp पर पूछें |
| Missing search results | No products matched. Try a broader search or browse the collection. | कोई प्रोडक्ट नहीं मिला। खोज को थोड़ा व्यापक करें या कलेक्शन देखें। |
| Unavailable product | This product is not available to view right now. | यह प्रोडक्ट अभी उपलब्ध नहीं है। |

Final Hindi interface strings are maintained in the message catalogue and reviewed under the process in [I18N_STRATEGY.md](./I18N_STRATEGY.md).

---

## 7. Logo misuse and application checklist

Reject any implementation that:

- Stretches, skews, rotates, or crops the mark.
- Adds shadows, bevels, glows, or black outlines not in the approved master.
- Places the wordmark on an uncontrolled photograph without contrast protection.
- Re-types the wordmark in a random font when an approved wordmark exists.
- Alters the hanger or monogram structure.
- Adds a third-party generator watermark or stock badge.
- Uses the tagline with different words, punctuation, or an all-lowercase replacement.
- Uses the detailed artwork as a tiny 16 px favicon without a simplified approved mark.
- Places the logo in a black header or dark template to imitate luxury.

Before publishing any logo placement, verify:

1. Approved source variant is used.
2. Clear space is intact.
3. Contrast is legible.
4. Tagline, if present, is exact.
5. Mobile rendering remains legible.
6. Alternative text is provided: `PURUSHOTTAM VASTRALAYA & DRESSES` for the logo link; hide purely decorative duplicate marks from assistive technology.

---

## 8. Asset governance and open decisions

### Rules

- Store original supplied artwork unmodified in `assets/`.
- Store production-approved masters and exports under a future `public/brand/` directory during Phase 2.
- Record who approved each master and variant.
- Do not replace brand assets from generated images without owner approval.
- Social preview images must use approved logos and real store/product imagery.

### Pending owner input

- Final wordmark design and lockup hierarchy from the original designer or owner.
- Approved clean SVG/transparent masters.
- Approval of simplified favicon treatment, since it may simplify fine monogram details without changing the brand idea.
- Approval of the optional Hindi supporting line.
- Exact spelling/capitalisation conventions for the wordmark beyond the brand name `PURUSHOTTAM VASTRALAYA & DRESSES`.

Tracked centrally in [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) as D-01 and D-02.
