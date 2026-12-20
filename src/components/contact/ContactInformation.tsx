/* Purushottam Vastralaya & Dresses — Contact: Contact Information
   Premium contact information cards: Visit Our Store, Call Us, WhatsApp,
   Business Hours. Neutral placeholder messages when verified details
   are not available — no fabricated phone numbers or hours.
*/

import { Reveal } from "@/components/homepage/Reveal";
import { STORE_PHONE, STORE_WHATSAPP, STORE_HOURS } from "@/lib/content/store-location";

interface ContactInformationProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Contact Information",
    heading: "Get in Touch",
    intro:
      "Reach us through your preferred channel. Store visits are welcome by appointment.",
    cards: [
      {
        title: "Visit Our Store",
        titleHi: "हमारे स्टोर पर आएं",
        icon: "📍",
        body:
          "Benipur, Darbhanga, Bihar, India",
        bodyHi: "बेनिपुर, दरभंगा, बिहार, भारत",
        bodySmall: "Traditional vastralaya and readymade wear",
        bodySmallHi: "पारंपरिक वस्त्रालय और रेडीमेड पहनावा",
      },
      {
        title: "Call Us",
        titleHi: "कॉल करें",
        icon: "📞",
        body: STORE_PHONE ?? "Contact details will be updated soon.",
        bodyHi: STORE_PHONE ?? "संपर्क विवरण जल्द ही अपडेट किए जाएंगे।",
        bodySmall: "Available during business hours",
        bodySmallHi: "कार्य घंटों के दौरान उपलब्ध",
      },
      {
        title: "WhatsApp",
        titleHi: "व्हाट्सएप",
        icon: "✉️",
        body: STORE_WHATSAPP ?? "Contact details will be updated soon.",
        bodyHi: STORE_WHATSAPP ?? "संपर्क विवरण जल्द ही अपडेट किए जाएंगे।",
        bodySmall: "Quick enquiries and orders",
        bodySmallHi: "त्वरित पूछताछ और ऑर्डर",
      },
      {
        title: "Business Hours",
        titleHi: "कार्य घंटे",
        icon: "🕒",
        body: STORE_HOURS ?? "Business hours will be updated soon.",
        bodyHi: STORE_HOURS ?? "कार्य घंटे जल्द ही अपडेट किए जाएंगे।",
        bodySmall: "Please call before visiting",
        bodySmallHi: "आने से पहले कृपया कॉल करें",
      },
    ],
  },
  hi: {
    eyebrow: "संपर्क जानकारी",
    heading: "संपर्क में रहें",
    intro:
      "अपने पसंदीदा माध्यम से हम तक पहुंचें। स्टोर पर आने का स्वागत है।",
    cards: [
      {
        title: "हमारे स्टोर पर आएं",
        titleHi: "हमारे स्टोर पर आएं",
        icon: "📍",
        body: "बेनिपुर, दरभंगा, बिहार, भारत",
        bodyHi: "बेनिपुर, दरभंगा, बिहार, भारत",
        bodySmall: "पारंपरिक वस्त्रालय और रेडीमेड पहनावा",
        bodySmallHi: "पारंपरिक वस्त्रालय और रेडीमेड पहनावा",
      },
      {
        title: "कॉल करें",
        titleHi: "कॉल करें",
        icon: "📞",
        body: STORE_PHONE ?? "संपर्क विवरण जल्द ही अपडेट किए जाएंगे।",
        bodyHi: STORE_PHONE ?? "संपर्क विवरण जल्द ही अपडेट किए जाएंगे।",
        bodySmall: "कार्य घंटों के दौरान उपलब्ध",
        bodySmallHi: "कार्य घंटों के दौरान उपलब्ध",
      },
      {
        title: "व्हाट्सएप",
        titleHi: "व्हाट्सएप",
        icon: "✉️",
        body: STORE_WHATSAPP ?? "संपर्क विवरण जल्द ही अपडेट किए जाएंगे।",
        bodyHi: STORE_WHATSAPP ?? "संपर्क विवरण जल्द ही अपडेट किए जाएंगे।",
        bodySmall: "त्वरित पूछताछ और ऑर्डर",
        bodySmallHi: "त्वरित पूछताछ और ऑर्डर",
      },
      {
        title: "कार्य घंटे",
        titleHi: "कार्य घंटे",
        icon: "🕒",
        body: STORE_HOURS ?? "कार्य घंटे जल्द ही अपडेट किए जाएंगे।",
        bodyHi: STORE_HOURS ?? "कार्य घंटे जल्द ही अपडेट किए जाएंगे।",
        bodySmall: "आने से पहले कृपया कॉल करें",
        bodySmallHi: "आने से पहले कृपया कॉल करें",
      },
    ],
  },
} as const;

interface ContactCard {
  title: string;
  titleHi: string;
  icon: string;
  body: string;
  bodyHi: string;
  bodySmall: string;
  bodySmallHi: string;
}

export const ContactInformation = ({ locale }: ContactInformationProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";
  const cards: readonly ContactCard[] = c.cards;

  return (
    <section
      id="contact-information"
      className="relative scroll-mt-16 overflow-hidden bg-[#F1E8D9]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl" />
        <div className="texture-dots absolute left-0 top-0 h-64 w-64 opacity-30" />
      </div>

      <div className="container-boutique relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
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
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 p-8 rounded-2xl border border-subtle bg-paper shadow-warm-1 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-warm-2 group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[24px]">{card.icon}</span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-champagne"
                  />
                </div>
                <h3
                  className={`font-display text-[1.15rem] font-semibold text-brand leading-snug ${isHi ? "leading-[1.35]" : "leading-[1.12]"}`}
                >
                  {isHi ? card.titleHi : card.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-secondary">
                  {isHi ? card.bodyHi : card.body}
                </p>
                <p className={`mt-2 text-[13px] leading-relaxed text-brown ${isHi ? "" : "uppercase tracking-[0.14em]"}`}>
                  {isHi ? card.bodySmallHi : card.bodySmall}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
