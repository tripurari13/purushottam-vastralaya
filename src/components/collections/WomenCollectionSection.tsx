/* Purushottam Vastralaya & Dresses — Collections: Women's Collection (Phase 4)
   Four subgroup presentations with distinct editorial rhythm:
   01 Sarees                     — ivory split, arch portrait + weave detail card, ledger list
   02 Readymade Ethnic Wear      — paper band, reversed split, rounded portrait + soft cards
   03 Bridal & Occasion Wear     — deep burgundy cinematic band, overlapping portraits, tiles
   04 Bottom Wear & Essentials   — ivory card, chip list + textile close-up
   All category names come from src/lib/content/collections.ts. No links to
   unbuilt pages; the only action is the existing WhatsApp enquiry handoff.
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

interface WomenCollectionSectionProps {
  locale: CollectionLocale;
}

const copy = {
  en: {
    sareesAlt: "Woman in a red silk saree with a gold border standing beneath a tree",
    sareesDetailAlt: "Close-up of a purple and gold silk weave with traditional motifs",
    sareesCaption: "Signature weaves",
    sareesFootnote:
      "A saree for every mood — from quiet everyday elegance to festive grandeur.",
    readymadeAlt: "Woman wearing a navy floral kurta with a rose-pink dupatta",
    readymadeBadge: "Ready to wear",
    readymadeBadgeSub: "Kurtas, suits, gowns & more",
    bridalMainAlt: "Bride in an ornate red and gold embroidered lehenga seated on a sofa",
    bridalDetailAlt: "Woman in a pink and gold lehenga twirling outdoors",
    bridalCaption: "Bridal Lehenga",
    bridalCta: "Enquire About Bridal Wear",
    essentialsAlt: "Close-up of red, green and maroon patterned fabrics",
    essentialsCaption: "The finishing touches",
  },
  hi: {
    sareesAlt: "पेड़ के नीचे सुनहरी किनारी वाली लाल रेशमी साड़ी में महिला",
    sareesDetailAlt: "पारंपरिक नक्काशी के साथ बैंगनी और सुनहरे रेशमी बुनाई की झलक",
    sareesCaption: "खास बुनाई",
    sareesFootnote:
      "हर मूड के लिए एक साड़ी — सादगी भरी रोज़मर्रा की नज़ाकत से लेकर उत्सव की शान तक।",
    readymadeAlt: "गुलाबी दुपट्टे के साथ नेवी फ्लोरल कुर्ता पहने महिला",
    readymadeBadge: "रेडी टू वियर",
    readymadeBadgeSub: "कुर्ते, सूट, गाउन और बहुत कुछ",
    bridalMainAlt: "सोफे पर बैठी सुनहरी कढ़ाई वाले लाल लहंगे में दुल्हन",
    bridalDetailAlt: "बाहर गुलाबी और सुनहरे लहंगे में घूमती महिला",
    bridalCaption: "ब्राइडल लहंगा",
    bridalCta: "ब्राइडल वियर के बारे में पूछें",
    essentialsAlt: "लाल, हरे और मैरून रंग के नक्शादार कपड़ों की झलक",
    essentialsCaption: "अंतिम स्पर्श",
  },
} as const;

export const WomenCollectionSection = ({ locale }: WomenCollectionSectionProps) => {
  const group = getCollectionGroup("womens-collection");
  const sarees = getCollectionSubgroup(group, "sarees");
  const readymade = getCollectionSubgroup(group, "readymade-ethnic-wear");
  const bridal = getCollectionSubgroup(group, "bridal-occasion-wear");
  const essentials = getCollectionSubgroup(group, "bottom-wear-essentials");
  const t = copy[locale];
  const isHi = locale === "hi";

  const headingId = "collections-women-heading";
  const jumpLinks = group.subgroups.map((subgroup) => ({
    anchor: subgroup.anchor,
    label: subgroup.name[locale],
  }));

  return (
    <section
      id={group.anchor}
      aria-labelledby={headingId}
      className="relative scroll-mt-16 overflow-hidden bg-ivory"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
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
      {/* 01 — Sarees                                                      */}
      {/* ---------------------------------------------------------------- */}
      <div
        id={sarees.anchor}
        className="container-boutique relative z-10 scroll-mt-16 pb-12 pt-2 lg:pb-16"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[420px] pb-8">
              <div
                aria-hidden="true"
                className="arch-frame absolute -left-3 top-4 hidden h-[84%] w-[80%] border border-champagne/70 sm:block"
              />
              <TiltCard className="relative w-[84%]" innerClassName="relative" maxTilt={2.4}>
                <div className="arch-frame relative aspect-[4/5] overflow-hidden bg-beige shadow-soft">
                  <Image
                    src="/images/cat-vishal-sarees.jpg"
                    alt={t.sareesAlt}
                    fill
                    sizes="(max-width: 1024px) 80vw, 360px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-[34%] flex items-center gap-2 rounded-xl border border-ivory/15 bg-[#3A1420]/65 px-3 py-2 backdrop-blur-sm">
                    <span aria-hidden="true" className="shrink-0 text-[11px] text-champagne">
                      ✦
                    </span>
                    <span className="text-[11.5px] font-medium leading-snug text-ivory sm:text-[12.5px]">
                      {t.sareesCaption}
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Weave detail card */}
              <div className="absolute bottom-0 right-0 w-[42%] max-w-[180px] rotate-2 overflow-hidden rounded-2xl border-[6px] border-ivory shadow-warm-3">
                <div className="relative aspect-[4/5] bg-beige">
                  <Image
                    src="/images/cat-pashmina-silk-sarees.jpg"
                    alt={t.sareesDetailAlt}
                    fill
                    sizes="(max-width: 1024px) 38vw, 170px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SubgroupHeading
              locale={locale}
              index="01"
              kicker={sarees.kicker[locale]}
              title={sarees.name[locale]}
              tagline={sarees.tagline[locale]}
              headingId="collections-women-sarees-heading"
            />
            <CollectionItemList
              items={sarees.items}
              locale={locale}
              variant="ledger"
              className="mt-7"
            />
            <p className="mt-5 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-brown">
              <span aria-hidden="true" className="mt-2 h-px w-7 shrink-0 bg-champagne" />
              {t.sareesFootnote}
            </p>
          </Reveal>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 02 — Readymade Ethnic Wear                                       */}
      {/* ---------------------------------------------------------------- */}
      <div className="relative mt-2 overflow-hidden border-y border-subtle/70 bg-surface py-14 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-champagne/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand/[0.05] blur-3xl" />
          <div className="texture-dots absolute bottom-0 right-0 h-56 w-56 opacity-30" />
        </div>

        <div
          id={readymade.anchor}
          className="container-boutique relative z-10 scroll-mt-16"
        >
          <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <SubgroupHeading
                locale={locale}
                index="02"
                kicker={readymade.kicker[locale]}
                title={readymade.name[locale]}
                tagline={readymade.tagline[locale]}
                headingId="collections-women-readymade-heading"
              />
              <CollectionItemList
                items={readymade.items}
                locale={locale}
                variant="cards"
                className="mt-7"
              />
            </Reveal>

            <Reveal delay={0.1} className="order-1 lg:order-2">
              <div className="relative mx-auto w-full max-w-[400px] pb-6">
                <div
                  aria-hidden="true"
                  className="absolute -right-1 top-6 hidden h-[84%] w-[88%] rounded-[2rem] border border-champagne/70 sm:block"
                />
                <TiltCard className="relative w-[88%]" innerClassName="relative" maxTilt={2.2}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                    <Image
                      src="/images/cat-stoles.jpg"
                      alt={t.readymadeAlt}
                      fill
                      sizes="(max-width: 1024px) 80vw, 350px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/35 via-transparent to-transparent" />
                  </div>
                </TiltCard>

                <div className="absolute bottom-0 right-0 z-10 max-w-[200px] rounded-2xl border border-subtle bg-paper/95 px-4 py-3.5 shadow-warm-3 backdrop-blur-sm">
                  <span aria-hidden="true" className="text-xs text-[#B08A4C]">
                    ✦
                  </span>
                  <p className="mt-0.5 font-display text-[15px] font-semibold leading-snug text-brand">
                    {t.readymadeBadge}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-brown">
                    {t.readymadeBadgeSub}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 03 — Bridal & Occasion Wear                                      */}
      {/* ---------------------------------------------------------------- */}
      <div
        id={bridal.anchor}
        className="on-dark relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-[#5C2435] via-[#702D40] to-[#431826] py-16 text-ivory sm:py-20 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="texture-dots-light absolute right-0 top-0 h-full w-1/2 opacity-50 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#2E0E19]/50 blur-3xl" />
          <div className="absolute left-[6%] top-10 hidden h-36 w-36 rounded-full border border-champagne/20 lg:block" />
        </div>

        <div className="container-boutique relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16">
            <Reveal>
              <SubgroupHeading
                locale={locale}
                index="03"
                kicker={bridal.kicker[locale]}
                title={bridal.name[locale]}
                tagline={bridal.tagline[locale]}
                headingId="collections-women-bridal-heading"
                tone="dark"
              />
              <CollectionItemList
                items={bridal.items}
                locale={locale}
                variant="dark-tiles"
                className="mt-7 max-w-md"
              />

              <div className="mt-8">
                <a
                  href="https://wa.me/+91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light group !min-h-[46px] !px-5 !py-2.5 !text-[13px]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm4.52 13.99c-.21.58-1.21 1.11-1.68 1.18-.43.06-.96.09-1.55-.1-.36-.12-.81-.27-1.4-.52-2.46-1.06-4.07-3.54-4.19-3.7-.12-.16-1-1.33-1-2.54 0-1.21.63-1.8.86-2.05.23-.25.5-.31.66-.31h.48c.15.01.36-.05.56.43.21.5.71 1.73.77 1.85.06.12.1.27.02.43-.09.16-.13.27-.25.41-.12.14-.26.32-.37.43-.13.12-.25.25-.11.5.15.25.64 1.06 1.38 1.72.94.84 1.74 1.11 1.99 1.23.25.12.4.1.54-.06.14-.16.62-.72.78-.97.17-.24.33-.2.56-.12.22.09 1.44.69 1.69.81.25.12.42.19.48.3.07.1.07.6-.14 1.18Z" />
                  </svg>
                  {t.bridalCta}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative mx-auto h-[420px] w-full max-w-[460px] sm:h-[520px] lg:h-[540px]">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-3 h-[74%] w-[70%] rounded-t-full rounded-b-[2rem] border border-champagne/30"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-8 left-8 h-40 w-40 rounded-full border border-dashed border-champagne/25"
                />

                {/* Main bridal portrait */}
                <TiltCard
                  className="absolute right-0 top-0 aspect-[4/5] w-[67%] max-w-[330px]"
                  innerClassName="h-full w-full"
                  maxTilt={2.4}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] border border-champagne/25 bg-[#431826] shadow-[0_30px_70px_-24px_rgba(24,6,12,0.9)]">
                    <Image
                      src="/images/collection-women.jpg"
                      alt={t.bridalMainAlt}
                      fill
                      sizes="(max-width: 640px) 67vw, 330px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C16]/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4 flex items-center gap-2 [text-shadow:0_1px_10px_rgba(26,6,12,0.6)]">
                      <span aria-hidden="true" className="text-champagne">
                        ✦
                      </span>
                      <span
                        className={`text-[10.5px] font-semibold text-ivory ${
                          isHi ? "" : "uppercase tracking-[0.18em]"
                        }`}
                      >
                        {t.bridalCaption}
                      </span>
                    </div>
                  </div>
                </TiltCard>

                {/* Overlapping festive lehenga */}
                <TiltCard
                  className="absolute bottom-0 left-0 aspect-[4/5] w-[43%] max-w-[210px]"
                  innerClassName="h-full w-full"
                  maxTilt={2.8}
                >
                  <div className="relative h-full w-full -rotate-3 overflow-hidden rounded-[1.5rem] border-[6px] border-[#5C2435] bg-[#431826] shadow-[0_26px_60px_-22px_rgba(24,6,12,0.9)]">
                    <Image
                      src="/images/cat-lehenga.jpg"
                      alt={t.bridalDetailAlt}
                      fill
                      sizes="(max-width: 640px) 43vw, 210px"
                      className="object-cover object-top"
                    />
                  </div>
                </TiltCard>

                {/* Champagne heritage seal */}
                <div className="absolute left-[4%] top-[6%] flex h-[82px] w-[82px] -rotate-6 flex-col items-center justify-center rounded-full bg-champagne text-center text-[#4C1D2B] shadow-warm-3 ring-[6px] ring-[#5C2435] sm:left-[8%] sm:h-[96px] sm:w-[96px]">
                  <span className="text-[8px] font-bold uppercase tracking-[0.2em]">Since</span>
                  <span className="font-display text-[1.45rem] font-bold leading-none sm:text-[1.7rem]">
                    1995
                  </span>
                  <span aria-hidden="true" className="mt-1 text-[9px] leading-none">
                    ✦
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 04 — Bottom Wear & Essentials                                    */}
      {/* ---------------------------------------------------------------- */}
      <div
        id={essentials.anchor}
        className="container-boutique relative z-10 scroll-mt-16 py-14 lg:py-20"
      >
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-subtle bg-paper px-6 py-8 shadow-warm-1 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-champagne/25 blur-3xl" />
              <div className="texture-dots absolute bottom-0 left-0 h-48 w-48 opacity-30" />
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <SubgroupHeading
                  locale={locale}
                  index="04"
                  kicker={essentials.kicker[locale]}
                  title={essentials.name[locale]}
                  tagline={essentials.tagline[locale]}
                  headingId="collections-women-essentials-heading"
                />
                <CollectionItemList
                  items={essentials.items}
                  locale={locale}
                  variant="chips"
                  className="mt-7"
                />
              </div>

              <div className="relative mx-auto w-full max-w-[360px]">
                <div className="relative aspect-[5/4] overflow-hidden rounded-[1.6rem] border border-subtle bg-beige shadow-warm-2">
                  <Image
                    src="/images/cat-readymade-petticoats.jpg"
                    alt={t.essentialsAlt}
                    fill
                    sizes="(max-width: 1024px) 85vw, 340px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full border border-ivory/20 bg-[#3A1420]/60 px-3.5 py-2 backdrop-blur-sm">
                    <span aria-hidden="true" className="text-[11px] text-champagne">
                      ✦
                    </span>
                    <span className="text-[12px] font-medium text-ivory">
                      {t.essentialsCaption}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
