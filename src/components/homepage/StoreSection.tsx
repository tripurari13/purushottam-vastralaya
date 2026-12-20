/* Purushottam Vastralaya & Dresses — Store Experience Section
   Invites visitors to the physical boutique with arch-framed interior
   photography and factual service notes. No invented address, phone,
   opening hours or map data — contact happens via WhatsApp.
*/

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/homepage/Reveal";

interface StoreSectionProps {
  locale: "en" | "hi";
}

const content: Record<
  string,
  {
    eyebrow: string;
    heading: string;
    body: string;
    features: Array<{ title: string; text: string }>;
    primaryCta: string;
    secondaryCta: string;
    floatTitle: string;
    floatText: string;
    imageAlt: string;
    detailAlt: string;
  }
> = {
  en: {
    eyebrow: "Visit Our Store",
    heading: "Experience the boutique in person",
    body: "Step into Purushottam Vastralaya & Dresses to explore fabrics up close, feel the fall of a saree and find the right fit for every member of your family. Our team is here to guide you with personal attention.",
    features: [
      { title: "Explore fabrics & fits", text: "See colours, weaves and drapes in person." },
      {
        title: "Personal guidance",
        text: "Thoughtful help for weddings, festivities and everyday wear.",
      },
      {
        title: "Plan your visit",
        text: "Message us on WhatsApp for store directions and enquiries.",
      },
    ],
    primaryCta: "Enquire on WhatsApp",
    secondaryCta: "View Collections",
    floatTitle: "Personal boutique service",
    floatText: "Men · Women · Kids",
    imageAlt: "Warm, minimal boutique interior with racks of elegant clothing",
    detailAlt: "Clothing displayed on warm-lit shelves inside a boutique",
  },
  hi: {
    eyebrow: "हमारे स्टोर पर आएं",
    heading: "बुटीक का अनुभव करें, व्यक्तिगत रूप से",
    body: "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस में आकर कपड़ों को करीब से देखें, साड़ी की गिरावट महसूस करें और अपने परिवार के हर सदस्य के लिए सही फिट चुनें। हमारी टीम व्यक्तिगत ध्यान के साथ आपका मार्गदर्शन करने के लिए यहाँ है।",
    features: [
      { title: "कपड़े और फिटिंग देखें", text: "रंग, बुनाई और ड्रेप को करीब से देखें।" },
      {
        title: "व्यक्तिगत मार्गदर्शन",
        text: "शादियों, उत्सवों और रोज़मर्रा के लिए सोच-समझकर सहायता।",
      },
      {
        title: "अपनी यात्रा की योजना बनाएं",
        text: "स्टोर का पता और किसी भी जानकारी के लिए व्हाट्सएप पर संदेश करें।",
      },
    ],
    primaryCta: "व्हाट्सएप पर पूछें",
    secondaryCta: "कलेक्शन देखें",
    floatTitle: "व्यक्तिगत बुटीक सेवा",
    floatText: "पुरुष · महिलाएँ · बच्चे",
    imageAlt: "सुंदर कपड़ों से सजा गर्मजोशी भरा बुटीक इंटीरियर",
    detailAlt: "बुटीक में गर्म रोशनी वाले शेल्फ पर सजे कपड़े",
  },
};

export const StoreSection = ({ locale }: StoreSectionProps) => {
  const c = content[locale];
  const isHi = locale === "hi";

  return (
    <section id="visit" className="section relative overflow-hidden bg-[#F1E8D9]">
      {/* Decorative backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-brand/[0.07] blur-3xl" />
        <div className="texture-dots absolute left-0 top-0 h-56 w-56 opacity-30" />
      </div>

      <div className="container-boutique relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          {/* Copy */}
          <Reveal>
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 className="mt-4 font-display text-heading-1 font-semibold leading-[1.15] text-brand">
              {c.heading}
            </h2>

            <p className="mt-6 max-w-xl text-body-lg leading-relaxed text-secondary">{c.body}</p>

            <ul className="mt-8 space-y-3.5">
              {c.features.map((feature) => (
                <li
                  key={feature.title}
                  className="flex gap-4 rounded-2xl border border-[#DDCFBA] bg-paper/65 px-4 py-3.5 shadow-warm-1 backdrop-blur-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/[0.08] text-sm text-brand"
                  >
                    ✦
                  </span>
                  <div>
                    <p className="font-display text-[1.08rem] font-semibold leading-snug text-brand">
                      {feature.title}
                    </p>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-brown">{feature.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="https://wa.me/+91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm4.52 13.99c-.21.58-1.21 1.11-1.68 1.18-.43.06-.96.09-1.55-.1-.36-.12-.81-.27-1.4-.52-2.46-1.06-4.07-3.54-4.19-3.7-.12-.16-1-1.33-1-2.54 0-1.21.63-1.8.86-2.05.23-.25.5-.31.66-.31h.48c.15.01.36-.05.56.43.21.5.71 1.73.77 1.85.06.12.1.27.02.43-.09.16-.13.27-.25.41-.12.14-.26.32-.37.43-.13.12-.25.25-.11.5.15.25.64 1.06 1.38 1.72.94.84 1.74 1.11 1.99 1.23.25.12.4.1.54-.06.14-.16.62-.72.78-.97.17-.24.33-.2.56-.12.22.09 1.44.69 1.69.81.25.12.42.19.48.3.07.1.07.6-.14 1.18Z" />
                </svg>
                {c.primaryCta}
              </a>
              <Link href={`/${locale}/#collections`} className="btn-secondary group">
                {c.secondaryCta}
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

          {/* Imagery */}
          <Reveal delay={0.12}>
            <div className="relative mx-auto w-full max-w-[470px] pb-10 sm:pb-12">
              <div
                aria-hidden="true"
                className="arch-frame absolute -right-3 top-10 hidden h-[80%] w-[80%] border border-champagne/80 sm:block"
              />
              <div className="arch-frame relative ml-auto aspect-[5/6] w-[85%] overflow-hidden bg-beige shadow-soft">
                <Image
                  src="/images/store-interior.jpg"
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 85vw, 400px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/30 via-transparent to-transparent" />
              </div>

              {/* Secondary shelf detail */}
              <div className="absolute bottom-0 left-0 aspect-[4/5] w-[40%] max-w-[180px] rotate-2 overflow-hidden rounded-2xl border-[6px] border-[#F1E8D9] bg-beige shadow-warm-3">
                <Image
                  src="/images/store-shelves.jpg"
                  alt={c.detailAlt}
                  fill
                  sizes="(max-width: 1024px) 40vw, 170px"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating service card */}
              <div className="absolute left-0 top-6 z-10 max-w-[200px] rounded-2xl border border-subtle bg-paper/95 px-4 py-3.5 shadow-warm-3 backdrop-blur-sm sm:left-2 sm:top-10">
                <span aria-hidden="true" className="text-xs text-champagne">✦</span>
                <p className="mt-0.5 font-display text-[15px] font-semibold leading-snug text-brand">
                  {c.floatTitle}
                </p>
                <p
                  className={`mt-1 text-[10px] font-semibold text-brown ${
                    isHi ? "" : "uppercase tracking-[0.16em]"
                  }`}
                >
                  {c.floatText}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
