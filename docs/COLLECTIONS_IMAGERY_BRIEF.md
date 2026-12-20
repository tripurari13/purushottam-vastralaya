# Collections — Category-Specific Imagery Brief (Phase 4)

Seven editorial images were planned for the `/en/collections/` and `/hi/collections/` page but
could not be generated in-session because the platform image service returned
`Invalid credential` for every image model. The page currently works with existing local
photographs. This brief lists exactly which images are missing, what they should show, ready-to-use
prompts and where each one is wired in once supplied.

## 1. File specification (all seven images)

| Property | Requirement |
| --- | --- |
| Folder | `public/images/collections/` |
| Format | `.jpg` (JPEG) preferred; `.png` / `.webp` also accepted |
| Aspect ratio | **4:5 portrait** (e.g. 900 × 1125 px, 1080 × 1350 px or 1024 × 1280 px) |
| File size | Ideally under ~300 KB after compression (I can resize/compress for you) |
| Colour direction | Warm palette only — ivory, paper, champagne, beige, brown, cocoa, burgundy. No cold blues, no pure black backgrounds. |
| Style | Photorealistic Indian boutique editorial / lookbook. Soft natural light, gentle film-like grain, shallow depth of field. |
| Avoid | Any text, letters, logos, brand tags, watermarks, distorted hands/faces, plastic skin, heavy HDR, oversaturated colours |

## 2. The seven images, drop-in filenames and wiring

Save each image with the **exact filename** below. When the files are present, the page will be
updated as described in the last column.

| # | Filename | Used for | Wiring when supplied |
| --- | --- | --- | --- |
| 1 | `women-readymade.jpg` | Women's 02 — Readymade Ethnic Wear | Replaces `cat-stoles.jpg` as the section portrait; alt text updated (EN + HI). |
| 2 | `men-casual.jpg` | Men's 02 — Western & Casual Wear | Replaces `store-shelves.jpg` as the section portrait; alt text updated (EN + HI). |
| 3 | `men-formal.jpg` | Men's 03 — Formal Wear | Replaces `store-interior.jpg` as the section portrait; alt text updated (EN + HI). |
| 4 | `kids-casual.jpg` | Kids' 02 — Daily & Casual Wear | Adds a portrait composition to the warm beige panel (replacing the typographic-only layout). |
| 5 | `fabrics-embroidery.jpg` | Fabrics & Vastralaya — Fabric library | Added as an overlapping detail card beside the `collection-fabrics.jpg` shelves portrait. |
| 6 | `winter-knitwear.jpg` | Winter Wear & Accessories | Added as an overlapping detail card beside the main winter portrait. |
| 7 | `winter-shawl.jpg` | Winter Wear & Accessories | Replaces `collection-winter.jpg` as the main winter portrait (also used in the showcase preview); alt text updated (EN + HI). |

> Note: `public/images/collections/` does not exist yet; create it when adding the files.
> If you prefer different filenames or formats, tell me and I will wire them.

## 3. Ready-to-use prompts

Each prompt assumes a **4:5 vertical** output, **1K–2K** resolution, and the model's standard
photorealistic/editorial setting. Append the shared negative prompt below where the tool supports
negative prompts.

**Shared negative prompt**

```text
text, letters, typography, watermark, logo, brand label, signature, extra fingers, deformed hands, plastic skin, airbrushed face, oversaturated colours, cold blue tone, pure black background, neon, heavy HDR, collage, split frame
```

---

### 1) `women-readymade.jpg` — Readymade Ethnic Wear

```text
Editorial Indian fashion catalogue photograph of an Indian woman in her late twenties wearing an elegant deep burgundy Anarkali suit with delicate gold thread embroidery and a sheer champagne dupatta draped over one shoulder, standing gracefully in three-quarter view against a warm ivory plaster wall with a soft arch shadow, gentle natural window light from the left, warm palette of ivory, champagne, beige and burgundy, soft film-like grain, shallow depth of field, calm confident expression, vertical 4:5 portrait composition, photorealistic premium Indian boutique lookbook, no text, no logos, no watermarks
```

### 2) `men-casual.jpg` — Western & Casual Wear

```text
Editorial Indian fashion catalogue photograph of an Indian man in his late twenties wearing a warm ivory linen mandarin-collar casual shirt with sleeves lightly rolled and tailored cocoa-brown chinos, relaxed natural stance with one hand in his pocket near a textured beige plaster wall, soft diffused window light, warm earthy palette of ivory, champagne, beige and cocoa, gentle film-like grain, shallow depth of field, easy approachable expression, vertical 4:5 portrait composition, photorealistic premium Indian boutique lookbook, no text, no logos, no watermarks
```

### 3) `men-formal.jpg` — Formal Wear

```text
Editorial Indian fashion catalogue photograph of an Indian man in his early thirties wearing a sharply tailored rich cocoa-brown two-piece suit over a crisp ivory shirt with no tie and a subtle champagne pocket square, standing confidently in a warm elegant boutique interior with wooden garment rails softly blurred behind him, warm golden interior light, palette of cocoa, beige, ivory and champagne, gentle film-like grain, shallow depth of field, vertical 4:5 portrait composition, photorealistic premium Indian boutique lookbook, no text, no logos, no watermarks
```

### 4) `kids-casual.jpg` — Daily & Casual Wear

```text
Editorial Indian fashion catalogue photograph of two happy Indian siblings, a boy around seven in an ivory cotton henley T-shirt and warm brown shorts, and a girl around six in a soft cream cotton dress with a small burgundy floral print and a knitted beige cardigan, standing together and laughing naturally against a warm sunlit beige wall, soft natural window light, warm palette of ivory, champagne, beige and burgundy, gentle film-like grain, shallow depth of field, natural skin tones, vertical 4:5 portrait composition, photorealistic premium Indian boutique lookbook, no text, no logos, no watermarks
```

### 5) `fabrics-embroidery.jpg` — Embroidered Fabric (detail)

```text
Close-up editorial still life photograph of luxurious Indian embroidered fabric in deep burgundy with intricate gold zari and champagne thread floral embroidery, soft flowing silk folds catching warm side light, rich texture and subtle sheen, warm palette of burgundy, champagne, ivory and gold, gentle film-like grain, shallow depth of field, vertical 4:5 portrait composition, photorealistic premium textile catalogue, no text, no logos, no watermarks
```

### 6) `winter-knitwear.jpg` — Winter Knitwear (detail)

```text
Editorial Indian fashion catalogue photograph of an Indian woman in her late twenties wearing a cosy ivory cable-knit sweater with a soft champagne woven shawl draped around her shoulders, holding a warm cup with both hands near a sunlit window in a warm beige interior, soft winter morning light, warm palette of ivory, champagne, beige and brown, gentle film-like grain, shallow depth of field, serene expression, vertical 4:5 portrait composition, photorealistic premium Indian boutique lookbook, no text, no logos, no watermarks
```

### 7) `winter-shawl.jpg` — Woven Shawl (main portrait)

```text
Editorial Indian fashion catalogue photograph of an Indian woman in her thirties draped in a rich burgundy and champagne-gold woven shawl with an intricate traditional paisley border, turning slightly toward the camera with a calm smile, standing on a warm ochre veranda with soft golden-hour light and softly blurred beige architecture behind her, warm palette of burgundy, champagne, beige and brown, gentle film-like grain, shallow depth of field, vertical 4:5 portrait composition, photorealistic premium Indian boutique lookbook, no text, no logos, no watermarks
```

## 4. Where to generate

1. **In OpenCode (preferred):** reconnect the **OpenCode** provider in the TUI with `/connect` and
   sign in to your OpenCode account (or set a valid `OPENCODE_API_KEY` for the OpenCode server),
   then ask me to generate the seven images — they will be saved straight into
   `public/images/collections/` and wired in.
2. **Any external AI image tool** (ChatGPT / GPT Image, Google Gemini / Imagen, Midjourney with
   `--ar 4:5`, Adobe Firefly, Ideogram, etc.) using the prompts above. Save with the exact
   filenames.
3. **Royalty-free stock** (Pexels, Unsplash, Pixabay) with an appropriate licence — search terms:
   "Indian woman Anarkali suit", "Indian man casual linen shirt", "Indian man brown suit",
   "Indian kids ethnic casual", "gold zari embroidery fabric close-up", "cream knit sweater shawl
   woman", "Indian woman pashto shawl / pashmina shawl". Avoid images with visible watermarks or
   brand logos and check the licence terms.
4. **The store's own photographs** — the most authentic option for a real catalogue: shoot the
   actual category garments in vertical 4:5 with natural light and warm neutral backgrounds.

## 5. After the files are added

Tell me the filenames (or just confirm they match the table) and I will:

- update `src/components/collections/WomenCollectionSection.tsx`, `MenCollectionSection.tsx`,
  `KidsCollectionSection.tsx`, `FabricsCollectionSection.tsx` and `WinterCollectionSection.tsx`;
- add matching English and Hindi alt text in each component;
- resize/compress if needed and run `npm run type-check`, `npm run lint` and one `npm run build`.
