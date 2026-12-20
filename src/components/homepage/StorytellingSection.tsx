/* Purushottam Vastralaya & Dresses — Storytelling Section
   Asymmetric editorial spread with textile photography, three craft notes
   and the official tagline. Authentic brand messaging only.
*/

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/homepage/Reveal";

interface StorytellingSectionProps {
  locale: "en" | "hi";
}

const content: Record<
  string,
  {
    eyebrow: string;
    heading: string;
    body: string;
    body2: string;
    pillars: Array<{ title: string; text: string }>;
    tagline: string;
    brand: string;
    cta: string;
    mainAlt: string;
    detailAlt: string;
    caption: string;
  }
> = {
  en: {
    eyebrow: "Our Craft",
    heading: "Tradition meets contemporary",
    body: "Purushottam Vastralaya & Dresses celebrates the dialogue between Indian textile heritage and modern fashion sensibility. From the weave of the fabric to the drape of the garment, every detail is considered with care and authenticity.",
    body2:
      "The result is clothing that honours where it comes from while feeling effortlessly right for today — for every member of the family, for weddings, festivities and every day worth dressing up for.",
    pillars: [
      { title: "The Weave", text: "Textiles chosen for texture, fall and finish." },
      { title: "The Drape", text: "Silhouettes designed to move beautifully." },
      { title: "The Detail", text: "Thoughtful finishing on every piece." },
    ],
    tagline: "The Legacy of Truth Since 1995",
    brand: "Purushottam Vastralaya & Dresses",
    cta: "Explore the Collection",
    mainAlt: "Rows of colourful sarees drying beside the river in Varanasi",
    detailAlt: "Artisan in a colourful turban weaving fabric by hand",
    caption: "Woven in tradition",
  },
  hi: {
    eyebrow: "हमारा शिल्प",
    heading: "परंपरा और समकालीनता का मिलन",
    body: "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस भारतीय वस्त्र विरासत और आधुनिक फैशन संवेदना के बीच संवाद को समर्पित है। कपड़े की बुनाई से लेकर परिधान की गिरावट तक, हर विवरण को देखभाल और प्रामाणिकता के साथ परखा जाता है।",
    body2:
      "नतीजा ऐसे कपड़े हैं जो अपनी जड़ों का सम्मान करते हैं और आज के हर पल के लिए सहज रूप से सही लगते हैं — परिवार के हर सदस्य के लिए, शादियों, उत्सवों और हर उस दिन के लिए जो खास हो।",
    pillars: [
      { title: "बुनाई", text: "बनावट, गिरावट और फिनिश के लिए चुने गए वस्त्र।" },
      { title: "ड्रेप", text: "खूबसूरती से लहराने वाली आकृतियाँ।" },
      { title: "बारीकी", text: "हर पोशाक पर सोच-समझकर की गई फिनिशिंग।" },
    ],
    tagline: "The Legacy of Truth Since 1995",
    brand: "Purushottam Vastralaya & Dresses",
    cta: "कलेक्शन देखें",
    mainAlt: "वाराणसी में नदी किनारे सूखती रंग-बिरंगी साड़ियाँ",
    detailAlt: "रंगीन साफे में हाथ से कपड़ा बुनता कारीगर",
    caption: "परंपरा में बुना हुआ",
  },
};

export const StorytellingSection = ({ locale }: StorytellingSectionProps) => {
  const c = content[locale];
  const isHi = locale === "hi";

  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-surface via-surface to-ivory">
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-champagne/20 blur-3xl" />
        <div className="texture-dots absolute bottom-10 right-0 h-64 w-64 opacity-30" />
        <div className="absolute right-[3%] top-4 hidden h-24 w-24 rotate-12 rounded-2xl border border-champagne/40 lg:block" />
      </div>

      <div className="container-boutique relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Imagery */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-[470px] pb-10 pl-3 sm:pb-12 sm:pl-6">
              <div
                aria-hidden="true"
                className="absolute -right-3 top-10 hidden h-[78%] w-[80%] rounded-[2rem] border border-champagne/70 sm:block"
              />
              <div className="relative aspect-[4/5] w-[87%] overflow-hidden rounded-[2rem] bg-beige shadow-soft">
                <Image
                  src="/images/story-ghats.jpg"
                  alt={c.mainAlt}
                  fill
                  sizes="(max-width: 1024px) 87vw, 410px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/65 via-transparent to-transparent" />
                {/* Caption stops short of the overlapping detail card */}
                <div className="absolute bottom-4 left-4 right-[45%] flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/70 px-3 py-2.5 backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-[45%] sm:gap-3 sm:px-4 sm:py-3">
                  <span aria-hidden="true" className="shrink-0 text-[12px] text-champagne sm:text-sm">
                    ✦
                  </span>
                  <p className="text-[12.5px] font-medium leading-snug text-ivory sm:text-[13px]">
                    {c.caption}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 right-0 w-[42%] max-w-[200px] -rotate-2 overflow-hidden rounded-2xl border-[6px] border-surface shadow-warm-3">
                <div className="relative aspect-[4/5] bg-beige">
                  <Image
                    src="/images/story-artisan.jpg"
                    alt={c.detailAlt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 190px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="mt-4 font-display text-heading-1 font-semibold leading-[1.15] text-brand">
              {c.heading}
            </h2>

            <p className="mt-6 text-body-lg leading-relaxed text-secondary">{c.body}</p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-secondary/95">{c.body2}</p>

            <ul className="mt-8 space-y-3.5 border-t border-subtle pt-6">
              {c.pillars.map((pillar) => (
                <li key={pillar.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                  <p className="text-[15px] leading-relaxed text-secondary">
                    <span className="mr-2 font-display text-[1.08rem] font-semibold text-brand">
                      {pillar.title}
                    </span>
                    {pillar.text}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-r-2xl border-l-2 border-champagne bg-ivory px-6 py-5 shadow-warm-1">
              <p className="font-tagline text-lg italic leading-snug text-brand">
                “{c.tagline}”
              </p>
              <p
                className={`mt-1.5 text-[10.5px] font-semibold text-brown ${
                  isHi ? "" : "uppercase tracking-[0.18em]"
                }`}
              >
                {c.brand}
              </p>
            </div>

            <div className="mt-8">
              <Link href={`/${locale}/#collections`} className="btn-secondary group">
                {c.cta}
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
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
