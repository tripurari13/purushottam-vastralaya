/* Purushottam Vastralaya & Dresses — Collections: Men's Collection (Phase 4)
   Warm beige band (#F1E8D9) with three subgroup presentations:
   01 Ethnic Wear            — split with green waistcoat portrait + dhoti detail
   02 Western & Casual Wear  — paper band, reversed split, in-store shelves image
   03 Formal Wear            — deep cocoa panel with dark tiles + boutique interior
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

interface MenCollectionSectionProps {
  locale: CollectionLocale;
}

const copy = {
  en: {
    ethnicMainAlt: "Man wearing a dark green embroidered waistcoat over a white kurta",
    ethnicDetailAlt: "Man seated in a white kurta and dhoti with a gold border",
    ethnicCaption: "Signature ethnic",
    ethnicFootnote:
      "From festive gatherings to family ceremonies — dressed in tradition.",
    casualAlt:
      "Shirts and kurtas arranged on warm-lit wooden shelves and rails inside the store",
    casualBadge: "Everyday ease",
    casualBadgeSub: "Shirts, tees, trousers & denim",
    formalAlt:
      "Bright boutique interior with garments on wooden racks and a display table",
    formalCaption: "The Formal Edit",
    formalBadgeTitle: "Tailored presence",
    formalBadgeSub: "Shirts · Trousers · Blazers · Suits",
    formalNote:
      "Sharp, considered dressing for workdays, celebrations and every occasion that calls for polish.",
  },
  hi: {
    ethnicMainAlt: "सफेद कुर्ते के ऊपर गहरे हरे रंग की कढ़ाई वाली वेस्टकोट पहने पुरुष",
    ethnicDetailAlt: "सुनहरी किनारी वाली सफेद कुर्ता-धोती में बैठे पुरुष",
    ethnicCaption: "खास जातीय अंदाज़",
    ethnicFootnote:
      "उत्सवों की महफिल से लेकर पारिवारिक संस्कारों तक — परंपरा में सजा अंदाज़।",
    casualAlt:
      "दुकान के भीतर गर्म रोशनी वाली लकड़ी की अलमारियों और रैक पर सजी शर्ट और कुर्ते",
    casualBadge: "रोज़मर्रा का आराम",
    casualBadgeSub: "शर्ट, टी-शर्ट, ट्राउज़र और डेनिम",
    formalAlt:
      "लकड़ी के रैक पर लटके कपड़ों और डिस्प्ले टेबल वाला उजला बुटीक इंटीरियर",
    formalCaption: "फॉर्मल एडिट",
    formalBadgeTitle: "सधा हुआ अंदाज़",
    formalBadgeSub: "शर्ट · ट्राउज़र · ब्लेज़र · सूट",
    formalNote:
      "काम के दिनों, उत्सवों और हर उस मौके के लिए सधी हुई ड्रेसिंग, जहाँ परिष्कार चाहिए।",
  },
} as const;

export const MenCollectionSection = ({ locale }: MenCollectionSectionProps) => {
  const group = getCollectionGroup("mens-collection");
  const ethnic = getCollectionSubgroup(group, "ethnic-wear");
  const casual = getCollectionSubgroup(group, "western-casual-wear");
  const formal = getCollectionSubgroup(group, "formal-wear");
  const t = copy[locale];
  const isHi = locale === "hi";

  const headingId = "collections-men-heading";
  const jumpLinks = group.subgroups.map((subgroup) => ({
    anchor: subgroup.anchor,
    label: subgroup.name[locale],
  }));

  return (
    <section
      id={group.anchor}
      aria-labelledby={headingId}
      className="relative scroll-mt-16 overflow-hidden bg-[#F1E8D9]"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-32 h-96 w-96 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -right-24 top-[38%] h-80 w-80 rounded-full bg-brand/[0.06] blur-3xl" />
        <div className="texture-dots absolute right-0 top-0 h-72 w-72 opacity-30 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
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
                className="absolute -right-2 top-8 hidden h-[80%] w-[86%] rounded-[2rem] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative w-[86%]" innerClassName="relative" maxTilt={2.4}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                  <Image
                    src="/images/collection-men.jpg"
                    alt={t.ethnicMainAlt}
                    fill
                    sizes="(max-width: 1024px) 82vw, 360px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-[36%] flex items-center gap-2 rounded-xl border border-ivory/20 bg-[#3A1420]/65 px-3 py-2 backdrop-blur-sm">
                    <span aria-hidden="true" className="shrink-0 text-[11px] text-champagne">
                      ✦
                    </span>
                    <span className="text-[11.5px] font-medium leading-snug text-ivory sm:text-[12.5px]">
                      {t.ethnicCaption}
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Dhoti detail card */}
              <div className="absolute bottom-0 right-0 w-[40%] max-w-[170px] -rotate-2 overflow-hidden rounded-2xl border-[6px] border-[#F1E8D9] shadow-warm-3">
                <div className="relative aspect-[4/5] bg-beige">
                  <Image
                    src="/images/cat-dhoti.jpg"
                    alt={t.ethnicDetailAlt}
                    fill
                    sizes="(max-width: 1024px) 36vw, 160px"
                    className="object-cover object-center"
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
              headingId="collections-men-ethnic-heading"
            />
            <CollectionItemList
              items={ethnic.items}
              locale={locale}
              variant="ledger"
              className="mt-7"
            />
            <p className="mt-5 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-brown">
              <span aria-hidden="true" className="mt-2 h-px w-7 shrink-0 bg-champagne" />
              {t.ethnicFootnote}
            </p>
          </Reveal>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 02 — Western & Casual Wear                                       */}
      {/* ---------------------------------------------------------------- */}
      <div className="relative border-y border-subtle/70 bg-surface py-14 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 top-8 h-80 w-80 rounded-full bg-champagne/25 blur-3xl" />
          <div className="texture-dots absolute bottom-0 left-0 h-56 w-56 opacity-30" />
        </div>

        <div
          id={casual.anchor}
          className="container-boutique relative z-10 scroll-mt-16"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <SubgroupHeading
                locale={locale}
                index="02"
                kicker={casual.kicker[locale]}
                title={casual.name[locale]}
                tagline={casual.tagline[locale]}
                headingId="collections-men-casual-heading"
              />
              <CollectionItemList
                items={casual.items}
                locale={locale}
                variant="cards"
                className="mt-7"
              />
            </Reveal>

            <Reveal delay={0.1} className="order-1 lg:order-2">
              <div className="relative mx-auto w-full max-w-[400px] pb-6">
                <div
                  aria-hidden="true"
                  className="absolute -left-1 top-6 hidden h-[84%] w-[88%] rounded-[2rem] border border-champagne/80 sm:block"
                />
                <TiltCard
                  className="relative ml-auto w-[88%]"
                  innerClassName="relative"
                  maxTilt={2.2}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                    <Image
                      src="/images/store-shelves.jpg"
                      alt={t.casualAlt}
                      fill
                      sizes="(max-width: 1024px) 80vw, 350px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/40 via-transparent to-transparent" />
                  </div>
                </TiltCard>

                <div className="absolute bottom-0 left-0 z-10 max-w-[210px] rounded-2xl border border-subtle bg-paper/95 px-4 py-3.5 shadow-warm-3 backdrop-blur-sm">
                  <span aria-hidden="true" className="text-xs text-[#B08A4C]">
                    ✦
                  </span>
                  <p className="mt-0.5 font-display text-[15px] font-semibold leading-snug text-brand">
                    {t.casualBadge}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-brown">{t.casualBadgeSub}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 03 — Formal Wear                                                 */}
      {/* ---------------------------------------------------------------- */}
      <div
        id={formal.anchor}
        className="on-dark relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-[#4A3035] via-[#5A393C] to-[#382327] py-16 text-ivory sm:py-20 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="texture-dots-light absolute left-0 top-0 h-full w-1/2 opacity-40 [mask-image:linear-gradient(to_right,rgba(0,0,0,0.9),transparent)]" />
          <div className="absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2A1418]/50 blur-3xl" />
          <div className="absolute right-[8%] top-10 hidden h-36 w-36 rounded-full border border-champagne/20 lg:block" />
        </div>

        <div className="container-boutique relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <Reveal>
              <SubgroupHeading
                locale={locale}
                index="03"
                kicker={formal.kicker[locale]}
                title={formal.name[locale]}
                tagline={formal.tagline[locale]}
                headingId="collections-men-formal-heading"
                tone="dark"
              />
              <CollectionItemList
                items={formal.items}
                locale={locale}
                variant="dark-tiles"
                className="mt-7 max-w-md"
              />
              <p className="mt-6 flex items-start gap-2.5 text-[13px] leading-relaxed text-ivory/70">
                <span aria-hidden="true" className="mt-2 h-px w-7 shrink-0 bg-champagne/60" />
                {t.formalNote}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative mx-auto w-full max-w-[380px] pb-6 sm:ml-auto sm:mr-0">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 hidden h-[72%] w-[72%] rounded-[2rem] border border-champagne/30 sm:block"
                />
                <TiltCard
                  className="relative w-[88%] sm:ml-auto"
                  innerClassName="relative"
                  maxTilt={2.4}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-champagne/25 bg-[#382327] shadow-[0_30px_70px_-24px_rgba(20,8,10,0.9)]">
                    <Image
                      src="/images/store-interior.jpg"
                      alt={t.formalAlt}
                      fill
                      sizes="(max-width: 640px) 82vw, 330px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2A1418]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4 flex items-center gap-2 [text-shadow:0_1px_10px_rgba(20,8,10,0.7)]">
                      <span aria-hidden="true" className="text-champagne">
                        ✦
                      </span>
                      <span
                        className={`text-[10.5px] font-semibold text-ivory ${
                          isHi ? "" : "uppercase tracking-[0.18em]"
                        }`}
                      >
                        {t.formalCaption}
                      </span>
                    </div>
                  </div>
                </TiltCard>

                <div className="absolute bottom-0 left-0 z-10 max-w-[210px] rounded-2xl border border-champagne/30 bg-[#2A1418]/85 px-4 py-3.5 shadow-warm-3 backdrop-blur-sm sm:left-0">
                  <span aria-hidden="true" className="text-xs text-champagne">
                    ✦
                  </span>
                  <p className="mt-0.5 font-display text-[15px] font-semibold leading-snug text-ivory">
                    {t.formalBadgeTitle}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-ivory/70">{t.formalBadgeSub}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
