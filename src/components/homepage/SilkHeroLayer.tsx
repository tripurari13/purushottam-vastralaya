/* Purushottam Vastralaya & Dresses — Silk Hero Layer (Phase 3.3)
   Docs: ANIMATION_STRATEGY.md effect #2 "Silk-inspired 3D hero".

   Progressive enhancement layered behind the existing hero composition:
   1. A static inline-SVG "silk poster" is server-rendered and always present
      (identical warm composition on ivory — no black, no layout shift).
   2. On eligible devices only — desktop widths ≥ 1024px (the two-column hero
      layout the ribbons are composed for), WebGL available, no Save-Data,
      enough device memory, no prefers-reduced-motion — the Three.js scene is
      imported dynamically AFTER the page is idle, fades in over the poster
      once the first frame paints, and pauses when the hero leaves the
      viewport or the tab is hidden.
   3. Reduced motion, Save-Data, low-memory, small screens, no WebGL, failed
      chunk load or WebGL context loss all keep the poster. Hero copy, CTAs
      and imagery never depend on this layer (pointer-events: none).

   `frameloop="never"` while paused means no animation frames run offscreen.
*/
"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import type { SilkPointer } from "./silk/SilkHeroScene";

const SilkHeroScene = dynamic(() => import("./silk/SilkHeroScene"), {
  ssr: false,
  loading: () => null,
});

type Phase = "poster" | "mounting" | "live" | "failed";

/* ---------- Capability checks (client only, safe defaults on SSR) ---------- */

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const attributes: WebGLContextAttributes = {
      failIfMajorPerformanceCaveat: false,
      powerPreference: "default",
    };
    const gl = (canvas.getContext("webgl2", attributes) ||
      canvas.getContext("webgl", attributes)) as
      | WebGL2RenderingContext
      | WebGLRenderingContext
      | null;
    if (!gl) return false;
    // Release the probe context immediately so we don't hold a GPU context.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function detectSilkEligibility(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Below the desktop two-column breakpoint (lg = 1024px) the poster alone
  // carries the silk motif — no 3D download on phones or stacked tablets.
  if (window.innerWidth < 1024) return false;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;

  return supportsWebGL();
}

/* ---------- Static silk poster (fallback + loading state) ---------- */

const SilkPoster = () => (
  <svg
    className="h-full w-full"
    viewBox="0 0 1440 720"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    focusable="false"
  >
    <defs>
      <linearGradient id="silk-burg" x1="0" y1="1" x2="0.85" y2="0">
        <stop offset="0" stopColor="#431826" />
        <stop offset="0.42" stopColor="#7a2e46" />
        <stop offset="0.76" stopColor="#b3657c" />
        <stop offset="1" stopColor="#e2bcbc" />
      </linearGradient>
      <linearGradient id="silk-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3e1be" />
        <stop offset="0.5" stopColor="#d6b878" />
        <stop offset="1" stopColor="#a9824b" />
      </linearGradient>
      <linearGradient id="silk-rose" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f1d8d2" />
        <stop offset="0.55" stopColor="#c98a96" />
        <stop offset="1" stopColor="#8a4155" />
      </linearGradient>
      <linearGradient id="silk-sheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff7ea" stopOpacity="0" />
        <stop offset="0.5" stopColor="#fff7ea" stopOpacity="0.78" />
        <stop offset="1" stopColor="#fff7ea" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="silk-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#f1dcb8" stopOpacity="0.85" />
        <stop offset="1" stopColor="#f1dcb8" stopOpacity="0" />
      </radialGradient>
      <filter id="silk-soft" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="12" />
      </filter>
    </defs>

    {/* Warm halos behind the silk */}
    <ellipse cx="1130" cy="320" rx="460" ry="360" fill="url(#silk-halo)" />
    <ellipse cx="840" cy="560" rx="330" ry="250" fill="#e7c0b4" opacity="0.42" filter="url(#silk-soft)" />

    {/* Champagne-gold ribbon */}
    <path
      d="M 600 8 C 760 96 700 190 850 262 S 1130 330 1250 486"
      stroke="url(#silk-gold)"
      strokeWidth="64"
      strokeLinecap="round"
      opacity="0.85"
    />
    <path
      d="M 600 8 C 760 96 700 190 850 262 S 1130 330 1250 486"
      stroke="url(#silk-sheen)"
      strokeWidth="18"
      strokeLinecap="round"
      opacity="0.55"
    />

    {/* Main burgundy silk sweep */}
    <path
      d="M 1360 18 C 1200 120 1070 176 940 292 C 850 372 786 452 700 540 C 640 604 590 652 470 700"
      stroke="url(#silk-burg)"
      strokeWidth="132"
      strokeLinecap="round"
      opacity="0.9"
    />
    <path
      d="M 1322 92 C 1150 198 990 290 880 404 C 800 486 720 566 620 640"
      stroke="url(#silk-rose)"
      strokeWidth="30"
      strokeLinecap="round"
      opacity="0.5"
    />
    <path
      d="M 1340 46 C 1180 142 1040 224 912 342 C 838 410 760 498 660 596"
      stroke="url(#silk-sheen)"
      strokeWidth="14"
      strokeLinecap="round"
      opacity="0.45"
    />

    {/* Foreground rose-ivory ribbon */}
    <path
      d="M 520 712 C 700 676 860 640 1010 590 C 1160 540 1300 470 1480 380"
      stroke="url(#silk-rose)"
      strokeWidth="40"
      strokeLinecap="round"
      opacity="0.72"
    />
    <path
      d="M 520 712 C 700 676 860 640 1010 590 C 1160 540 1300 470 1480 380"
      stroke="url(#silk-sheen)"
      strokeWidth="12"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);

/* ---------- Error boundary: failed chunk / renderer → poster ---------- */

class SceneBoundary extends React.Component<
  { onFail: () => void; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* ---------- Layer ---------- */

export const SilkHeroLayer = () => {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const pointerRef = React.useRef<SilkPointer>({ x: 0, y: 0 });
  const [phase, setPhase] = React.useState<Phase>("poster");
  const [inView, setInView] = React.useState(true);
  const [tabHidden, setTabHidden] = React.useState(false);

  const fail = React.useCallback(() => setPhase("failed"), []);
  const handleReady = React.useCallback(
    () => setPhase((current) => (current === "mounting" ? "live" : current)),
    []
  );

  // Capability gate + idle deferral so the 3D chunk never competes with hero
  // copy, LCP image or CTAs.
  React.useEffect(() => {
    if (!detectSilkEligibility()) {
      setPhase("failed");
      return;
    }

    let cancelled = false;
    const start = () => {
      if (!cancelled) setPhase((current) => (current === "poster" ? "mounting" : current));
    };

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(start, { timeout: 1800 });
    } else {
      timeoutId = setTimeout(start, 700);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Turning reduced motion on mid-session falls back to the poster.
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (query.matches) setPhase("failed");
    };
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  // Pause rendering when the hero is offscreen or the tab is hidden.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1]?.isIntersecting ?? true),
      { threshold: 0.01 }
    );
    observer.observe(el);
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Pointer parallax input (fine pointers only, passive, no re-renders).
  React.useEffect(() => {
    if (phase !== "mounting" && phase !== "live") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [phase]);

  const showScene = phase === "mounting" || phase === "live";
  const active = showScene && inView && !tabHidden;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-silk-hero={phase}
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
    >
      {/* Static poster: always rendered; fades out once WebGL is live */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          phase === "live" ? "opacity-0" : "opacity-100"
        }`}
      >
        <SilkPoster />
      </div>

      {/* Lazily mounted WebGL scene (eligible devices only) */}
      {showScene && (
        <SceneBoundary onFail={fail}>
          <div
            className={`absolute inset-0 ${
              phase === "live" ? "silk-canvas-enter" : "opacity-0"
            }`}
          >
            <SilkHeroScene
              pointerRef={pointerRef}
              active={active}
              onReady={handleReady}
              onLost={fail}
            />
          </div>
        </SceneBoundary>
      )}

      {/* Copy-protection scrims so hero text always sits on calm ivory */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#F8F4EA_0%,rgba(248,244,234,0.94)_22%,rgba(248,244,234,0.55)_40%,rgba(248,244,234,0)_58%)] lg:block" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,244,234,0.86)_0%,rgba(248,244,234,0.6)_45%,rgba(248,244,234,0.28)_100%)] lg:hidden" />
    </div>
  );
};
