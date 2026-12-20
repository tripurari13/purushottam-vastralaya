/* Purushottam Vastralaya & Dresses — About: Our Legacy
   Tells the story of a traditional Vastralaya established in 1995.
   No invented founder names, family history, awards, or milestones.
   Only the confirmed establishment year and known business context.
*/

import { Reveal } from "@/components/homepage/Reveal";
import { TiltCard } from "@/components/homepage/TiltCard";
import Image from "next/image";

interface OurLegacyProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Our Legacy",
    heading: "Established in 1995",
    intro:
      "Purushottam Vastralaya & Dresses began as a traditional vastralaya — a home for unstitched fabrics, suit materials and shirting chosen to be tailored into something uniquely yours. Over the years, the shelves have welcomed readymade festive wear, sarees, ethnic ensembles and winter layers, while the heart of the shop remains the same: honest cloth, honest prices, honest service.",
    body1:
      "From the loom to the counter, every fabric is chosen for texture, fall and finish. The tradition of the vastralaya — unstitched suit materials, shirting, suiting and embellished fabrics — continues alongside readymade kurtas, sarees and bridal lehengas.",
    body2:
      "Today the shop serves three generations of families, offering women's sarees and ethnic wear, men's tailoring and formal wear, kids' festive and everyday styles, fabrics and vastralaya, and warm winter layers — all under one roof.",
    imageAlt:
      "Artisan in a white turban weaving red fabric on a traditional handloom",
    imageCaption: "Woven in tradition",
  },
  hi: {
    eyebrow: "हमारी विरासत",
    heading: "1995 में स्थापित",
    intro:
      "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस की शुरुआत एक पारंपरिक वस्त्रालय के रूप में हुई — अनस्टिच्ड कपड़े, सूट मटेरियल और शर्टिंग का एक घर, जिसे आपके अपने अंदाज़ में सिलने के लिए चुना जाता है। वर्षों में, अलमारियों ने रेडीमेड उत्सव पहनावा, साड़ियाँ, जातीय पोशाकें और सर्दियों की परतों का स्वागत किया है, जबकि दुकान का दिल वैसा ही है: ईमानदार कपड़ा, ईमानदार कीमतें, ईमानदार सेवा।",
    body1:
      "करघे से काउंटर तक, हर कपड़ा बनावट, गिरावट और फिनिश के लिए चुना जाता है। वस्त्रालय की परंपरा — अनस्टिच्ड सूट मटेरियल, शर्टिंग, सूटिंग और सजे हुए कपड़े — रेडीमेड कुर्ते, साड़ियाँ और ब्राइडल लहंगों के साथ जारी है।",
    body2:
      "आज दुकान तीन पीढ़ियों के परिवारों की सेवा करती है, महिलाओं की साड़ियाँ और जातीय पहनावा, पुरुषों की सिलाई और फॉर्मल पहनावा, बच्चों के उत्सव और रोज़मर्रा के अंदाज़, फैब्रिक्स और वस्त्रालय, और सर्दियों की गर्म परतें — सब एक ही छत के नीचे।",
    imageAlt:
      "सफेद साफे वाला कारीगर पारंपरिक करघे पर लाल कपड़ा बुनता हुआ",
    imageCaption: "परंपरा में बुना हुआ",
  },
} as const;

export const OurLegacy = ({ locale }: OurLegacyProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="our-legacy"
      className="relative scroll-mt-16 overflow-hidden bg-ivory"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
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
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 items-center">
            <div>
              <p className="text-[15px] leading-relaxed text-secondary mb-6">
                {c.body1}
              </p>
              <p className="text-[15px] leading-relaxed text-secondary">
                {c.body2}
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[420px]">
              <div
                aria-hidden="true"
                className="absolute -left-3 top-6 hidden h-[84%] w-[84%] rounded-[2rem] border border-champagne/80 sm:block"
              />
              <TiltCard className="relative w-[88%]" innerClassName="relative" maxTilt={2.4}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                  <Image
                    src="/images/heritage-weaver.jpg"
                    alt={c.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 82vw, 360px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3.5 py-3 backdrop-blur-sm">
                      <span aria-hidden="true" className="text-champagne">✦</span>
                      <span className="text-[12px] font-medium text-ivory">
                        {c.imageCaption}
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
