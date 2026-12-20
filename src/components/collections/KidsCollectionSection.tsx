/* Purushottam Vastralaya & Dresses — Collections: Kids' Collection (Phase 4)
   Bright paper section with two subgroup presentations:
   01 Ethnic Wear             — ivory split, festive lehenga portraits + soft cards
   02 Daily & Casual Wear     — warm beige "play" panel, typographic composition
                                with concentric rings and an oversized index mark
   All category names come from src/lib/content/collections.ts.
*/

import Image from "next/image";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import { GroupHeader } from "./GroupHeader";
import { SubgroupHeading } from "./SubgroupHeading";
import { CollectionItemList } from "./CollectionItemList";
import {
  getCollectionGroup,
  getCollectionSubgroup,
  type CollectionLocale,
} from "@/lib/content/collections";

interface KidsCollectionSectionProps {
  locale: CollectionLocale;
}

const copy = {
  en: {
    ethnicMainAlt:
      "Young girl in a festive orange lehenga with traditional jewellery and a potli bag",
    ethnicDetailAlt:
      "Young girl in a green and gold embellished lehenga standing beside a fountain",
    ethnicCaption: "Little celebrations",
    ethnicFootnote:
      "Twirl-worthy ethnic looks for festivals, weddings and family portraits.",
    casualBadge: "For play & every day",
    casualNote:
      "Comfort-first everyday wear for boys and girls — easy to move in and easy to love.",
    casualMark: "02",
  },
  hi: {
    ethnicMainAlt:
      "पारंपरिक आभूषणों और पोटली बैग के साथ त्योहारी नारंगी लहंगे में बच्ची",
    ethnicDetailAlt: "फव्वारे के पास हरे और सुनहरे रंग के सजे लहंगे में बच्ची",
    ethnicCaption: "नन्हे उत्सव",
    ethnicFootnote:
      "त्योहारों, शादियों और पारिवारिक तस्वीरों के लिए घूमने-फिरने लायक जातीय अंदाज़।",
    casualBadge: "खेल और हर रोज़ के लिए",
    casualNote:
      "लड़कों और लड़कियों के लिए आराम को प्राथमिकता देने वाले रोज़मर्रा के कपड़े — चलने-फिरने और खेलने में पूरी सहजता।",
    casualMark: "02",
  },
} as const;

export const KidsCollectionSection = ({ locale }: KidsCollectionSectionProps) => {
  const group = getCollectionGroup("kids-collection");
  const ethnic = getCollectionSubgroup(group, "kids-ethnic-wear");
  const casual = getCollectionSubgroup(group, "kids-daily-casual-wear");
  const t = copy[locale];
  const isHi = locale === "hi";

  const headingId = "collections-kids-heading";
  const jumpLinks = group.subgroups.map((subgroup) => ({
    anchor: subgroup.anchor,
    label: subgroup.name[locale],
  }));

  return (
    <section
      id={group.anchor}
      aria-labelledby={headingId}
      className="relative scroll-mt-16 overflow-hidden bg-surface"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -left-20 top-[46%] h-80 w-80 rounded-full bg-brand/[0.05] blur-3xl" />
        <div className="texture-dots absolute left-0 top-0 h-64 w-64 opacity-30" />
      </div>

      <div className="container-boutique relative z-10 pt-16 sm:pt-20 lg:pt-24">
        <GroupHeader
          locale={locale}
          index={group.index}
          eyebrow={group.eyebrow[locale]}
          title={group.title[locale]}
          intro={group.intro[locale]}
          headingId={headingId}
          jumpLinks={jumpLinks}
        />
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 01 — Ethnic Wear                                                 */}
      {/* ---------------------------------------------------------------- */}
      <div
        id={ethnic.anchor}
        className="container-boutique relative z-10 scroll-mt-16 pb-14 pt-2 lg:pb-20"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[420px] pb-8">
              <div
                aria-hidden="true"
                className="arch-frame absolute -left-3 top-5 hidden h-[82%] w-[80%] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative w-[84%]" innerClassName="relative" maxTilt={2.4}>
                <div className="arch-frame relative aspect-[4/5] overflow-hidden bg-beige shadow-soft">
                  <Image
                    src="/images/collection-kids.jpg"
                    alt={t.ethnicMainAlt}
                    fill
                    sizes="(max-width: 1024px) 80vw, 350px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-[36%] flex items-center gap-2 rounded-xl border border-ivory/15 bg-[#3A1420]/65 px-3 py-2 backdrop-blur-sm">
                    <span aria-hidden="true" className="shrink-0 text-[11px] text-champagne">
                      ✦
                    </span>
                    <span className="text-[11.5px] font-medium leading-snug text-ivory sm:text-[12.5px]">
                      {t.ethnicCaption}
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Second festive look */}
              <div className="absolute bottom-0 right-0 w-[40%] max-w-[170px] rotate-2 overflow-hidden rounded-2xl border-[6px] border-surface shadow-warm-3">
                <div className="relative aspect-[4/5] bg-beige">
                  <Image
                    src="/images/featured-lehenga.jpg"
                    alt={t.ethnicDetailAlt}
                    fill
                    sizes="(max-width: 1024px) 36vw, 160px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SubgroupHeading
              locale={locale}
              index="01"
              kicker={ethnic.kicker[locale]}
              title={ethnic.name[locale]}
              tagline={ethnic.tagline[locale]}
              headingId="collections-kids-ethnic-heading"
            />
            <CollectionItemList
              items={ethnic.items}
              locale={locale}
              variant="cards"
              className="mt-7 max-w-xl"
            />
            <p className="mt-5 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-brown">
              <span aria-hidden="true" className="mt-2 h-px w-7 shrink-0 bg-champagne" />
              {t.ethnicFootnote}
            </p>
          </Reveal>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 02 — Daily & Casual Wear                                         */}
      {/* ---------------------------------------------------------------- */}
      <div className="container-boutique relative z-10 pb-16 lg:pb-24">
        <Reveal>
          <div
            id={casual.anchor}
            className="relative scroll-mt-16 overflow-hidden rounded-[2rem] border border-subtle/80 bg-[#F1E8D9] px-6 py-9 shadow-warm-1 sm:px-10 sm:py-11 lg:px-14 lg:py-14"
          >
            {/* Playful typographic backdrop */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="texture-dots absolute bottom-0 right-0 h-56 w-56 opacity-40" />
              <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-champagne/60" />
              <div className="absolute -right-6 -top-10 h-44 w-44 rounded-full border border-dashed border-brand/15" />
              <span className="absolute -bottom-8 right-4 select-none font-display text-[8.5rem] font-semibold leading-none text-brand/[0.07] sm:right-10 sm:text-[11rem]">
                {t.casualMark}
              </span>
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
              <div>
                <SubgroupHeading
                  locale={locale}
                  index="02"
                  kicker={casual.kicker[locale]}
                  title={casual.name[locale]}
                  tagline={casual.tagline[locale]}
                  headingId="collections-kids-casual-heading"
                />
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-champagne/70 bg-paper/85 px-4 py-2 shadow-warm-1">
                  <span aria-hidden="true" className="text-[11px] text-[#B08A4C]">
                    ✦
                  </span>
                  <span
                    className={`text-[11px] font-semibold text-brand ${
                      isHi ? "tracking-[0.03em]" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    {t.casualBadge}
                  </span>
                </span>
                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-brown">
                  {t.casualNote}
                </p>
              </div>

              <CollectionItemList
                items={casual.items}
                locale={locale}
                variant="cards"
                className="relative"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
