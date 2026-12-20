# PURUSHOTTAM VASTRALAYA & DRESSES — Animation and Selective 3D Strategy

**Status:** Phase 1 planning specification  
**Principle:** Motion should make the boutique feel considered, not delay shopping.  
**Phase boundary:** No animations are implemented in Phase 1.

Related: [Design System](./DESIGN_SYSTEM.md), [UX Strategy](./UX_STRATEGY.md), [Technical Architecture](./TECHNICAL_ARCHITECTURE.md), [Brand Guidelines](./BRAND_GUIDELINES.md).

---

## 1. Motion principles

1. **One signature moment.** The silk-inspired hero is the memorable expression. Everything else stays calm and useful.
2. **Content first.** Text, product information, and WhatsApp actions must remain usable while enhancements load or fail.
3. **Interaction earns motion.** Opening menus, changing gallery images, expanding filters, and confirming actions may animate because motion explains change. Sections should not continuously perform on scroll.
4. **Warm materials, not generic tech effects.** Motion should suggest silk settling, a softly unfolding cloth, or a precise boutique fitting—not neon, glass, glitch, or elastic bounce.
5. **Never dependence on hover or WebGL.** Touch users and devices without WebGL receive the complete experience.
6. **Reduced motion is a first-class path.** It is tested as a supported mode, not an afterthought.
7. **No black transitions.** Page/intro curtains, loading screens, and overlays use ivory, paper, burgundy, and champagne tints only.

### Non-negotiable accessibility behaviour

When `prefers-reduced-motion: reduce` matches:

- Skip logo reveal, silk motion, scroll-linked transforms, parallax, and animated page wipes.
- Show content immediately in its final state.
- Keep essential state-change feedback (pressed, loading, saved, error) through non-motion cues such as text, icons, borders, and instant state changes.
- Disable smoothing/scrub effects and continuous loops.

Also respect `navigator.connection.saveData` and low-memory/device hints where available to skip optional 3D, and pause animations when offscreen or the tab is hidden.

---

## 2. Tool evaluation and decision

| Tool | Strength | Cost/risk | Decision |
|---|---|---|---|
| CSS transitions/keyframes | Lightweight, native, good for hover/pressed/loading/focus | Limited complex sequencing | Default for micro-interactions and simple reveals |
| Framer Motion | React-integrated enter/exit, layout and dialog transitions, reduced-motion awareness | Adds client JS; must be kept inside client boundaries | Use for UI/dialog/page continuity where CSS is insufficient |
| GSAP + ScrollTrigger | Precise editorial timelines, scroll-linked sequencing | Extra bundle, scroll performance and pinning complexity, client JS | Optional for **one** approved editorial sequence; dynamically imported |
| Three.js + React Three Fiber | Custom material/lighting and fabric-like visual hero | Largest bundle/GPU cost, mobile/battery/context-loss/accessibility complexity | Optional progressive hero enhancement only; no catalogue-wide use |
| Video background instead of WebGL | Art-directed silk footage can be cheaper to design and more consistent | Data-heavy, autoplay restrictions | Prefer short muted poster/video combination if it delivers the concept under budget |

**Recommended baseline stack:** CSS + Framer Motion for the full core site. Add GSAP only if the editorial story cannot be delivered cleanly with CSS/native scroll. Add R3F only after a standalone hero prototype meets the performance and fallback requirements in §5. Do not adopt GSAP/R3F merely because they are listed as possible tools.

No custom cursor, smooth-scroll hijacking library, scroll jacking, or black preloader.

---

## 3. Effect specification

| # | Effect | Purpose | Visual behaviour | Recommended implementation | Performance impact | Mobile / no-WebGL fallback | Reduced-motion alternative |
|---|---|---|---|---|---|---|---|
| 1 | Animated logo reveal | Establish the supplied hanger/monogram as the signature on first arrival without blocking | Ivory/paper opening; monogram lines or masks settle into full logo in ≤1.2 s; tagline remains stable/readable; no black screen | Inline SVG built from approved masters + CSS or Framer Motion; once per session using `sessionStorage`; render final logo in server HTML | Low if SVG is small; no extra library required | Same short reveal or instant static logo; skip when direct landing on shared product URL if it would delay product info | Logo and content visible immediately, no transform/stroke sequence |
| 2 | Silk-inspired 3D hero | Deliver the “Ivory Drape” first impression with depth and material richness | A restrained silk plane/fold catches slow light movement behind/beside the logo and headline; pointer movement causes very slight perspective response; no spinning garments or continuous high-speed waves | R3F/Three.js dynamically imported after critical content/poster; lightweight custom shader or simple sculpted plane, low segment count, capped DPR, no physics engine | **High relative to static hero** (GPU/battery/download); category: heavy enhancement. Must be measured on mid-tier Android | Server-rendered approved AVIF/WebP poster with identical composition; optional short muted video only if weight budget allows; no 3D download. Save-Data always gets poster | Static poster identical composition; no idle motion or pointer response |
| 3 | Editorial scroll storytelling | Connect a wedding/craft/collection story to imagery, or explain a collection | Within one dedicated section, image scale/crop and short lines progress with native scroll; no long pin sequences, no requirement to scroll to reveal product facts | GSAP ScrollTrigger scoped to section, or CSS scroll-driven animation where cross-browser support is verified; load after section approaches viewport | Moderate; transforms/opacity only; avoid layout/pinning on mobile and `will-change` overuse | Standard stacked editorial images and text; no pinning or scrub | Fully visible static editorial stack |
| 4 | Product card depth and tilt | Give premium tactility on browsing without distracting from products | On fine-pointer desktop cards, subtle perspective/tilt or image lift and secondary image reveal; ≤3° tilt; captions remain flat/readable | CSS 3D transforms driven by pointer events; skip continuous RAF when pointer leaves. Optional CSS-only image crossfade without JS | Low if pointer handler is passive and transforms compositor-only; no tilt script on touch | No tilt; touch cards remain flat with clear tap feedback | No tilt/parallax; standard hover/focus styling remains |
| 5 | Editorial image reveals | Guide the eye through long homepage stories without generic every-card animation | Large images reveal with a gentle mask/clip or opacity/scale settle (≤4% scale), once when entering viewport; stagger at most 3–5 items in one composition | IntersectionObserver + CSS transitions; framework wrapper if needed. Do not hide content by default without no-JS handling | Low to moderate; images must still be optimized; suboptimal implementation delays LCP/CLS | Same lightweight reveal or immediate display on constrained devices; reserve image dimensions | Images visible immediately, no movement |
| 6 | Page transitions | Maintain spatial continuity during client navigation | Brief ivory/burgundy tint fade or soft content settle ≤300 ms; navigation initiates immediately; new page focus state clear | Next.js App Router transition patterns + Framer Motion on selected layout regions; avoid long exit delays; native navigation for language/locale switches | Low if only opacity/small transform and no re-render of entire tree | Native full navigation is acceptable; light CSS only | No transition; immediate navigation |
| 7 | Elegant hover and focus interactions | Confirm clickability and add boutique polish | Underline draws subtly; buttons shift tone per tokens; images lift ≤4 px; arrow moves ≤3 px; wishlist fills with immediate state cue | CSS transitions using motion tokens 150–250 ms; no animation library required | Very low | No hover-only functionality; active/pressed and focus states visible | Final hover/focus styling without animated movement |
| 8 | Cart/bag micro-interactions | Not applicable | Must not be built for Phase 1 | — | — | — | — |
| 9 | Menu, drawer, filter sheet transitions | Explain where a panel came from and keep orientation | Warm burgundy backdrop fades in; ivory panel slides short distance/eases out; focus remains contained; close returns to trigger | Framer Motion or accessible primitive + CSS; respect reduced motion | Low | Short CSS slide/fade; no blur/backdrop-filter | Instant open/close, still with visible focus and state |
| 10 | Button and form feedback | Confirm user action and prevent duplicate submission | Spinner in fixed-size button; inline saved/error message; no celebratory confetti or bouncing | CSS + React state/action status; ARIA live status | Very low | Identical | Same non-motion status cues; spinner can use static progress text/icon if reduced |
| 11 | Scroll progress / scroll cues | Optionally hint more content | A quiet line or static “Explore” link; no permanent animated mouse icon | Native scroll/standard anchor; omit progress bar unless long editorial story needs it | Very low or zero | Static link/down indicator | Static cue |
| 12 | Loading skeleton | Maintain perceived responsiveness while data loads | Warm beige/ivory subtle sweep or static placeholder matching geometry | CSS, one synchronized sweep per group; respect reduced motion, stop offscreen | Low but consumes paint; short loads should not show skeleton | Static placeholder | Static placeholder without shimmer |

### Effects explicitly rejected

- Floating 3D shirts, hangers, or gold coins across the page.
- Camera fly-throughs or 3D product configurators.
- Parallax on every homepage section.
- Scroll-jacking, forced horizontal scroll, or pinning that traps mobile users.
- Generic fade-and-slide-up on every section/card.
- Infinite gold particle, sparkle, or gradient-border effects.
- Custom cursors, magnetic buttons, or cursor trails.
- Blooming/glassmorphism templates or dark luxury preloaders.
- Autoplay audio and background music.

---

## 4. Sequence and choreography

### First homepage visit (capable desktop, after content visible)

1. Server HTML already shows navigation, hero poster, logo, headline, exact tagline **WEAR YOUR OWN STYLE.**, and working links.
2. Optional logo/silk enhancement initializes only after critical resources/idle time.
3. Background silk layer fades in over the poster; no shift in text position.
4. Either a brief logo line-settle or a slow material light response occurs—not both competing at once. Prefer a quiet logo reveal fading into a subtle hero material response.
5. Beneath fold, images appear as the visitor scrolls using one consistent reveal treatment, not a different effect for every module.

**Total blocking time before content is usable: zero.** If JS fails, the poster, logo, and CTAs remain.

### Product landing from WhatsApp

Do not play a full hero/logo sequence. The customer wants the product. Any page transition should be under 250 ms or native.

### Language switch

Prefer native navigation to the target locale URL with a short/no transition so language and document metadata update clearly. Do not animate the old language text morphing into the new one.

### Respectful repetition

- Logo reveal at most once per browser session; not on every client navigation or after refresh loops.
- Scroll reveals once per element entry; no reversing on every small scroll direction change.
- Hover motion only while pointer remains over element.

---

## 5. Implementation and performance budgets

These budgets are prerequisites for Phase 2 implementation, not figures to exceed later.

| Area | Requirement |
|---|---|
| Core content | Server-render logo text, hero text, product info, navigation, and links. Optional animation must never be required to reveal primary content |
| JS loading | CSS baseline; Framer Motion loaded only where needed; GSAP and R3F imported dynamically from isolated client islands with loading/error boundaries |
| 3D activation | Only after poster/content is interactive and only on eligible devices; disabled for reduced motion, Save-Data, unsupported WebGL, or failed capability/battery checks. No user-agent-only sniffing |
| WebGL budget | Target ≤ 100–150 KB gzip JS for the R3F scene chunk (excluding React runtime) and a tiny triangle count; DPR capped at ~1.5–2 on high-DPI screens. Verify exact figures in prototype; revise scope if exceeded |
| Frame rate | No persistent animation outside viewport; target 60 fps where capable, gracefully reduce quality rather than drop interaction. Pause on `visibilitychange` |
| GPU hygiene | Reuse geometries/materials/textures; dispose on unmount; handle `webglcontextlost` by showing poster; use `powerPreference: 'low-power'`/appropriate defaults; avoid post-processing bloom |
| Core Web Vitals | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS < 0.1 at 75th percentile on representative mobile tests |
| Hero media | Poster optimized to a practical mobile size (target roughly ≤ 200 KB where art-directed crops allow); no multi-megabyte hero video before interaction; explicit width/height/aspect ratio |
| Motion durations | Micro 150–250 ms; reveals 350–600 ms; signature intro ≤ 1.2 s and non-blocking; no animation over ~800 ms on critical UI response |
| CLS | Animated transforms must not cause layout shift; use `transform`/`opacity`, reserve media dimensions, never animate height/width for content reveals |
| Main thread | Avoid scroll listeners when IntersectionObserver/rAF suffice; passive listeners; throttle expensive pointer math with rAF; no layout reads/writes inside tight loops |
| Testing | Prototype on a real mid-tier Android (or throttled equivalent), with reduced motion, Save-Data, keyboard-only, and WebGL disabled. Compare LCP/INP against static baseline |

### CSS techniques

- Use transforms/opacity for movement.
- Use `content-visibility` only with verified layout/accessibility and not on content needed for find-in-page/SEO if it causes issues.
- Clip-path masks may be GPU-intensive at large sizes; test mobile and avoid on the hero critical path.
- Avoid `filter: blur()` on large moving surfaces.

---

## 6. Components and ownership (future implementation)

| Component | Type | Notes |
|---|---|---|
| `MotionProvider` | Client boundary | Global reduced-motion/capability context; no giant client shell |
| `LogoReveal` | Brand client island | Uses approved SVG, once/session guard, renders final logo by default |
| `SilkHero` | Lazy client island with poster | Server renders poster + headline; optional R3F loaded after idle/interaction budget |
| `EditorialReveal` | Lightweight client wrapper | IntersectionObserver + CSS; optional GSAP implementation behind same component API |
| `ProductCard` | Mostly server/presentational | CSS tilt/image crossfade in isolated enhancement, no required client JS |
| `PageTransition` | Layout client boundary | Used selectively; must not delay router navigation or accessibility announcements |
| `MotionConfig` or equivalent | Client config | Set reduced-motion policy consistently for Framer Motion |
| `useCapabilities` | Hook | Reduced motion, Save-Data, WebGL support; safe defaults on SSR |

Adding any new continuous or scroll-linked animation requires documenting purpose, viewport scope, pause behaviour, budget, mobile fallback, and reduced-motion state in this file.

---

## 7. Acceptance checklist before shipping motion

- [ ] Page content and CTAs are usable with JavaScript animation code blocked.
- [ ] No black preloader, overlay, or transition.
- [ ] Logo reveal runs no more than once per session and does not delay direct product landing.
- [ ] At most one major scroll-driven editorial sequence exists on a page.
- [ ] 3D is absent from initial bundle on listing/catalogue pages and posts a static fallback everywhere.
- [ ] No layout shift from fonts, images, or animated panels.
- [ ] Reduced-motion mode tested and shows complete content immediately.
- [ ] Mobile mid-tier test meets LCP/INP budgets; optional effects can be globally disabled without breaking layout.
- [ ] Keyboard focus, dialogs, and page transitions preserve focus and orientation.
- [ ] Pointer tilt is absent on touch and does not interfere with wishlist/share/tap navigation.
- [ ] All overlays/backdrops use warm burgundy/ivory tokens, never black.
