/* Purushottam Vastralaya & Dresses — About: Our Philosophy
   Communicates trust, quality, tradition, customer relationships,
   Indian clothing heritage, and the blend of traditional and modern fashion.
*/

import { Reveal } from "@/components/homepage/Reveal";

interface OurPhilosophyProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Our Philosophy",
    heading: "Truth in Every Thread",
    intro:
      "A vastralaya is more than a shop — it is a relationship built on trust. At Purushottam Vastralaya & Dresses, that trust has been earned one customer at a time, one garment at a time.",
    items: [
      {
        title: "Trust",
        body:
          "Honest cloth, honest pricing and honest service — no invented claims, no invented stock, no pressure to buy.",
      },
      {
        title: "Quality",
        body:
          "Every fabric is chosen for texture, fall and finish. From unstitched suit materials to readymade festive wear, quality is never compromised.",
      },
      {
        title: "Tradition",
        body:
          "Indian textile heritage lives in every weave, drape and stitch — from the handloom to the modern counter.",
      },
      {
        title: "Relationships",
        body:
          "Families have returned for generations because they know they will be treated with respect and care.",
      },
      {
        title: "Heritage",
        body:
          "Traditional unstitched clothing and readymade fashion exist side by side, each honored for what it is.",
      },
      {
        title: "Balance",
        body:
          "Traditional and modern fashion are not opposites — they are two expressions of the same Indian style.",
      },
    ],
  },
  hi: {
    eyebrow: "हमारा दर्शन",
    heading: "हर ताने-बाने में सच्चाई",
    intro:
      "एक वस्त्रालय केवल दुकान नहीं है — यह विश्वास पर बना एक रिश्ता है। पुरुषोत्तम वस्त्रालय एंड ड्रेसेस में, यह विश्वास एक ग्राहक, एक परिधान एक बार अर्जित किया गया है।",
    items: [
      {
        title: "विश्वास",
        body:
          "ईमानदार कपड़ा, ईमानदार मूल्य और ईमानदार सेवा — कोई आविष्कृत दावा नहीं, कोई आविष्कृत स्टॉक नहीं, खरीदने का कोई दबाव नहीं।",
      },
      {
        title: "गुणवत्ता",
        body:
          "हर कपड़ा बनावट, गिरावट और फिनिश के लिए चुना जाता है। अनस्टिच्ड सूट मटेरियल से लेकर रेडीमेड उत्सव पहनावे तक, गुणवत्ता से कभी समझौता नहीं किया जाता।",
      },
      {
        title: "परंपरा",
        body:
          "भारतीय वस्त्र विरासत हर बुनाई, गिरावट और सिलाई में जीवित है — हैंडलूम से आधुनिक काउंटर तक।",
      },
      {
        title: "रिश्ते",
        body:
          "परिवार पीढ़ियों से लौटते हैं क्योंकि वे जानते हैं कि उनके साथ सम्मान और देखभाल के साथ व्यवहार किया जाएगा।",
      },
      {
        title: "विरासत",
        body:
          "पारंपरिक अनस्टिच्ड कपड़े और रेडीमेड फैशन साथ-साथ मौजूद हैं, प्रत्येक को उसकी अपनी पहचान के लिए सम्मानित किया जाता है।",
      },
      {
        title: "संतुलन",
        body:
          "पारंपरिक और आधुनिक फैशन विरोधी नहीं हैं — वे एक ही भारतीय अंदाज़ के दो अभिव्यक्तियाँ हैं।",
      },
    ],
  },
} as const;

export const OurPhilosophy = ({ locale }: OurPhilosophyProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="our-philosophy"
      className="relative scroll-mt-16 overflow-hidden bg-[#F1E8D9]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-32 h-96 w-96 rounded-full bg-champagne/25 blur-3xl" />
        <div className="texture-dots absolute right-0 top-0 h-72 w-72 opacity-30 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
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

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.items.map((item, index) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 p-6 rounded-2xl border border-subtle bg-paper shadow-warm-1"
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`font-display text-[12px] font-semibold text-[#B08A4C]`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-champagne"
                  />
                </div>
                <h3 className="font-display text-[1.1rem] font-semibold text-brand leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-secondary">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
