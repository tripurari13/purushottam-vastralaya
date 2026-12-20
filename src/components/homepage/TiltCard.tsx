/* Purushottam Vastralaya & Dresses — TiltCard (Phase 3.3)
   Subtle CSS 3D pointer tilt for editorial cards on fine-pointer devices.
   Docs: ANIMATION_STRATEGY.md effect #4 — ≤3° tilt, captions remain readable,
   compositor-only transforms, rAF-throttled, no loop while the pointer is away.

   Disabled on touch/coarse pointers and with prefers-reduced-motion: reduce,
   where cards stay flat with their normal hover/focus styling.
*/
"use client";

import * as React from "react";

interface TiltCardProps {
  children: React.ReactNode;
  /** Classes for the outer perspective wrapper (grid span, positioning, etc.). */
  className?: string;
  /** Classes for the inner rotating element. */
  innerClassName?: string;
  /** Maximum rotation per axis in degrees. Docs budget: ≤ 3°. */
  maxTilt?: number;
}

export const TiltCard = ({
  children,
  className = "",
  innerClassName = "",
  maxTilt = 2.6,
}: TiltCardProps) => {
  const outerRef = React.useRef<HTMLDivElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);
  const state = React.useRef({ enabled: false, raf: 0, px: 0.5, py: 0.5, tilt: maxTilt });

  state.current.tilt = maxTilt;

  React.useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      state.current.enabled = fine.matches && !reduce.matches;
      if (!state.current.enabled) {
        const inner = innerRef.current;
        const outer = outerRef.current;
        if (inner) {
          inner.style.setProperty("--tilt-rx", "0deg");
          inner.style.setProperty("--tilt-ry", "0deg");
        }
        if (outer) outer.removeAttribute("data-tilting");
      }
    };
    sync();
    fine.addEventListener?.("change", sync);
    reduce.addEventListener?.("change", sync);
    return () => {
      fine.removeEventListener?.("change", sync);
      reduce.removeEventListener?.("change", sync);
      if (state.current.raf) cancelAnimationFrame(state.current.raf);
    };
  }, []);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.enabled || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    s.px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    s.py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    if (s.raf) return;
    s.raf = requestAnimationFrame(() => {
      s.raf = 0;
      const inner = innerRef.current;
      const outer = outerRef.current;
      if (!inner || !outer) return;
      // Pointer near an edge tilts that edge gently away from the viewer.
      const rx = (s.py - 0.5) * 2 * s.tilt;
      const ry = (s.px - 0.5) * 2 * s.tilt;
      inner.style.setProperty("--tilt-rx", `${rx.toFixed(2)}deg`);
      inner.style.setProperty("--tilt-ry", `${ry.toFixed(2)}deg`);
      outer.setAttribute("data-tilting", "true");
    });
  };

  const reset = () => {
    const s = state.current;
    if (s.raf) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
    const inner = innerRef.current;
    const outer = outerRef.current;
    if (inner) {
      inner.style.setProperty("--tilt-rx", "0deg");
      inner.style.setProperty("--tilt-ry", "0deg");
    }
    if (outer) outer.removeAttribute("data-tilting");
  };

  return (
    <div
      ref={outerRef}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={innerRef} className={`tilt-card__inner ${innerClassName}`.trim()}>
        {children}
      </div>
    </div>
  );
};
