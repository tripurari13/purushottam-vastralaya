/* Purushottam Vastralaya & Dresses — Featured Collection
   Deep burgundy editorial interlude with overlapping bridal and lehenga
   photography, category chips and light-on-dark calls to action.
   Static content only — no API, pricing or stock.
*/

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";

interface FeaturedCollectionProps {
  locale: "en" | "hi";
}

const content: Record<
  string,
  {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    subheading: string;
    chips: string[];
    primaryCta: string;
    secondaryCta: string;
    mainAlt: string;
    detailAlt: string;
    mainCaption: string;
  }
> = {
  en: {
    eyebrow: "The Festive Edit",
    headingLine1: "Featured",
    headingLine2: "Collection",
    subheading:
      "A curated edit of celebration-worthy silhouettes — regal lehengas, lustrous silk sarees and finely tailored ethnic wear, chosen to make every family celebration memorable.",
    chips: ["Bridal Lehenga", "Silk Sarees", "Festive Wear"],
    primaryCta: "View Collection",
    secondaryCta: "Enquire on WhatsApp",
    mainAlt: "Bride wearing an ornate red and gold embroidered lehenga",
    detailAlt: "Intricate gold embroidery on a festive lehenga",
    mainCaption: "Bridal Lehenga",
  },
  hi: {
    eyebrow: "फेस्टिव एडिट",
    headingLine1: "फीचर्ड",
    headingLine2: "कलेक्शन",
    subheading:
      "उत्सव के खास मौकों के लिए चुनी गई शानदार पोशाकें — शाही लहंगे, चमकदार रेशमी साड़ियाँ और बारीकी से सजा जातीय पहनावा, परिवार के हर उत्सव को यादगार बनाने के लिए।",
    chips: ["ब्राइडल लहंगा", "रेशमी साड़ियाँ", "फेस्टिव वियर"],
    primaryCta: "कलेक्शन देखें",
    secondaryCta: "व्हाट्सएप पर पूछें",
    mainAlt: "सुनहरी कढ़ाई वाले शानदार लाल लहंगे में दुल्हन",
    detailAlt: "फेस्टिव लहंगे पर बारीक सुनहरी कढ़ाई",
    mainCaption: "ब्राइडल लहंगा",
  },
};

export const FeaturedCollectionSection = ({
  locale,
}: FeaturedCollectionProps) => {
  const c = content[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="featured"
      className="on-dark section relative overflow-hidden bg-gradient-to-br from-[#5C2435] via-[#702D40] to-[#431826] text-ivory"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="texture-dots-light absolute right-0 top-0 h-full w-1/2 opacity-60 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#2E0E19]/50 blur-3xl" />
        <div className="absolute left-[8%] top-10 hidden h-36 w-36 rounded-full border border-champagne/20 lg:block" />
      </div>

      <div className="container-boutique relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          {/* Copy */}
          <Reveal>
            <span
              className={`inline-flex items-center gap-3 text-[11px] font-semibold text-champagne ${
                isHi ? "tracking-[0.06em]" : "uppercase tracking-[0.22em]"
              }`}
            >
              <span aria-hidden="true" className="h-px w-8 bg-champagne/70" />
              {c.eyebrow}
            </span>

            <h2 className="mt-5 font-display text-display-lg font-semibold leading-[1.05] text-ivory">
              <span className="block">{c.headingLine1}</span>
              <span className={`block text-champagne ${isHi ? "" : "italic font-medium"}`}>
                {c.headingLine2}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-body-lg leading-relaxed text-ivory/80">
              {c.subheading}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {c.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-champagne/40 bg-ivory/[0.06] px-4 py-2 text-[12.5px] font-medium text-champagne"
                >
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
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
          </Reveal>

          {/* Image collage */}
          <Reveal delay={0.12}>
            <div className="relative mx-auto h-[440px] w-full max-w-[470px] sm:h-[540px] lg:h-[570px]">
              <div
                aria-hidden="true"
                className="absolute right-0 top-3 h-[74%] w-[70%] rounded-t-full rounded-b-[2rem] border border-champagne/30"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-8 h-40 w-40 rounded-full border border-dashed border-champagne/25"
              />

              {/* Main bridal portrait with gentle 3D pointer tilt */}
              <TiltCard
                className="absolute right-0 top-0 aspect-[4/5] w-[66%] max-w-[335px]"
                innerClassName="h-full w-full"
                maxTilt={2.4}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] border border-champagne/25 bg-[#431826] shadow-[0_30px_70px_-24px_rgba(24,6,12,0.9)]">
                  <Image
                    src="/images/featured-bride.jpg"
                    alt={c.mainAlt}
                    fill
                    sizes="(max-width: 640px) 66vw, 335px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C16]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 [text-shadow:0_1px_10px_rgba(26,6,12,0.6)]">
                    <span aria-hidden="true" className="text-champagne">✦</span>
                    <span
                      className={`text-[10.5px] font-semibold text-ivory ${
                        isHi ? "" : "uppercase tracking-[0.18em]"
                      }`}
                    >
                      {c.mainCaption}
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Overlapping detail image with gentle 3D pointer tilt */}
              <TiltCard
                className="absolute bottom-0 left-0 aspect-[4/5] w-[43%] max-w-[215px]"
                innerClassName="h-full w-full"
                maxTilt={2.8}
              >
                <div className="relative h-full w-full -rotate-3 overflow-hidden rounded-[1.5rem] border-[6px] border-[#5C2435] bg-[#431826] shadow-[0_26px_60px_-22px_rgba(24,6,12,0.9)]">
                  <Image
                    src="/images/featured-lehenga.jpg"
                    alt={c.detailAlt}
                    fill
                    sizes="(max-width: 640px) 43vw, 215px"
                    className="object-cover object-center"
                  />
                </div>
              </TiltCard>

              {/* Floating champagne seal */}
              <div className="absolute left-[4%] top-[6%] flex h-[82px] w-[82px] -rotate-6 flex-col items-center justify-center rounded-full bg-champagne text-center text-[#4C1D2B] shadow-warm-3 ring-[6px] ring-[#5C2435] sm:left-[8%] sm:h-[96px] sm:w-[96px]">
                <span className="text-[8px] font-bold uppercase tracking-[0.2em]">Since</span>
                <span className="font-display text-[1.45rem] font-bold leading-none sm:text-[1.7rem]">
                  1995
                </span>
                <span aria-hidden="true" className="mt-1 text-[9px] leading-none">✦</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
