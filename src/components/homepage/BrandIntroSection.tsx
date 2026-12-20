/* Purushottam Vastralaya & Dresses — Brand Introduction / Heritage Section
   Editorial two-column layout with handloom photography, secondary textile
   image, official tagline and three trust pillars. No invented history.
*/

import Image from "next/image";
import { Reveal } from "@/components/homepage/Reveal";

interface BrandIntroSectionProps {
  locale: "en" | "hi";
}

const content: Record<
  string,
  {
    eyebrow: string;
    heading: string;
    tagline: string;
    lead: string;
    body: string;
    values: Array<{ title: string; desc: string }>;
    imageAlt: string;
    detailAlt: string;
    caption: string;
  }
> = {
  en: {
    eyebrow: "Our Heritage",
    heading: "A legacy woven in trust, since 1995.",
    tagline: "The Legacy of Truth Since 1995",
    lead: "Purushottam Vastralaya & Dresses brings together the richness of Indian textile heritage and an easy, contemporary sensibility — a complete family fashion destination for every generation.",
    body: "From the weaves we choose to the way each garment drapes, every detail is considered with care — so what you wear feels as good as it looks.",
    values: [
      {
        title: "Authentic Craftsmanship",
        desc: "Every garment reflects genuine Indian textile heritage and careful attention to fabric, weave and drape.",
      },
      {
        title: "Timeless Quality",
        desc: "Premium materials and considered design create clothing that lasts beyond passing trends.",
      },
      {
        title: "Personal Service",
        desc: "A real store and a real conversation — enquire on WhatsApp and experience boutique hospitality.",
      },
    ],
    imageAlt: "Artisan weaving traditional Indian fabric on a handloom",
    detailAlt: "Folded silk sarees in saffron, gold and ivory tones",
    caption: "The craft behind the cloth",
  },
  hi: {
    eyebrow: "हमारी विरासत",
    heading: "विश्वास की विरासत, 1995 से।",
    tagline: "The Legacy of Truth Since 1995",
    lead: "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस भारतीय वस्त्र विरासत की समृद्धि को सहज, समकालीन अंदाज़ के साथ जोड़ता है — हर पीढ़ी के लिए एक संपूर्ण पारिवारिक फैशन गंतव्य।",
    body: "कपड़ों की बुनाई से लेकर परिधान की गिरावट तक, हर विवरण को सावधानी से चुना जाता है — ताकि जो आप पहनें, वह दिखने में जितना सुंदर हो, महसूस होने में भी उतना ही बेहतर लगे।",
    values: [
      {
        title: "प्रामाणिक शिल्प कौशल",
        desc: "प्रत्येक परिधान वास्तविक भारतीय वस्त्र विरासत और कपड़े, बुनाई व गिरावट पर सावधानीपूर्वक ध्यान दर्शाता है।",
      },
      {
        title: "कालातीत गुणवत्ता",
        desc: "प्रीमियम सामग्री और सोच-समझकर किया गया डिज़ाइन ऐसे वस्त्र बनाते हैं जो बदलते रुझानों से परे टिकते हैं।",
      },
      {
        title: "व्यक्तिगत सेवा",
        desc: "एक वास्तविक स्टोर और एक वास्तविक बातचीत — व्हाट्सएप पर पूछें और बुटीक आतिथ्य का अनुभव करें।",
      },
    ],
    imageAlt: "पारंपरिक भारतीय कपड़ा बुनते कारीगर",
    detailAlt: "केसरिया, सुनहरे और आइवरी रंग की मोड़ी हुई रेशमी साड़ियाँ",
    caption: "कपड़े के पीछे का शिल्प",
  },
};

export const BrandIntroSection = ({ locale }: BrandIntroSectionProps) => {
  const c = content[locale];

  return (
    <section id="heritage" className="section relative overflow-hidden bg-surface">
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-champagne/20 blur-3xl" />
        <div className="texture-dots absolute bottom-0 left-0 h-56 w-56 opacity-30" />
        <div className="absolute right-10 top-10 hidden h-32 w-32 rounded-full border border-champagne/40 lg:block" />
      </div>

      <div className="container-boutique relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Copy */}
          <Reveal className="order-1 lg:order-2">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="mt-4 font-display text-heading-1 font-semibold leading-[1.15] text-brand">
              {c.heading}
            </h2>
            <p className="mt-4 font-tagline text-lg italic text-brown">“{c.tagline}”</p>

            <p className="mt-6 text-body-lg leading-relaxed text-secondary">{c.lead}</p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-secondary/95">{c.body}</p>

            <ul className="mt-8 border-t border-subtle">
              {c.values.map((value, index) => (
                <li
                  key={value.title}
                  className="flex gap-4 border-b border-subtle/80 py-4 sm:gap-5"
                >
                  <span className="mt-0.5 font-display text-[1.4rem] font-semibold leading-none text-[#B08A4C]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-brand">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-brown">{value.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Imagery */}
          <Reveal delay={0.12} className="order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-[480px] pb-10 pr-3 sm:pb-12 sm:pr-6">
              <div
                aria-hidden="true"
                className="absolute -left-4 top-10 hidden h-[78%] w-[80%] rounded-[2rem] border border-champagne/70 sm:block"
              />
              <div className="relative aspect-[4/5] w-[88%] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                <Image
                  src="/images/heritage-weaver.jpg"
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 88vw, 420px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/60 via-transparent to-transparent" />
                {/* Caption stops short of the overlapping textile card */}
                <div className="absolute bottom-4 left-4 right-[47%] flex items-center gap-2 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3 py-2.5 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-[47%] sm:gap-3 sm:rounded-xl sm:px-3.5 sm:py-3">
                  <span aria-hidden="true" className="shrink-0 text-[12px] text-champagne sm:text-sm">
                    ✦
                  </span>
                  <p className="text-[12.5px] font-medium leading-snug text-ivory sm:text-[13px]">
                    {c.caption}
                  </p>
                </div>
              </div>

              {/* Secondary textile card */}
              <div className="absolute bottom-0 right-0 w-[43%] max-w-[210px] rotate-2 overflow-hidden rounded-2xl border-[6px] border-surface shadow-warm-3">
                <div className="relative aspect-[4/3] bg-beige">
                  <Image
                    src="/images/silk-sarees.jpg"
                    alt={c.detailAlt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 200px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Small heritage seal */}
              <div className="absolute right-[6%] top-0 z-10 flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full bg-brand text-center text-ivory shadow-warm-3 ring-[5px] ring-surface">
                <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-champagne">
                  Since
                </span>
                <span className="font-display text-[1.35rem] font-bold leading-none">1995</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
