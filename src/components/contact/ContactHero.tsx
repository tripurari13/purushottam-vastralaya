/* Purushottam Vastralaya & Dresses — Contact: Contact Hero
   Premium editorial hero section for the Contact Us page.
   Elegant typography, layered composition, subtle depth effects.
*/

"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ContactHeroProps {
  locale: "en" | "hi";
}

const content = {
  en: {
    eyebrow: "Contact Us",
    headingLine1: "We'd Love to",
    headingLine2: "Hear From You.",
    subheading:
      "Have a question or looking for something special? We'd be delighted to help you find the perfect piece.",
    intro:
      "Whether you're searching for a particular saree, need help with a bridal ensemble, or want to visit our store in Benipur, Darbhanga — we're here for you.",
  },
  hi: {
    eyebrow: "संपर्क करें",
    headingLine1: "आपसे बात करके",
    headingLine2: "खुशी होगी।",
    subheading:
      "कोई सवाल है या कुछ खास ढूंढ रहे हैं? हम आपकी मदद करने में प्रसन्न होंगे।",
    intro:
      "चाहे आप किसी खास साड़ी की तलाश में हों, ब्राइडल पोशाक में मदद चाहिए हो, या बेनिपुर, दरभंगा स्थित हमारे स्टोर पर आना चाहते हों — हम यहां आपके लिए हैं।",
  },
} as const;

export const ContactHero = ({ locale }: ContactHeroProps) => {
  const c = content[locale];
  const prefersReducedMotion = useReducedMotion();
  const isHi = locale === "hi";

  return (
    <section
      id="contact-hero"
      className="relative overflow-hidden bg-ivory"
    >
      {/* Warm layered backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-28 h-[540px] w-[540px] rounded-full bg-champagne/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-28 h-[440px] w-[440px] rounded-full bg-brand/10 blur-3xl" />
        <div className="texture-dots absolute right-0 top-0 h-full w-[46%] opacity-40 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent)]" />
        <div className="absolute left-[46%] top-1/2 hidden h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/30 lg:block" />
        <div className="absolute left-[46%] top-1/2 hidden h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/10 lg:block" />
      </div>

      <div className="container-boutique relative z-10 pt-20 sm:pt-24 lg:pt-32 pb-20 sm:pb-24 lg:pb-32">
        <div className="grid items-start gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          {/* Copy */}
          <motion.div
            data-reveal=""
            initial={{
              opacity: prefersReducedMotion ? 1 : 0,
              y: prefersReducedMotion ? 0 : 26,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-subtle bg-paper/85 px-4 py-2 shadow-warm-1">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-champagne" />
              <span
                className={`text-[11px] font-semibold text-brand ${
                  isHi ? "tracking-[0.05em] text-[12px]" : "uppercase tracking-[0.2em]"
                }`}
              >
                {c.eyebrow}
              </span>
            </span>

            <h1 className="mt-5 font-display text-display-xl font-semibold leading-[1.04] text-brand">
              <span className="block">{c.headingLine1}</span>
              <span className={`block text-[#8A4155] ${isHi ? "" : "italic font-medium"}`}>
                {c.headingLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-secondary">
              {c.subheading}
            </p>

            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-secondary">
              {c.intro}
            </p>
          </motion.div>

          {/* Editorial image composition */}
          <motion.div
            data-reveal=""
            initial={{
              opacity: prefersReducedMotion ? 1 : 0,
              scale: prefersReducedMotion ? 1 : 0.96,
            }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[500px] pb-8 lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[44%] hidden h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/45 xl:block"
            />

            <div
              className="relative mx-auto w-full max-w-[400px] aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-brand"
            >
              <img
                src="/images/store-interior.jpg"
                alt="Boutique interior with garments on wooden racks"
                className="object-cover object-top w-full h-full"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/40 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5 rounded-xl border border-ivory/15 bg-[#3A1420]/60 px-3.5 py-2.5 backdrop-blur-sm">
                <span aria-hidden="true" className="text-xs text-champagne">
                  ✦
                </span>
                <span className="text-[12.5px] font-medium text-ivory">
                  Visit Our Store
                </span>
              </div>
            </div>

            {/* Est. 1995 stamp */}
            <div className="absolute left-[1%] top-[7%] z-10 flex h-[84px] w-[84px] flex-col items-center justify-center rounded-full bg-champagne text-[#4C1D2B] shadow-warm-3 ring-[6px] ring-ivory sm:left-[4%] sm:h-[96px] sm:w-[96px]">
              <span className="text-[9px] font-bold uppercase tracking-[0.22em]">EST.</span>
              <span className="font-display text-[1.45rem] font-bold leading-none sm:text-[1.7rem]">
                1995
              </span>
              <span aria-hidden="true" className="mt-1 text-[9px] leading-none">
                ✦
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
