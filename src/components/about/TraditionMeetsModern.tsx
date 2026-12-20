/* Purushottam Vastralaya & Dresses — About: Tradition Meets Modern Fashion
   Shows how the business expands from traditional unstitched clothing into
   readymade fashion while preserving its Vastralaya identity.
*/

import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import Image from "next/image";

interface TraditionMeetsModernProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Tradition Meets Modern Fashion",
    heading: "From the Loom to the Wardrobe",
    intro:
      "Purushottam Vastralaya & Dresses began with unstitched cloth — suit materials, shirting and suiting chosen to be tailored. Today, readymade kurtas, sarees and festive wear sit alongside the bolts of fabric, each honoring the same Vastralaya identity.",
    leftBody:
      "The unstitched tradition continues. Suit materials, shirting, suiting and embellished fabrics — each chosen for texture, fall and finish, ready to become something uniquely yours.",
    rightBody:
      "Readymade fashion arrives. Kurtas, sarees, lehengas and ethnic ensembles for every generation — designed for ease, made to last.",
    imageAltLeft: "Stacks of unstitched suit materials on wooden shelves",
    imageAltRight: "Readymade festive wear arranged in the boutique",
    leftCaption: "Unstitched Tradition",
    rightCaption: "Readymade Today",
  },
  hi: {
    eyebrow: "पारंपरिक से आधुनिक फैशन",
    heading: "करघे से अलमारी तक",
    intro:
      "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस की शुरुआत अनस्टिच्ड कपड़े से हुई — सूट मटेरियल, शर्टिंग और सूटिंग जिसे सिलवाने के लिए चुना गया। आज, रेडीमेड कुर्ते, साड़ियाँ और उत्सव पहनावा कपड़ों के ढेर के साथ मौजूद हैं, प्रत्येक उसी वस्त्रालय पहचान का सम्मान करते हुए।",
    leftBody:
      "अनस्टिच्ड परंपरा जारी है। सूट मटेरियल, शर्टिंग, सूटिंग और सजे हुए कपड़े — प्रत्येक बनावट, गिरावट और फिनिश के लिए चुना गया, आपके अपने अंदाज़ में ढलने के लिए तैयार।",
    rightBody:
      "रेडीमेड फैशन आ गया है। हर पीढ़ी के लिए कुर्ते, साड़ियाँ, लहंगे और जातीय पोशाकें — आसानी के लिए डिज़ाइन की गई, लंबे समय तक चलने के लिए बनी।",
    imageAltLeft: "लकड़ी की अलमारियों पर अनस्टिच्ड सूट मटेरियल के ढेर",
    imageAltRight: "बुटीक में सजा रेडीमेड उत्सव पहनावा",
    leftCaption: "अनस्टिच्ड परंपरा",
    rightCaption: "आज का रेडीमेड",
  },
} as const;

export const TraditionMeetsModern = ({ locale }: TraditionMeetsModernProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="tradition-modern"
      className="relative scroll-mt-16 overflow-hidden bg-[#F1E8D9]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -left-20 top-[46%] h-80 w-80 rounded-full bg-brand/[0.05] blur-3xl" />
        <div className="texture-dots absolute left-0 top-0 h-64 w-64 opacity-30" />
      </div>

      <div className="container-boutique relative z-10 pt-16 sm:pt-20 lg:pt-24">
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
            {c.intro}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="font-display text-[1.5rem] font-semibold text-brand leading-snug sm:text-[1.8rem]">
                {c.leftCaption}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-secondary">
                {c.leftBody}
              </p>
            </div>

            <div className="order-1 lg:order-2 relative mx-auto w-full max-w-[420px]">
              <div
                aria-hidden="true"
                className="absolute -left-3 top-6 hidden h-[84%] w-[84%] rounded-[2rem] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative w-[88%]" innerClassName="relative" maxTilt={2.4}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                  <Image
                    src="/images/store-shelves.jpg"
                    alt={c.imageAltLeft}
                    fill
                    sizes="(max-width: 1024px) 82vw, 360px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3.5 py-3 backdrop-blur-sm">
                      <span aria-hidden="true" className="text-champagne">✦</span>
                      <span className="text-[12px] font-medium text-ivory">
                        {c.leftCaption}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 items-center">
            <div className="order-1 lg:order-1">
              <h3 className="font-display text-[1.5rem] font-semibold text-brand leading-snug sm:text-[1.8rem]">
                {c.rightCaption}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-secondary">
                {c.rightBody}
              </p>
            </div>

            <div className="order-2 lg:order-2 relative mx-auto w-full max-w-[420px] sm:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -right-3 top-6 hidden h-[84%] w-[84%] rounded-[2rem] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative w-[88%]" innerClassName="relative" maxTilt={2.4}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                  <Image
                    src="/images/featured-lehenga.jpg"
                    alt={c.imageAltRight}
                    fill
                    sizes="(max-width: 1024px) 82vw, 360px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3.5 py-3 backdrop-blur-sm">
                      <span aria-hidden="true" className="text-champagne">✦</span>
                      <span className="text-[12px] font-medium text-ivory">
                        {c.rightCaption}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
