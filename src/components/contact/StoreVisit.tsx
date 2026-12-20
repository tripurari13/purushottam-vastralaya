/* Purushottam Vastralaya & Dresses — Contact: Store Visit
   Premium store-visit presentation encouraging customers to visit
   the physical store. Uses existing assets only — no fabricated
   store interiors or customer experiences.
*/

"use client";

import Link from "next/link";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import { STORE_GOOGLE_MAPS_URL } from "@/lib/content/store-location";

interface StoreVisitProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Experience Our Store",
    heading: "Experience Our Store",
    subheading:
      "Discover our collections and experience our world of clothing in person.",
    leftBody:
      "Step into our traditional vastralaya in Benipur, Darbhanga. Browse handpicked sarees, ethnic wear, bridal lehengas, men's tailoring, kids' festive wear, unstitched fabrics and warm winter layers — all under one roof.",
    rightBody:
      "Our team will be delighted to guide you through our collections and help you find exactly what you're looking for.",
    visitCta: "Visit Our Store",
    visitCtaHi: "हमारे स्टोर पर आएं",
    mapNote: "Opens Google Maps in a new tab",
    mapNoteHi: "नए टैब में Google Maps खुलेगा",
  },
  hi: {
    eyebrow: "हमारे स्टोर का अनुभव",
    heading: "हमारे स्टोर का अनुभव",
    subheading:
      "हमारे संग्रहों को खोजें और व्यक्तिगत रूप से हमारे परिधानों की दुनिया का अनुभव करें।",
    leftBody:
      "बेनिपुर, दरभंगा में अपने पारंपरिक वस्त्रालय में कदम रखें। चुनिंदा साड़ियाँ, जातीय पहनावा, ब्राइडल लहंगे, पुरुषों की सिलाई, बच्चों का उत्सव पहनावा, अनस्टिच्ड कपड़े और सर्दियों की गर्म परतें — सब एक ही छत के नीचे।",
    rightBody:
      "हमारी टीम आपको हमारे संग्रहों के माध्यम से मार्गदर्शन करने और आपको ठीक वही ढूंढने में मदद करने में प्रसन्न होगी जो आप ढूंढ रहे हैं।",
    visitCta: "हमारे स्टोर पर आएं",
    visitCtaHi: "हमारे स्टोर पर आएं",
    mapNote: "नए टैब में Google Maps खुलेगा",
    mapNoteHi: "नए टैब में Google Maps खुलेगा",
  },
} as const;

export const StoreVisit = ({ locale }: StoreVisitProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="store-visit"
      className="relative scroll-mt-16 overflow-hidden bg-[#F1E8D9]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -left-20 top-[46%] h-80 w-80 rounded-full bg-brand/[0.05] blur-3xl" />
        <div className="texture-dots absolute left-0 top-0 h-64 w-64 opacity-30" />
      </div>

      <div className="container-boutique relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
        <Reveal>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="font-display text-[2.3rem] font-semibold leading-none sm:text-[2.85rem] text-[#B08A4C]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 sm:w-14 bg-champagne"
            />
            <span
              className={`text-[11px] font-semibold sm:text-[12px] ${isHi ? "tracking-[0.04em]" : "uppercase tracking-[0.22em]"} text-brand`}
            >
              {c.eyebrow}
            </span>
          </div>

          <h2 className="mt-5 font-display text-display-lg font-semibold text-brand leading-[1.06]">
            {c.heading}
          </h2>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-secondary">
            {c.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="font-display text-[1.5rem] font-semibold text-brand leading-snug sm:text-[1.8rem]">
                {isHi ? "पारंपरिक वस्त्रालय" : "Traditional Vastralaya"}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-secondary">
                {c.leftBody}
              </p>
            </div>

            <div className="order-1 lg:order-2 relative mx-auto w-full max-w-[460px] sm:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -right-3 top-6 hidden h-[84%] w-[84%] rounded-[2rem] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative w-[90%]" innerClassName="relative" maxTilt={2.4}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                  <img
                    src="/images/store-shelves.jpg"
                    alt="Store shelves with garments and fabrics"
                    className="object-cover object-center w-full h-full"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/50 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3.5 py-3 backdrop-blur-sm">
                      <span aria-hidden="true" className="text-champagne">✦</span>
                      <span className="text-[12px] font-medium text-ivory">
                        Welcome to Our Store
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-start lg:gap-16">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand/10 text-brand mt-1">
                <span className="text-[20px]">🏪</span>
              </div>
              <div>
                <h3 className="font-display text-[1.25rem] font-semibold text-brand leading-snug">
                  {isHi ? "स्टोर पर आएं" : "Visit Our Store"}
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-secondary">
                  {isHi
                    ? "बेनिपुर, दरभंगा, बिहार, भारत में हमारा स्टोर परंपरागत वस्त्र और रेडीमेड पहनावा के लिए आपका इंतजार कर रहा है।"
                    : "Our store in Benipur, Darbhanga, Bihar, India awaits you with traditional textiles and readymade wear."}
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-0">
              <Link
                href={STORE_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group whitespace-nowrap"
              >
                {isHi ? c.visitCtaHi : c.visitCta}
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M13 7l5 5m0 0l-5 5m5-5L6 15"
                  />
                </svg>
              </Link>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-brown/70">
                {isHi ? c.mapNoteHi : c.mapNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
