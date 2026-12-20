/* Purushottam Vastralaya & Dresses — Shop by Category (Phase 3.2)
   Five primary family-destination groups only: Women's Collection,
   Men's Collection, Kids' Collection, Fabrics & Vastralaya and
   Winter Wear & Accessories.

   Each card shows ONLY the primary category name and a short description —
   planned sub-categories live in src/lib/content/category-groups.ts for the
   future Collections pages and are intentionally not listed on the homepage.

   Editorial bento: two larger feature cards on top, three below. Every photo
   is 4:5 portrait, so each card keeps a 4:5 frame for zero cropping.
   Static content only — no API, stock, pricing or availability claims.
*/

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import { CATEGORY_GROUPS } from "@/lib/content/category-groups";

interface CategorySectionProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "For the Whole Family",
    heading: "Shop by Category",
    subheading:
      "From handwoven sarees to men's tailoring, kids' favourites, fabrics and winter essentials — one destination for every generation.",
  },
  hi: {
    eyebrow: "पूरे परिवार के लिए",
    heading: "श्रेणी से खरीदें",
    subheading:
      "हाथ से बुनी साड़ियों से लेकर पुरुषों की सिलाई, बच्चों के पसंदीदा अंदाज़ों, कपड़ों और सर्दियों की ज़रूरतों तक — हर पीढ़ी के लिए एक ही गंतव्य।",
  },
} as const;

/* Visual rhythm per card. Index 0–1 are the larger feature cards;
   index 2–4 are the three companion cards in the row below.
   Class strings are written out in full so Tailwind can scan them. */
const cardLayout = [
  {
    span: "sm:col-span-3 lg:col-span-6",
    padding: "p-4 sm:p-4 md:p-5 lg:p-6 xl:p-7",
    badge: "left-3.5 top-3.5 md:left-4 md:top-4 lg:left-5 lg:top-5",
    action:
      "right-3.5 top-3.5 h-9 w-9 md:right-4 md:top-4 md:h-10 md:w-10 lg:right-5 lg:top-5 lg:h-11 lg:w-11",
    title:
      "text-[1.55rem] sm:text-[1.35rem] md:text-[1.6rem] lg:text-[2rem] xl:text-[2.25rem]",
    desc:
      "mt-2 text-[12.5px] sm:text-[11.5px] md:text-[12.5px] lg:mt-2.5 lg:text-[14.5px] xl:text-[15.5px]",
    rule: "mt-3.5 lg:mt-4",
    sizes: "(max-width: 639px) 92vw, 50vw",
  },
  {
    span: "sm:col-span-3 lg:col-span-6",
    padding: "p-4 sm:p-4 md:p-5 lg:p-6 xl:p-7",
    badge: "left-3.5 top-3.5 md:left-4 md:top-4 lg:left-5 lg:top-5",
    action:
      "right-3.5 top-3.5 h-9 w-9 md:right-4 md:top-4 md:h-10 md:w-10 lg:right-5 lg:top-5 lg:h-11 lg:w-11",
    title:
      "text-[1.55rem] sm:text-[1.35rem] md:text-[1.6rem] lg:text-[2rem] xl:text-[2.25rem]",
    desc:
      "mt-2 text-[12.5px] sm:text-[11.5px] md:text-[12.5px] lg:mt-2.5 lg:text-[14.5px] xl:text-[15.5px]",
    rule: "mt-3.5 lg:mt-4",
    sizes: "(max-width: 639px) 92vw, 50vw",
  },
  {
    span: "sm:col-span-2 lg:col-span-4",
    padding: "p-4 sm:p-3 md:p-4 lg:p-5 xl:p-6",
    badge: "left-3.5 top-3.5 sm:left-3 sm:top-3 md:left-4 md:top-4 lg:left-5 lg:top-5",
    action:
      "right-3.5 top-3.5 h-9 w-9 sm:right-3 sm:top-3 sm:h-8 sm:w-8 md:right-4 md:top-4 md:h-9 md:w-9 lg:right-5 lg:top-5 lg:h-11 lg:w-11",
    title:
      "text-[1.5rem] sm:text-[1.02rem] md:text-[1.22rem] lg:text-[1.5rem] xl:text-[1.7rem]",
    desc:
      "mt-2 text-[12.5px] sm:text-[11px] md:text-[11.5px] lg:mt-2.5 lg:text-[13.5px] xl:text-[14px]",
    rule: "mt-3 lg:mt-3.5",
    sizes: "(max-width: 639px) 92vw, 33vw",
  },
  {
    span: "sm:col-span-2 lg:col-span-4",
    padding: "p-4 sm:p-3 md:p-4 lg:p-5 xl:p-6",
    badge: "left-3.5 top-3.5 sm:left-3 sm:top-3 md:left-4 md:top-4 lg:left-5 lg:top-5",
    action:
      "right-3.5 top-3.5 h-9 w-9 sm:right-3 sm:top-3 sm:h-8 sm:w-8 md:right-4 md:top-4 md:h-9 md:w-9 lg:right-5 lg:top-5 lg:h-11 lg:w-11",
    title:
      "text-[1.5rem] sm:text-[1.02rem] md:text-[1.22rem] lg:text-[1.5rem] xl:text-[1.7rem]",
    desc:
      "mt-2 text-[12.5px] sm:text-[11px] md:text-[11.5px] lg:mt-2.5 lg:text-[13.5px] xl:text-[14px]",
    rule: "mt-3 lg:mt-3.5",
    sizes: "(max-width: 639px) 92vw, 33vw",
  },
  {
    span: "sm:col-span-2 lg:col-span-4",
    padding: "p-4 sm:p-3 md:p-4 lg:p-5 xl:p-6",
    badge: "left-3.5 top-3.5 sm:left-3 sm:top-3 md:left-4 md:top-4 lg:left-5 lg:top-5",
    action:
      "right-3.5 top-3.5 h-9 w-9 sm:right-3 sm:top-3 sm:h-8 sm:w-8 md:right-4 md:top-4 md:h-9 md:w-9 lg:right-5 lg:top-5 lg:h-11 lg:w-11",
    title:
      "text-[1.5rem] sm:text-[1.02rem] md:text-[1.22rem] lg:text-[1.5rem] xl:text-[1.7rem]",
    desc:
      "mt-2 text-[12.5px] sm:text-[11px] md:text-[11.5px] lg:mt-2.5 lg:text-[13.5px] xl:text-[14px]",
    rule: "mt-3 lg:mt-3.5",
    sizes: "(max-width: 639px) 92vw, 33vw",
  },
] as const;

export const CategorySection = ({ locale }: CategorySectionProps) => {
  const c = copy[locale];

  return (
    <section id="collections" className="section relative overflow-hidden bg-ivory">
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
        <div className="absolute -left-24 bottom-20 h-80 w-80 rounded-full bg-brand/[0.06] blur-3xl" />
      </div>

      <div className="container-boutique relative z-10">
        <Reveal className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="mt-4 font-display text-heading-1 font-semibold leading-[1.12] text-brand">
              {c.heading}
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-secondary md:pb-1 md:text-right">
            {c.subheading}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          {CATEGORY_GROUPS.map((group, index) => {
            const groupCopy = group.copy[locale];
            const layout = cardLayout[index] ?? cardLayout[cardLayout.length - 1];

            return (
              <Reveal
                key={group.slug}
                delay={Math.min(index * 0.06, 0.24)}
                className={layout.span}
              >
                {/* TiltCard adds a ≤2.6° CSS 3D pointer tilt on fine-pointer
                    devices only; touch and reduced-motion stay flat. */}
                <TiltCard className="h-full" innerClassName="h-full" maxTilt={2.6}>
                {/* Links to the individual collection page for this category. */}
                <Link
                  id={group.anchor}
                  href={`/${locale}/collections/${group.slug}/`}
                  prefetch={false}
                  className="group block scroll-mt-8 rounded-[1.5rem] outline-offset-4 lg:rounded-[1.85rem]"
                >
                  <article className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-beige shadow-warm-1 ring-1 ring-brand/[0.06] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-warm-3 lg:rounded-[1.85rem]">
                    <Image
                      src={group.image}
                      alt={groupCopy.imageAlt}
                      fill
                      sizes={layout.sizes}
                      className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />

                    {/* Burgundy scrim keeps captions legible over any photograph */}
                    <div aria-hidden="true" className="card-scrim absolute inset-0" />
                    {/* Gentle hover deepening — warm burgundy, never black */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#2E0E19]/0 transition-colors duration-700 ease-out group-hover:bg-[#2E0E19]/15"
                    />

                    {/* Card index */}
                    <span
                      className={`absolute z-10 inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-ivory/25 bg-ivory/90 px-2 font-display text-[12px] font-semibold leading-none text-brand shadow-warm-1 backdrop-blur-sm ${layout.badge}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Visual navigation affordance */}
                    <span
                      aria-hidden="true"
                      className={`absolute z-10 inline-flex items-center justify-center rounded-full border border-ivory/30 bg-[#3A1420]/40 text-ivory backdrop-blur-sm transition-colors duration-500 ease-out group-hover:border-champagne group-hover:bg-champagne group-hover:text-[#4C1D2B] ${layout.action}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[45%] w-[45%] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M9 7h8v8" />
                      </svg>
                    </span>

                    {/* Primary category name + short description only */}
                    <div
                      className={`absolute inset-x-0 bottom-0 z-10 [text-shadow:0_1px_14px_rgba(20,5,10,0.6)] ${layout.padding}`}
                    >
                      <h3
                        className={`font-display font-semibold leading-[1.12] text-ivory ${layout.title}`}
                      >
                        {groupCopy.title}
                      </h3>
                      <p className={`line-clamp-2 leading-[1.55] text-ivory/85 ${layout.desc}`}>
                        {groupCopy.description}
                      </p>
                      <div
                        aria-hidden="true"
                        className={`h-[2px] w-7 rounded-full bg-champagne transition-[width] duration-500 ease-out group-hover:w-16 ${layout.rule}`}
                      />
                    </div>
                  </article>
                </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
