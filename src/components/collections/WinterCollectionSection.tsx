/* Purushottam Vastralaya & Dresses — Collections: Winter Wear & Accessories (Phase 4)
   Deep burgundy closing chapter for the catalogue:
   - seven winter categories as a dark ledger with short descriptors
   - shawl portrait with a floating warm-notes card and a "Wrapped in warmth" pill
   All category names come from src/lib/content/collections.ts.
*/

import Image from "next/image";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import { GroupHeader } from "./GroupHeader";
import { CollectionItemList } from "./CollectionItemList";
import { getCollectionGroup, type CollectionLocale } from "@/lib/content/collections";

interface WinterCollectionSectionProps {
  locale: CollectionLocale;
}

const copy = {
  en: {
    imageAlt:
      "Woman seen from behind, draped in a patterned woven shawl in earthy brown and gold tones",
    imageCaption: "Wrapped in warmth",
    listLabel: "Winter wear and accessories",
    cardTitle: "Warm Layers",
    cardSub: "For chilly mornings, festive evenings and everyday winter comfort.",
    footnote: "Something warm for every member of the family.",
    cardMark: "05",
  },
  hi: {
    imageAlt:
      "पीछे से दिखती महिला, गर्म भूरे और सुनहरे रंग की नक्काशीदार बुनी शॉल में लिपटी",
    imageCaption: "गर्माहट में लिपटा अंदाज़",
    listLabel: "विंटर वियर और एक्सेसरीज़",
    cardTitle: "गर्म परतें",
    cardSub: "ठंडी सुबहों, उत्सवी शामों और सर्दियों के रोज़मर्रा के सुकून के लिए।",
    footnote: "परिवार के हर सदस्य के लिए कुछ गर्माहट।",
    cardMark: "05",
  },
} as const;

export const WinterCollectionSection = ({ locale }: WinterCollectionSectionProps) => {
  const group = getCollectionGroup("winter-wear-accessories");
  const t = copy[locale];
  const isHi = locale === "hi";

  const headingId = "collections-winter-heading";

  return (
    <section
      id={group.anchor}
      aria-labelledby={headingId}
      className="on-dark relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-[#3F1624] via-[#5C2435] to-[#702D40] text-ivory"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="texture-dots-light absolute left-0 top-0 h-full w-1/2 opacity-40 [mask-image:linear-gradient(to_right,rgba(0,0,0,0.9),transparent)]" />
        <div className="absolute -right-28 -top-24 h-[420px] w-[420px] rounded-full bg-champagne/10 blur-3xl" />
        <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#2B0C16]/60 blur-3xl" />
        <div className="absolute right-[10%] top-16 hidden h-40 w-40 rounded-full border border-champagne/20 lg:block" />
      </div>

      <div className="container-boutique relative z-10 py-16 sm:py-20 lg:py-24">
        <GroupHeader
          locale={locale}
          index={group.index}
          eyebrow={group.eyebrow[locale]}
          title={group.title[locale]}
          intro={group.intro[locale]}
          headingId={headingId}
          tone="dark"
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          {/* Category ledger */}
          <Reveal>
            <div className="rounded-[1.8rem] border border-champagne/25 bg-ivory/[0.045] px-5 py-2 backdrop-blur-[2px] sm:px-8">
              <CollectionItemList
                items={group.items}
                locale={locale}
                variant="dark-ledger"
                className="w-full"
              />
            </div>
            <p className="mt-5 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ivory/70">
              <span aria-hidden="true" className="mt-2 h-px w-7 shrink-0 bg-champagne/60" />
              {t.footnote}
            </p>
          </Reveal>

          {/* Shawl portrait */}
          <Reveal delay={0.12}>
            <div className="relative mx-auto w-full max-w-[400px] pb-8">
              <div
                aria-hidden="true"
                className="absolute -right-3 top-6 hidden h-[82%] w-[84%] rounded-[2rem] border border-champagne/30 sm:block"
              />
              <TiltCard className="relative w-[88%]" innerClassName="relative" maxTilt={2.4}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-champagne/25 bg-[#431826] shadow-[0_30px_70px_-24px_rgba(18,5,10,0.9)]">
                  <Image
                    src="/images/collection-winter.jpg"
                    alt={t.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 80vw, 340px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C16]/70 via-transparent to-transparent" />
                  <span
                    className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-[#3A1420]/55 px-3.5 py-1.5 text-[10.5px] font-semibold text-ivory backdrop-blur-sm ${
                      isHi ? "" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    <span aria-hidden="true" className="text-champagne">
                      ✦
                    </span>
                    {t.imageCaption}
                  </span>
                </div>
              </TiltCard>

              <div className="absolute bottom-0 left-0 z-10 w-[78%] max-w-[250px] rounded-2xl border border-champagne/25 bg-[#FFFDF8]/95 px-4 py-4 text-cocoa shadow-warm-3 backdrop-blur-sm sm:left-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-[1.05rem] font-semibold leading-snug text-brand">
                      {t.cardTitle}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-brown">{t.cardSub}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-display text-[1.35rem] font-semibold leading-none text-[#D6B878]"
                  >
                    {t.cardMark}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
