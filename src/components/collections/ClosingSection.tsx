/* Purushottam Vastralaya & Dresses — Collections: Closing Brand Section (Phase 4)
   Warm ivory/champagne closing moment: official logo lockup, headline, the
   exact official tagline (unchanged in both locales), enquiry CTAs and a
   transparent editorial-imagery note. The existing site footer follows from
   the locale layout — nothing is duplicated here.
*/

import { BrandLogo } from "@/components/brand/logo";
import { Reveal } from "@/components/homepage/Reveal";
import type { CollectionLocale } from "@/lib/content/collections";

interface ClosingSectionProps {
  locale: CollectionLocale;
}

const copy = {
  en: {
    eyebrow: "Since 1995",
    heading: "Every thread tells a story. Come find yours.",
    body: "From our family to yours — explore timeless sarees, ethnic and formal wear, festive favourites for kids, unstitched fabrics and warm winter layers, all under one roof.",
    tagline: "The Legacy of Truth Since 1995",
    brand: "Purushottam Vastralaya & Dresses",
    primaryCta: "Browse the Collections",
    secondaryCta: "Enquire on WhatsApp",
    backToTop: "Back to top",
    noteLabel: "A note on imagery",
    note: "Photographs on this page are editorial and for illustration only; they do not represent current inventory, prices, discounts, ratings or availability. Product availability may vary — please enquire in store or on WhatsApp.",
  },
  hi: {
    eyebrow: "1995 से",
    heading: "हर ताना-बाना एक कहानी कहता है — आइए, अपना पसंदीदा अंदाज़ चुनें।",
    body: "हमारे परिवार से आपके परिवार तक — कालातीत साड़ियाँ, जातीय और फॉर्मल पहनावा, बच्चों की त्योहारी पसंद, अनस्टिच्ड कपड़े और सर्दियों की गर्म परतें, सब एक ही छत के नीचे।",
    tagline: "The Legacy of Truth Since 1995",
    brand: "Purushottam Vastralaya & Dresses",
    primaryCta: "कलेक्शन देखें",
    secondaryCta: "व्हाट्सएप पर पूछें",
    backToTop: "ऊपर जाएँ",
    noteLabel: "तस्वीरों के बारे में एक नोट",
    note: "इस पृष्ठ की तस्वीरें केवल संपादकीय और उदाहरण के लिए हैं; ये वर्तमान स्टॉक, कीमतों, छूट, रेटिंग या उपलब्धता को नहीं दर्शाती हैं। उपलब्धता भिन्न हो सकती है — कृपया स्टोर पर या व्हाट्सएप पर पूछें।",
  },
} as const;

export const ClosingSection = ({ locale }: ClosingSectionProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="collections-closing"
      aria-labelledby="collections-closing-heading"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-paper to-[#F3E8D2]"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-brand/[0.06] blur-3xl" />
        <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-champagne/25 blur-3xl" />
        <div className="texture-dots absolute bottom-0 left-0 h-64 w-64 opacity-30" />
        <div className="texture-dots absolute right-0 top-0 h-64 w-64 opacity-30 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
        <div className="absolute left-1/2 top-[38%] hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/35 lg:block" />
        <div className="absolute left-1/2 top-[38%] hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/10 lg:block" />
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
            id="collections-closing-heading"
            className={`mt-5 font-display text-heading-1 font-semibold text-brand ${
              isHi ? "leading-[1.4]" : "leading-[1.14]"
            }`}
          >
            {c.heading}
          </h2>

          <div className="mt-7 flex w-full max-w-xl items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-champagne" />
            <span aria-hidden="true" className="text-[11px] text-[#B08A4C]">
              ✦
            </span>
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
            <a href="#collections-index" className="btn-primary group whitespace-nowrap">
              {c.primaryCta}
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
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
            </a>
            <a
              href="https://wa.me/+91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm4.52 13.99c-.21.58-1.21 1.11-1.68 1.18-.43.06-.96.09-1.55-.1-.36-.12-.81-.27-1.4-.52-2.46-1.06-4.07-3.54-4.19-3.7-.12-.16-1-1.33-1-2.54 0-1.21.63-1.8.86-2.05.23-.25.5-.31.66-.31h.48c.15.01.36-.05.56.43.21.5.71 1.73.77 1.85.06.12.1.27.02.43-.09.16-.13.27-.25.41-.12.14-.26.32-.37.43-.13.12-.25.25-.11.5.15.25.64 1.06 1.38 1.72.94.84 1.74 1.11 1.99 1.23.25.12.4.1.54-.06.14-.16.62-.72.78-.97.17-.24.33-.2.56-.12.22.09 1.44.69 1.69.81.25.12.42.19.48.3.07.1.07.6-.14 1.18Z" />
              </svg>
              {c.secondaryCta}
            </a>
          </div>

          <a
            href="#top"
            className="no-underline mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[12.5px] font-semibold text-brown transition-colors duration-300 hover:text-brand"
          >
            <svg
              className="h-3.5 w-3.5"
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
            {c.backToTop}
          </a>

          <div className="mt-12 w-full rounded-2xl border border-subtle bg-paper/75 px-5 py-4 text-center shadow-warm-1 sm:px-7">
            <p
              className={`text-[10px] font-semibold text-[#8A6A3B] ${
                isHi ? "" : "uppercase tracking-[0.2em]"
              }`}
            >
              {c.noteLabel}
            </p>
            <p className="mx-auto mt-1.5 max-w-2xl text-[12px] leading-relaxed text-brown">
              {c.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
