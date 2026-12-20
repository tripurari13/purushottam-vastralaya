/* Purushottam Vastralaya & Dresses — Collections: Sticky Sub Navigation (Phase 4)
   Compact anchor rail that docks under the site header once the hero scrolls
   away. Clicking a pill scrolls (native smooth scroll, disabled for reduced
   motion via global CSS) to the matching collection section; an
   IntersectionObserver highlights whichever collection currently crosses a
   reading band in the viewport. Horizontally scrollable on small screens
   without causing page overflow.
*/

"use client";

import * as React from "react";

export interface SubNavItem {
  anchor: string;
  index: string;
  title: string;
  /** Full route path for linking to an individual collection page. */
  path?: string;
}

interface CollectionSubNavProps {
  items: readonly SubNavItem[];
  locale: "en" | "hi";
}

const copy = {
  en: {
    navLabel: "Collection sections",
    railLabel: "Collections",
  },
  hi: {
    navLabel: "कलेक्शन अनुभाग",
    railLabel: "कलेक्शन",
  },
} as const;

export const CollectionSubNav = ({ items, locale }: CollectionSubNavProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";
  const [activeAnchor, setActiveAnchor] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = items
      .map((item) => document.getElementById(item.anchor))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = items.find((item) => visible.has(item.anchor));
        setActiveAnchor(current ? current.anchor : null);
      },
      // Thin reading band around the upper-middle of the viewport.
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      id="collections-nav"
      aria-label={c.navLabel}
      className="sticky top-[104px] z-30 border-b border-subtle bg-ivory/95 shadow-[0_12px_28px_-24px_rgba(74,48,53,0.55)] backdrop-blur-md sm:top-[112px]"
    >
      <div className="container-boutique">
        <div className="flex items-center gap-2 sm:gap-4">
          <span
            className={`hidden shrink-0 items-center gap-2 text-[11px] font-semibold text-brand lg:inline-flex ${
              isHi ? "" : "uppercase tracking-[0.2em]"
            }`}
          >
            <span aria-hidden="true" className="text-[10px] text-champagne">
              ✦
            </span>
            {c.railLabel}
          </span>
          <span aria-hidden="true" className="hidden h-6 w-px bg-beige lg:block" />

          <ul className="no-scrollbar -mx-1 flex flex-1 items-center gap-1.5 overflow-x-auto px-1 py-2.5 sm:gap-2">
            {items.map((item) => {
              const isActive = activeAnchor === item.anchor;
              return (
                <li key={item.anchor} className="shrink-0">
                  <a
                    href={item.path ?? `#${item.anchor}`}
                    onClick={() => setActiveAnchor(item.anchor)}
                    aria-current={isActive ? "location" : undefined}
                    className={`no-underline inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-[color,background-color,border-color,box-shadow] duration-300 sm:px-4 ${
                      isActive
                        ? "border-brand bg-brand text-ivory shadow-warm-1"
                        : "border-subtle bg-paper/70 text-cocoa hover:border-brand hover:bg-paper hover:text-brand"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`font-display text-[11px] font-semibold ${
                        isActive ? "text-champagne" : "text-[#B08A4C]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="whitespace-nowrap">{item.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};
