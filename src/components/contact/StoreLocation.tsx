/* Purushottam Vastralaya & Dresses — Contact: Store Location
   Premium Find Our Store section with Google Maps integration.
   Uses centralized STORE_GOOGLE_MAPS_URL configuration.
   Falls back to a branded map-preview panel when no embed URL is available.
*/

"use client";

import Link from "next/link";
import { Reveal } from "@/components/homepage/Reveal";
import { STORE_ADDRESS, STORE_GOOGLE_MAPS_EMBED_URL, STORE_GOOGLE_MAPS_URL } from "@/lib/content/store-location";

interface StoreLocationProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Find Our Store",
    heading: "Find Our Store",
    subheading: "We look forward to welcoming you.",
    address: STORE_ADDRESS,
    addressHi: "बेनिपुर, दरभंगा, बिहार, भारत",
    visitHere: "Visit Here",
    visitHereHi: "यहां आएं",
    clickForLocation: "Click for Location",
    clickForLocationHi: "स्थान देखें",
    mapNote: "Opening in a new tab",
    mapNoteHi: "नए टैब में खुलेगा",
  },
  hi: {
    eyebrow: "हमारा स्टोर ढूंढें",
    heading: "हमारा स्टोर ढूंढें",
    subheading: "आपका स्वागत करने की प्रतीक्षा है।",
    address: STORE_ADDRESS,
    addressHi: "बेनिपुर, दरभंगा, बिहार, भारत",
    visitHere: "यहां आएं",
    visitHereHi: "यहां आएं",
    clickForLocation: "स्थान देखें",
    clickForLocationHi: "स्थान देखें",
    mapNote: "नए टैब में खुलेगा",
    mapNoteHi: "नए टैब में खुलेगा",
  },
} as const;

export const StoreLocation = ({ locale }: StoreLocationProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";
  const hasEmbed = STORE_GOOGLE_MAPS_EMBED_URL !== null && STORE_GOOGLE_MAPS_EMBED_URL.length > 0;

  return (
    <section
      id="store-location"
      className="relative scroll-mt-16 overflow-hidden bg-ivory"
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
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 items-start">
            {/* Map container */}
            <div className="relative rounded-[2.5rem] overflow-hidden border border-subtle bg-beige shadow-warm-3 aspect-[16/9] lg:aspect-[4/3]">
              {hasEmbed ? (
                <iframe
                  title="Store location"
                  src={STORE_GOOGLE_MAPS_EMBED_URL!}
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <>
                  {/* Branded map-preview panel */}
                  <div className="absolute inset-0 bg-gradient-to-br from-beige via-[#E9DFD0] to-[#DCCFBB]">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--color-champagne),transparent_70%)]" />
                    <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 sm:p-12 text-center">
                      <div className="mb-6 flex items-center justify-center gap-3">
                        <div className="w-16 h-16 rounded-full border-4 border-brand bg-ivory flex items-center justify-center">
                          <span className="text-[32px]">📍</span>
                        </div>
                        <span
                          className={`font-display text-[1.5rem] font-semibold text-brand ${isHi ? "leading-[1.35]" : "leading-[1.12]"}`}
                        >
                          Store Location
                        </span>
                      </div>
                      <p className="mb-8 text-[15px] leading-relaxed text-cocoa max-w-md mx-auto">
                        {isHi
                          ? "बेनिपुर, दरभंगा, बिहार, भारत में स्थित हमारा स्टोर। Google Maps पर स्थान देखें।"
                          : "Our store is located in Benipur, Darbhanga, Bihar, India. View the location on Google Maps."}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                          href={STORE_GOOGLE_MAPS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary group whitespace-nowrap"
                        >
                          {isHi ? c.visitHereHi : c.visitHere}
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
                        <Link
                          href={STORE_GOOGLE_MAPS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary whitespace-nowrap"
                        >
                          {isHi ? c.clickForLocationHi : c.clickForLocation}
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
                      </div>
                      <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-brown/70">
                        {isHi ? c.mapNoteHi : c.mapNote}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Address details */}
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center gap-2">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand/10 text-brand">
                    <span className="text-[20px]">📍</span>
                  </div>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-semibold text-brand leading-snug">
                      {isHi ? "हमारा पता" : "Our Address"}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-secondary">
                      {isHi ? c.addressHi : c.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-subtle/50">
                <p className="text-[13px] leading-relaxed text-secondary">
                  {isHi
                    ? "हमारा पारंपरिक वस्त्रालय बेनिपुर, दरभंगा, बिहार, भारत में स्थित है। महिलाओं, पुरुषों और बच्चों के लिए परंपरागत वस्त्र और रेडीमेड पहनावा उपलब्ध है।"
                    : "Our traditional vastralaya is located in Benipur, Darbhanga, Bihar, India. Traditional textiles and readymade wear for women, men and children available."}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
