/* Purushottam Vastralaya & Dresses — Collections: Interactive Showcase (Phase 4)
   Primary collection navigation. Five anchor rows (one per collection group)
   that scroll to the matching section below. On large screens a companion
   editorial preview panel follows the hovered / focused row; all five preview
   images are stacked and cross-faded with CSS opacity so switching is instant
   and needs no animation library. On smaller screens each row carries its own
   thumbnail. Rows are real links — hover is never required.
*/

"use client";

import * as React from "react";
import Image from "next/image";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";

export interface ShowcaseItem {
  anchor: string;
  index: string;
  title: string;
  description: string;
  image: string;
  highlights: readonly string[];
  /** Full route path for linking to an individual collection page. */
  path?: string;
}

interface CollectionShowcaseProps {
  locale: "en" | "hi";
  items: readonly ShowcaseItem[];
}

const copy = {
  en: {
    eyebrow: "The Five Collections",
    heading: "Choose Your Collection",
    subheading:
      "Five distinct worlds for every member of the family. Preview a collection, then step inside to explore its categories.",
    listLabel: "Primary collections",
    previewNote: "Editorial preview",
    stepHint: "Opens the collection section below",
  },
  hi: {
    eyebrow: "पाँच कलेक्शन",
    heading: "अपना कलेक्शन चुनें",
    subheading:
      "परिवार के हर सदस्य के लिए पाँच अलग दुनियाएँ। पहले झलक देखें, फिर अंदर जाकर हर श्रेणी जानें।",
    listLabel: "मुख्य कलेक्शन",
    previewNote: "झलक",
    stepHint: "नीचे कलेक्शन अनुभाग खुलता है",
  },
} as const;

export const CollectionShowcase = ({ locale, items }: CollectionShowcaseProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";
  const [activeIndex, setActiveIndex] = React.useState(0);
  const active = items[activeIndex] ?? items[0];

  if (!active) return null;

  return (
    <section
      id="collections-index"
      aria-labelledby="collections-index-heading"
      className="section relative scroll-mt-16 overflow-hidden bg-surface"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
        <div className="absolute -left-24 bottom-16 h-80 w-80 rounded-full bg-brand/[0.05] blur-3xl" />
        <div className="texture-dots absolute bottom-0 right-0 h-64 w-64 opacity-30" />
      </div>

      <div className="container-boutique relative z-10">
        <Reveal className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2
              id="collections-index-heading"
              className="mt-4 font-display text-heading-1 font-semibold leading-[1.12] text-brand"
            >
              {c.heading}
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-secondary md:pb-1 md:text-right">
            {c.subheading}
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Primary collection links */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <ul aria-label={c.listLabel} className="flex h-full flex-col justify-center gap-2.5 sm:gap-3">
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={item.anchor}>
                    <a
                      href={item.path ?? `#${item.anchor}`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      className={`no-underline group flex items-center gap-3 rounded-2xl border px-3 py-3 transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out sm:gap-4 sm:px-4 sm:py-4 ${
                        isActive
                          ? "border-champagne bg-paper shadow-warm-2 lg:-translate-y-0.5"
                          : "border-transparent bg-paper/45 hover:border-subtle hover:bg-paper/80"
                      }`}
                    >
                      {/* Thumbnail for small screens (preview panel is desktop-only) */}
                      <span className="relative block h-[70px] w-[56px] shrink-0 overflow-hidden rounded-xl bg-beige lg:hidden">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover object-top"
                        />
                      </span>

                      <span
                        aria-hidden="true"
                        className="font-display text-[15px] font-semibold leading-none text-[#B08A4C]"
                      >
                        {item.index}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block font-display text-[1.28rem] font-semibold sm:text-[1.5rem] ${
                            isActive ? "text-brand" : "text-cocoa"
                          } ${isHi ? "leading-[1.35]" : "leading-tight"}`}
                        >
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[12.5px] leading-relaxed text-brown sm:text-[13.5px]">
                          {item.description}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-10 sm:w-10 ${
                          isActive
                            ? "border-champagne bg-champagne text-[#4C1D2B]"
                            : "border-subtle bg-paper text-brand"
                        }`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                        >
                          <path d="M12 5v14" />
                          <path d="m6 13 6 6 6-6" />
                        </svg>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Desktop editorial preview */}
          <Reveal className="hidden lg:col-span-7 lg:block" delay={0.12}>
            <TiltCard className="h-full" innerClassName="h-full" maxTilt={1.4}>
              <div className="grid h-full min-h-[470px] grid-cols-[1.04fr_0.96fr] overflow-hidden rounded-[1.85rem] border border-champagne/30 bg-[#431826] shadow-[0_30px_70px_-30px_rgba(40,12,22,0.65)] ring-1 ring-brand/10">
                {/* Cross-fading image stack */}
                <div className="relative min-h-[440px] overflow-hidden bg-beige">
                  {items.map((item, index) => (
                    <div
                      key={item.anchor}
                      aria-hidden="true"
                      className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                        index === activeIndex
                          ? "scale-100 opacity-100"
                          : "scale-[1.04] opacity-0"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 340px, (min-width: 1024px) 28vw, 0px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C16]/60 via-transparent to-transparent" />
                    </div>
                  ))}

                  <span
                    className={`absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-[#3A1420]/50 px-3.5 py-1.5 text-[10.5px] font-semibold text-ivory backdrop-blur-sm ${
                      isHi ? "" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    <span aria-hidden="true" className="text-champagne">
                      ✦
                    </span>
                    {c.previewNote}
                  </span>

                  <div className="absolute bottom-5 left-5 z-10 flex items-baseline gap-1.5 [text-shadow:0_1px_14px_rgba(20,5,10,0.6)]">
                    <span className="font-display text-[2.2rem] font-semibold leading-none text-ivory">
                      {active.index}
                    </span>
                    <span className="font-display text-[1rem] font-medium text-champagne">/ 05</span>
                  </div>
                </div>

                {/* Active collection details */}
                <div className="relative flex flex-col justify-between gap-6 bg-gradient-to-br from-[#5C2435] via-[#702D40] to-[#431826] p-7 xl:p-8">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <div className="texture-dots-light absolute inset-0 opacity-40" />
                    <div className="absolute -bottom-16 -right-12 h-52 w-52 rounded-full bg-champagne/10 blur-3xl" />
                  </div>

                  <div className="relative">
                    <p
                      className={`text-[10.5px] font-semibold text-champagne ${
                        isHi ? "tracking-[0.06em]" : "uppercase tracking-[0.22em]"
                      }`}
                    >
                      {isHi ? `कलेक्शन ${active.index}` : `Collection ${active.index}`}
                    </p>
                    <h3
                      className={`mt-3 font-display text-[1.8rem] font-semibold text-ivory xl:text-[2.05rem] ${
                        isHi ? "leading-[1.35]" : "leading-[1.14]"
                      }`}
                    >
                      {active.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-ivory/80">
                      {active.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {active.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="rounded-full border border-champagne/35 bg-ivory/[0.06] px-3 py-1.5 text-[11.5px] font-medium text-champagne"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative">
                    <a
                      href={active.path ?? `#${active.anchor}`}
                      className="btn-light group !min-h-[46px] !px-5 !py-2.5 !text-[13px]"
                    >
                      {isHi ? `${active.title} देखें` : `Explore ${active.title}`}
                      <svg
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          d="M12 5v14m-5-5 5 5 5-5"
                        />
                      </svg>
                    </a>
                    <p className="mt-2.5 text-[11.5px] text-ivory/60">{c.stepHint}</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
