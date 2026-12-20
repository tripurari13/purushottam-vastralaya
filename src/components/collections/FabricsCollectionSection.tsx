/* Purushottam Vastralaya & Dresses — Collections: Fabrics & Vastralaya (Phase 4)
   "Textile atelier" chapter on ivory/paper:
   - Fabric library: stacked-fabric shelves portrait beside a two-column ledger
     of the eight fabric categories with short descriptors.
   - Heritage band: deep burgundy panel with handloom portrait and brand craft
     copy consistent with the homepage storytelling section.
   All category names come from src/lib/content/collections.ts.
*/

import Image from "next/image";
import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import { GroupHeader } from "./GroupHeader";
import { getCollectionGroup, type CollectionLocale } from "@/lib/content/collections";

interface FabricsCollectionSectionProps {
  locale: CollectionLocale;
}

const copy = {
  en: {
    mainAlt:
      "Stacks of folded woven fabrics in warm earthy tones arranged on wooden shelves",
    mainCaption: "The Vastralaya Edit",
    mainCaptionSub: "Unstitched fabrics, chosen to be tailored into your own style.",
    listLabel: "Fabric categories",
    heritageEyebrow: "The Vastralaya Heritage",
    heritageHeading: "From the loom to your wardrobe",
    heritageBody1:
      "Purushottam Vastralaya & Dresses celebrates the dialogue between Indian textile heritage and modern fashion sensibility. From the weave of the fabric to the drape of the garment, every detail is considered with care and authenticity.",
    heritageBody2:
      "Our fabrics section brings together unstitched suit materials, shirting, suiting and traditional weaves — each chosen for texture, fall and finish, ready to become something uniquely yours.",
    heritageAlt:
      "Artisan in a white turban weaving red fabric on a traditional handloom",
    heritageCaption: "Woven in tradition",
    heritageTagline: "The Legacy of Truth Since 1995",
    heritageBrand: "Purushottam Vastralaya & Dresses",
    statValue: "08",
    statLabel: "Fabric categories",
  },
  hi: {
    mainAlt:
      "लकड़ी की अलमारियों में गर्म पारंपरिक रंगों में मुड़े हुए बुने कपड़ों के ढेर",
    mainCaption: "वस्त्रालय एडिट",
    mainCaptionSub: "अनस्टिच्ड कपड़े, आपके अपने अंदाज़ में सिलने के लिए चुने हुए।",
    listLabel: "फैब्रिक श्रेणियाँ",
    heritageEyebrow: "वस्त्रालय की विरासत",
    heritageHeading: "करघे से आपकी अलमारी तक",
    heritageBody1:
      "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस भारतीय वस्त्र विरासत और आधुनिक फैशन संवेदना के बीच संवाद को समर्पित है। कपड़े की बुनाई से लेकर परिधान की गिरावट तक, हर विवरण को देखभाल और प्रामाणिकता के साथ परखा जाता है।",
    heritageBody2:
      "हमारा फैब्रिक्स अनुभाग अनस्टिच्ड सूट मटेरियल, शर्टिंग, सूटिंग और पारंपरिक बुनाई को एक साथ लाता है — हर कपड़ा बनावट, गिरावट और फिनिश के लिए चुना गया, जो आपके अपने खास अंदाज़ में ढलने के लिए तैयार है।",
    heritageAlt: "पारंपरिक करघे पर लाल कपड़ा बुनता सफेद साफे वाला कारीगर",
    heritageCaption: "परंपरा में बुना हुआ",
    heritageTagline: "The Legacy of Truth Since 1995",
    heritageBrand: "Purushottam Vastralaya & Dresses",
    statValue: "08",
    statLabel: "फैब्रिक श्रेणियाँ",
  },
} as const;

export const FabricsCollectionSection = ({ locale }: FabricsCollectionSectionProps) => {
  const group = getCollectionGroup("fabrics-vastralaya");
  const t = copy[locale];
  const isHi = locale === "hi";

  const headingId = "collections-fabrics-heading";

  return (
    <section
      id={group.anchor}
      aria-labelledby={headingId}
      className="relative scroll-mt-16 overflow-hidden bg-ivory"
    >
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -left-24 top-[42%] h-80 w-80 rounded-full bg-brand/[0.05] blur-3xl" />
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
        />
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Fabric library                                                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="container-boutique relative z-10 pb-14 pt-2 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[420px] pb-6">
              <div
                aria-hidden="true"
                className="absolute -left-3 top-6 hidden h-[84%] w-[84%] rounded-[2rem] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative ml-auto w-[88%]" innerClassName="relative" maxTilt={2.2}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                  <Image
                    src="/images/collection-fabrics.jpg"
                    alt={t.mainAlt}
                    fill
                    sizes="(max-width: 1024px) 82vw, 360px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3.5 py-3 backdrop-blur-sm">
                      <span aria-hidden="true" className="shrink-0 text-champagne">
                        ✦
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-[11px] font-semibold text-champagne ${
                            isHi ? "" : "uppercase tracking-[0.18em]"
                          }`}
                        >
                          {t.mainCaption}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-snug text-ivory/90">
                          {t.mainCaptionSub}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>

              <div className="absolute left-0 top-8 z-10 flex h-[86px] w-[86px] -rotate-3 flex-col items-center justify-center rounded-full bg-champagne text-[#4C1D2B] shadow-warm-3 ring-[6px] ring-ivory sm:h-[98px] sm:w-[98px]">
                <span className="font-display text-[1.5rem] font-bold leading-none sm:text-[1.75rem]">
                  {t.statValue}
                </span>
                <span className="mt-1 max-w-[70px] text-center text-[8.5px] font-semibold leading-tight sm:text-[9px]">
                  {t.statLabel}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul
              aria-label={t.listLabel}
              className="grid gap-x-8 sm:grid-cols-2"
            >
              {group.items.map((item, position) => (
                <li
                  key={item.slug}
                  className="group flex gap-4 border-b border-subtle/80 py-4 first:border-t sm:border-t"
                >
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 pt-1 font-display text-[13px] font-semibold text-[#B08A4C]"
                  >
                    {String(position + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.12rem] font-semibold leading-snug text-brand sm:text-[1.22rem]">
                      {item.name[locale]}
                    </p>
                    {item.note && (
                      <p className="mt-1 text-[13px] leading-relaxed text-secondary sm:text-[13.5px]">
                        {item.note[locale]}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Heritage band                                                    */}
      {/* ---------------------------------------------------------------- */}
      <div className="on-dark relative overflow-hidden bg-gradient-to-br from-[#5C2435] via-[#702D40] to-[#431826] py-16 text-ivory sm:py-20 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="texture-dots-light absolute right-0 top-0 h-full w-1/2 opacity-50 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#2E0E19]/50 blur-3xl" />
        </div>

        <div className="container-boutique relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
            <Reveal>
              <div className="relative mx-auto w-full max-w-[400px] pb-6">
                <div
                  aria-hidden="true"
                  className="absolute -left-3 top-6 hidden h-[82%] w-[84%] rounded-[2rem] border border-champagne/30 sm:block"
                />
                <TiltCard className="relative ml-auto w-[88%]" innerClassName="relative" maxTilt={2.4}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-champagne/25 bg-[#431826] shadow-[0_30px_70px_-24px_rgba(24,6,12,0.9)]">
                    <Image
                      src="/images/heritage-weaver.jpg"
                      alt={t.heritageAlt}
                      fill
                      sizes="(max-width: 1024px) 82vw, 340px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C16]/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full border border-ivory/20 bg-[#3A1420]/60 px-3.5 py-2 backdrop-blur-sm">
                      <span aria-hidden="true" className="text-[11px] text-champagne">
                        ✦
                      </span>
                      <span className="text-[12px] font-medium text-ivory">
                        {t.heritageCaption}
                      </span>
                    </div>
                  </div>
                </TiltCard>

                <div className="absolute left-0 top-[10%] z-10 flex h-[88px] w-[88px] -rotate-6 flex-col items-center justify-center rounded-full bg-champagne text-center text-[#4C1D2B] shadow-warm-3 ring-[6px] ring-[#5C2435] sm:h-[100px] sm:w-[100px]">
                  <span className="text-[8px] font-bold uppercase tracking-[0.2em]">Since</span>
                  <span className="font-display text-[1.5rem] font-bold leading-none sm:text-[1.75rem]">
                    1995
                  </span>
                  <span aria-hidden="true" className="mt-1 text-[9px] leading-none">
                    ✦
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold text-champagne uppercase tracking-[0.2em]">
                <span aria-hidden="true" className="h-px w-7 bg-champagne/60" />
                {t.heritageEyebrow}
              </span>
              <h3
                id="collections-fabrics-heritage-heading"
                className={`mt-4 font-display text-heading-2 font-semibold text-ivory ${
                  isHi ? "leading-[1.35]" : "leading-[1.12]"
                }`}
              >
                {t.heritageHeading}
              </h3>
              <p className="mt-5 text-[15.5px] leading-relaxed text-ivory/85">
                {t.heritageBody1}
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ivory/70">
                {t.heritageBody2}
              </p>

              <div className="mt-8 rounded-r-2xl border-l-2 border-champagne bg-ivory/[0.06] px-6 py-5">
                <p className="font-tagline text-lg italic leading-snug text-champagne">
                  “{t.heritageTagline}”
                </p>
                <p
                  className={`mt-1.5 text-[10.5px] font-semibold text-ivory/70 ${
                    isHi ? "" : "uppercase tracking-[0.18em]"
                  }`}
                >
                  {t.heritageBrand}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
