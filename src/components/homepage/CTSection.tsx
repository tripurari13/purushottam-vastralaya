/* Purushottam Vastralaya & Dresses — Closing Call to Action
   Burgundy finale with ivory medallion logo, display heading, exact official
   tagline and light-on-dark conversion buttons.
*/

import Link from "next/link";
import { BrandLogo } from "@/components/brand/logo";
import { Reveal } from "@/components/homepage/Reveal";

interface CTSectionProps {
  locale: "en" | "hi";
}

const content: Record<
  string,
  {
    eyebrow: string;
    heading: string;
    tagline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
  }
> = {
  en: {
    eyebrow: "Purushottam Vastralaya & Dresses",
    heading: "Discover Timeless Elegance",
    tagline: "The Legacy of Truth Since 1995",
    subheading:
      "Explore complete family fashion — from Indian ethnic wear to fabrics and winter essentials — and experience personal boutique service.",
    primaryCta: "Explore the Collection",
    secondaryCta: "Enquire on WhatsApp",
  },
  hi: {
    eyebrow: "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस",
    heading: "कालातीत सुंदरता की खोज करें",
    tagline: "The Legacy of Truth Since 1995",
    subheading:
      "भारतीय जातीय पहनावे से लेकर कपड़ों और सर्दियों की ज़रूरतों तक — पूरे परिवार का फैशन देखें और व्यक्तिगत बुटीक सेवा का अनुभव करें।",
    primaryCta: "कलेक्शन देखें",
    secondaryCta: "व्हाट्सएप पर पूछें",
  },
};

export const CTSection = ({ locale }: CTSectionProps) => {
  const c = content[locale];
  const isHi = locale === "hi";

  return (
    <section className="on-dark section relative overflow-hidden bg-gradient-to-br from-[#431826] via-[#5C2435] to-[#702D40] text-ivory">
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="texture-dots-light absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/15" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-champagne/15" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-champagne/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#2E0E19]/60 blur-3xl" />
        <span className="absolute -bottom-10 right-6 hidden select-none font-display text-[180px] font-semibold leading-none text-ivory/[0.035] lg:block">
          1995
        </span>
      </div>

      <div className="container-boutique relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 inline-flex h-[84px] w-[84px] items-center justify-center rounded-full border border-champagne/45 bg-ivory p-3 shadow-warm-3 ring-8 ring-champagne/10">
            <BrandLogo variant="monogram" width={54} locale={locale} />
          </div>

          <p
            className={`text-[11px] font-semibold text-champagne ${
              isHi ? "tracking-[0.08em]" : "uppercase tracking-[0.24em]"
            }`}
          >
            {c.eyebrow}
          </p>

          <h2 className="mt-4 font-display text-display-lg font-semibold leading-[1.08] text-ivory">
            {c.heading}
          </h2>

          <p className="mt-4 font-tagline text-xl italic text-champagne sm:text-2xl">
            “{c.tagline}”
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-ivory/80">
            {c.subheading}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link href={`/${locale}/#collections`} className="btn-light group">
              {c.primaryCta}
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Link>
            <a
              href="https://wa.me/+91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              {c.secondaryCta}
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-champagne/70">
            <span aria-hidden="true" className="h-px w-12 bg-champagne/30" />
            <span aria-hidden="true" className="text-xs">✦</span>
            <span aria-hidden="true" className="h-px w-12 bg-champagne/30" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
