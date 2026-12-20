/* Purushottam Vastralaya & Dresses — Collections: Cinematic Hero (Phase 4)
   Editorial hero for the Collections page: breadcrumb, display headline,
   official tagline, brand introduction, arch-cropped bridal portrait with
   gentle 3D pointer tilt, floating weave card and tagline card.

   Reuses the existing homepage 3D + motion language:
   - SilkHeroLayer (lazy WebGL silk on capable desktop devices, static poster
     elsewhere; pauses offscreen; reduced-motion safe)
   - TiltCard (≤2.2° CSS 3D pointer tilt, fine pointers only)
   - Framer Motion entrance with the homepage easing and reduced-motion path
*/

"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SilkHeroLayer } from "@/components/homepage/SilkHeroLayer";
import { TiltCard } from "@/components/homepage/TiltCard";

interface CollectionsHeroProps {
  locale: "en" | "hi";
}

const content = {
  en: {
    breadcrumbLabel: "Breadcrumb",
    crumbHome: "Home",
    crumbCurrent: "Collections",
    pill: "The Collections",
    headingLine1: "Explore Our",
    headingLine2: "Collections.",
    tagline: "The Legacy of Truth Since 1995",
    intro:
      "Five worlds of Indian style, one family destination. Wander through handpicked sarees and bridal ensembles, men's ethnic and formal wear, little ones' favourites, unstitched fabrics and warm winter layers — each chosen with the care that has defined our name since 1995.",
    primaryCta: "Browse the Collections",
    secondaryCta: "Enquire on WhatsApp",
    mainAlt: "Bride wearing an ornate red and gold embroidered lehenga and traditional jewellery",
    secondaryAlt: "Folded silk sarees in saffron, gold and ivory tones",
    mainCaption: "The Bridal Edit",
    floatTitle: "Woven in India",
    floatBrand: "Purushottam Vastralaya",
    stats: [
      { value: "05", label: "Curated collections" },
      { value: "1995", label: "A legacy since" },
      { value: "Family", label: "Men · Women · Kids" },
    ],
  },
  hi: {
    breadcrumbLabel: "ब्रेडक्रंब",
    crumbHome: "होम",
    crumbCurrent: "कलेक्शन",
    pill: "कलेक्शन्स",
    headingLine1: "हमारे कलेक्शन",
    headingLine2: "देखें।",
    tagline: "The Legacy of Truth Since 1995",
    intro:
      "भारतीय अंदाज़ की पाँच दुनियाएँ, एक पारिवारिक गंतव्य। चुनिंदा साड़ियों और ब्राइडल पोशाकों से लेकर पुरुषों के जातीय और फॉर्मल पहनावे, बच्चों की पसंद, अनस्टिच्ड कपड़े और सर्दियों की गर्म परतों तक — हर अंदाज़ उस देखभाल के साथ चुना गया है, जो 1995 से हमारी पहचान रही है।",
    primaryCta: "कलेक्शन देखें",
    secondaryCta: "व्हाट्सएप पर पूछें",
    mainAlt: "सुनहरी कढ़ाई वाले शानदार लाल लहंगे और पारंपरिक आभूषणों में दुल्हन",
    secondaryAlt: "केसरिया, सुनहरे और आइवरी रंग की मोड़ी हुई रेशमी साड़ियाँ",
    mainCaption: "ब्राइडल एडिट",
    floatTitle: "भारत की बुनाई",
    floatBrand: "पुरुषोत्तम वस्त्रालय",
    stats: [
      { value: "05", label: "चुनिंदा कलेक्शन" },
      { value: "1995", label: "विरासत की शुरुआत" },
      { value: "परिवार", label: "पुरुष · महिलाएँ · बच्चे" },
    ],
  },
} as const;

export const CollectionsHero = ({ locale }: CollectionsHeroProps) => {
  const c = content[locale];
  const prefersReducedMotion = useReducedMotion();
  const isHi = locale === "hi";

  return (
    <section id="top" className="relative overflow-hidden bg-ivory">
      {/* Warm layered backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-28 h-[540px] w-[540px] rounded-full bg-champagne/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-28 h-[440px] w-[440px] rounded-full bg-brand/10 blur-3xl" />
        <div className="texture-dots absolute right-0 top-0 h-full w-[46%] opacity-40 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
        <div className="absolute left-[46%] top-1/2 hidden h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/30 lg:block" />
        <div className="absolute left-[46%] top-1/2 hidden h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/10 lg:block" />
      </div>

      {/* Reuses the homepage's silk 3D layer: static silk poster always present;
          WebGL scene lazily layered on eligible desktop devices (≥1024px). */}
      <SilkHeroLayer />

      <div className="container-boutique relative z-10">
        <div className="grid items-center gap-12 pb-14 pt-6 sm:pb-16 sm:pt-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:pb-20 lg:pt-10 xl:pb-24">
          {/* Copy */}
          <motion.div
            data-reveal=""
            initial={{
              opacity: prefersReducedMotion ? 1 : 0,
              y: prefersReducedMotion ? 0 : 26,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <nav aria-label={c.breadcrumbLabel}>
              <ol className="flex flex-wrap items-center gap-2.5 text-[12px]">
                <li>
                  <Link
                    href={`/${locale}/`}
                    className="no-underline font-medium text-cocoa transition-colors hover:text-brand"
                  >
                    {c.crumbHome}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[9px] text-champagne">
                  ✦
                </li>
                <li>
                  <span
                    aria-current="page"
                    className={`font-semibold text-brand ${isHi ? "" : "tracking-[0.02em]"}`}
                  >
                    {c.crumbCurrent}
                  </span>
                </li>
              </ol>
            </nav>

            <span className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-subtle bg-paper/85 px-4 py-2 shadow-warm-1">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-champagne" />
              <span
                className={`text-[11px] font-semibold text-brand ${
                  isHi ? "tracking-[0.05em] text-[12px]" : "uppercase tracking-[0.2em]"
                }`}
              >
                {c.pill}
              </span>
            </span>

            <h1 className="mt-5 font-display text-display-xl font-semibold leading-[1.04] text-brand">
              <span className="block">{c.headingLine1}</span>
              <span className={`block text-[#8A4155] ${isHi ? "" : "italic font-medium"}`}>
                {c.headingLine2}
              </span>
            </h1>

            <div className="mt-6 flex items-center gap-3">
              <span aria-hidden="true" className="hidden h-px w-10 bg-champagne sm:block" />
              <p className="font-tagline text-[1.05rem] italic text-brown sm:text-xl">
                {c.tagline}
              </p>
            </div>

            <p className="mt-5 max-w-xl text-body-lg leading-relaxed text-secondary">
              {c.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#collections-index"
                className="btn-primary group whitespace-nowrap !px-6 xl:!px-[1.9rem]"
              >
                {c.primaryCta}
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
              <a
                href="https://wa.me/+91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary whitespace-nowrap !px-6 xl:!px-[1.9rem]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm4.52 13.99c-.21.58-1.21 1.11-1.68 1.18-.43.06-.96.09-1.55-.1-.36-.12-.81-.27-1.4-.52-2.46-1.06-4.07-3.54-4.19-3.7-.12-.16-1-1.33-1-2.54 0-1.21.63-1.8.86-2.05.23-.25.5-.31.66-.31h.48c.15.01.36-.05.56.43.21.5.71 1.73.77 1.85.06.12.1.27.02.43-.09.16-.13.27-.25.41-.12.14-.26.32-.37.43-.13.12-.25.25-.11.5.15.25.64 1.06 1.38 1.72.94.84 1.74 1.11 1.99 1.23.25.12.4.1.54-.06.14-.16.62-.72.78-.97.17-.24.33-.2.56-.12.22.09 1.44.69 1.69.81.25.12.42.19.48.3.07.1.07.6-.14 1.18Z" />
                </svg>
                {c.secondaryCta}
              </a>
            </div>

            {/* Factual trust markers — mirrors the homepage hero */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-subtle pt-6">
              {c.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[1.3rem] font-semibold leading-none text-brand sm:text-[1.55rem]">
                    {stat.value}
                  </p>
                  <p
                    className={`mt-2 text-[11px] leading-snug text-brown sm:text-[12px] ${
                      isHi ? "tracking-normal" : "uppercase tracking-[0.14em]"
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Editorial image composition */}
          <motion.div
            data-reveal=""
            initial={{
              opacity: prefersReducedMotion ? 1 : 0,
              scale: prefersReducedMotion ? 1 : 0.96,
            }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[500px] pb-8 lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[44%] hidden h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/45 xl:block"
            />

            {/* Arch portrait with gentle 3D pointer tilt (fine pointers only) */}
            <TiltCard
              className="relative mx-auto w-[78%] max-w-[400px] sm:w-[72%]"
              innerClassName="relative h-full w-full"
              maxTilt={2.2}
            >
              <div
                aria-hidden="true"
                className="arch-frame absolute -inset-3 translate-x-3 translate-y-3 border border-champagne/80"
              />
              <div className="arch-frame relative aspect-[4/5] overflow-hidden bg-beige shadow-brand">
                <Image
                  src="/images/featured-bride.jpg"
                  alt={c.mainAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 400px, 420px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/60 px-3.5 py-2.5 backdrop-blur-sm">
                  <span aria-hidden="true" className="text-xs text-champagne">
                    ✦
                  </span>
                  <span className="text-[12.5px] font-medium text-ivory">{c.mainCaption}</span>
                </div>
              </div>
            </TiltCard>

            {/* Est. 1995 stamp */}
            <div className="absolute left-[1%] top-[7%] z-10 flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full bg-champagne text-[#4C1D2B] shadow-warm-3 ring-[6px] ring-ivory sm:left-[4%] sm:h-[96px] sm:w-[96px]">
              <span className="text-[9px] font-bold uppercase tracking-[0.22em]">EST.</span>
              <span className="font-display text-[1.45rem] font-bold leading-none sm:text-[1.7rem]">
                1995
              </span>
              <span aria-hidden="true" className="mt-1 text-[9px] leading-none">
                ✦
              </span>
            </div>

            {/* Secondary textile card */}
            <div className="absolute bottom-[15%] left-[1%] z-10 hidden w-[33%] max-w-[150px] -rotate-[4deg] overflow-hidden rounded-2xl border-[5px] border-ivory shadow-warm-3 sm:block">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/silk-sarees.jpg"
                  alt={c.secondaryAlt}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#4C1D2B]/75 px-2 py-1.5 text-center">
                  <span
                    className={`text-[9px] font-semibold text-ivory ${
                      isHi ? "" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    {c.floatTitle}
                  </span>
                </div>
              </div>
            </div>

            {/* Floating tagline card */}
            <div className="absolute -bottom-1 right-0 z-20 max-w-[236px] rounded-2xl border border-subtle bg-paper/95 px-5 py-4 shadow-warm-3 backdrop-blur sm:bottom-[3%] lg:right-[-2%]">
              <span aria-hidden="true" className="text-sm text-champagne">
                ✦
              </span>
              <p className="mt-1 font-tagline text-[15px] italic leading-snug text-brand sm:text-base">
                “{c.tagline}”
              </p>
              <p
                className={`mt-2 text-[10px] font-semibold text-brown ${
                  isHi ? "" : "uppercase tracking-[0.18em]"
                }`}
              >
                {c.floatBrand}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
