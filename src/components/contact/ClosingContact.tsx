/* Purushottam Vastralaya & Dresses — Contact: Closing Contact Section
   Elegant closing section with official logo, tagline, and location CTA.
   Reuses existing BrandLogo component — logo remains unchanged.
*/

import { BrandLogo } from "@/components/brand/logo";
import { Reveal } from "@/components/homepage/Reveal";
import Link from "next/link";
import { STORE_GOOGLE_MAPS_URL } from "@/lib/content/store-location";

interface ClosingContactProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Since 1995",
    heading: "We Look Forward to Welcoming You",
    body: "From our family to yours — visit our store in Benipur, Darbhanga, Bihar, India and discover timeless sarees, ethnic wear, bridal lehengas, men's tailoring, kids' favourites, unstitched fabrics and warm winter layers.",
    tagline: "The Legacy of Truth Since 1995",
    brand: "Purushottam Vastralaya & Dresses",
    visitStore: "Visit Our Store",
    visitStoreHi: "हमारे स्टोर पर आएं",
    mapNote: "Opens Google Maps in a new tab",
    mapNoteHi: "नए टैब में Google Maps खुलेगा",
  },
  hi: {
    eyebrow: "1995 से",
    heading: "आपका स्वागत करने की प्रतीक्षा है",
    body: "हमारे परिवार से आपके परिवार तक — बेनिपुर, दरभंगा, बिहार, भारत में हमारे स्टोर पर आएं और कालातीत साड़ियाँ, जातीय पहनावा, ब्राइडल लहंगे, पुरुषों की सिलाई, बच्चों के पसंदीदा परिधान, अनस्टिच्ड कपड़े और सर्दियों की गर्म परतें खोजें।",
    tagline: "The Legacy of Truth Since 1995",
    brand: "Purushottam Vastralaya & Dresses",
    visitStore: "हमारे स्टोर पर आएं",
    visitStoreHi: "हमारे स्टोर पर आएं",
    mapNote: "नए टैब में Google Maps खुलेगा",
    mapNoteHi: "नए टैब में Google Maps खुलेगा",
  },
} as const;

export const ClosingContact = ({ locale }: ClosingContactProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="closing-contact"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-paper to-[#F3E8D2]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-brand/[0.06] blur-3xl" />
        <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-champagne/25 blur-3xl" />
        <div className="texture-dots absolute bottom-0 left-0 h-64 w-64 opacity-30" />
        <div className="texture-dots absolute right-0 top-0 h-64 w-64 opacity-30 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
      </div>

      <div className="container-boutique relative z-10 py-20 sm:py-24 lg:py-28">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <BrandLogo variant="stacked" width={92} locale={locale} className="mx-auto" />

          <span className="mt-9 inline-flex items-center gap-3 text-[11px] font-semibold text-brand">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <span className={isHi ? "tracking-[0.06em]" : "uppercase tracking-[0.22em]"}>
              {c.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
          </span>

          <h2
            id="closing-contact-heading"
            className={`mt-5 font-display text-heading-1 font-semibold text-brand ${
              isHi ? "leading-[1.4]" : "leading-[1.14]"
            }`}
          >
            {c.heading}
          </h2>

          <div className="mt-7 flex w-full max-w-xl items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-champagne" />
            <span aria-hidden="true" className="text-[11px] text-[#B08A4C]">✦</span>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-champagne" />
          </div>

          <p className="mt-5 font-tagline text-[1.35rem] italic leading-snug text-brand sm:text-[1.65rem]">
            “{c.tagline}”
          </p>
          <p
            className={`mt-2 text-[10.5px] font-semibold text-brown ${
              isHi ? "" : "uppercase tracking-[0.22em]"
            }`}
          >
            {c.brand}
          </p>

          <p className="mt-6 max-w-2xl text-body-lg leading-relaxed text-secondary">
            {c.body}
          </p>

          <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href={STORE_GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group whitespace-nowrap"
            >
              {isHi ? c.visitStoreHi : c.visitStore}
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
                  d="M12 19V5m-5 5 5-5 5 5"
                />
              </svg>
            </Link>
            <p className="mt-3 sm:mt-0 sm:ml-4 text-[11px] uppercase tracking-[0.2em] text-brown/70">
              {isHi ? c.mapNoteHi : c.mapNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
