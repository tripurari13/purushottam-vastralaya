/* Purushottam Vastralaya & Dresses — About: Our Collections
   Introduces the five family-fashion collections with imagery and links
   to the existing Collections page.
*/

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/homepage/Reveal";

interface OurCollectionsProps {
  locale: "en" | "hi";
}

const copy = {
  en: {
    eyebrow: "Our Collections",
    heading: "Something for Everyone",
    intro:
      "Five distinct worlds for every member of the family. Each collection is curated with the same care that has defined our name since 1995.",
    collections: [
      {
        key: "womens-collection",
        title: "Women's Collection",
        titleHi: "महिलाओं का कलेक्शन",
        description:
          "Sarees, ethnic wear and bridal ensembles — from cotton weaves to festive lehengas.",
        descriptionHi: "साड़ियाँ, जातीय पहनावा और ब्राइडल पोशाकें — कॉटन बुनाई से लेकर उत्सव के लहंगे तक।",
        image: "/images/collection-women.jpg",
        imageAlt: "Woman wearing a deep red silk saree with gold zari border",
        linkText: "Explore Women's Collection",
        linkTextHi: "महिलाओं का कलेक्शन देखें",
      },
      {
        key: "mens-collection",
        title: "Men's Collection",
        titleHi: "पुरुषों का कलेक्शन",
        description:
          "Ethnic, casual and formal styles — kurtas, sherwanis, suits and everyday essentials.",
        descriptionHi: "जातीय, कैज़ुअल और फॉर्मल अंदाज़ — कुर्ते, शेरवानी, सूट और रोज़मर्रा की ज़रूरतें।",
        image: "/images/collection-men.jpg",
        imageAlt: "Man wearing a tailored green Nehru jacket over a white kurta",
        linkText: "Explore Men's Collection",
        linkTextHi: "पुरुषों का कलेक्शन देखें",
      },
      {
        key: "kids-collection",
        title: "Kids' Collection",
        titleHi: "बच्चों का कलेक्शन",
        description:
          "Festive and everyday styles for little ones — kurtas, lehengas and casual wear.",
        descriptionHi: "नन्हों के लिए उत्सव और रोज़मर्रा के अंदाज़ — कुर्ते, लहंगे और कैज़ुअल वियर।",
        image: "/images/collection-kids.jpg",
        imageAlt: "Young girl in a festive orange lehenga with traditional jewellery",
        linkText: "Explore Kids' Collection",
        linkTextHi: "बच्चों का कलेक्शन देखें",
      },
      {
        key: "fabrics-vastralaya",
        title: "Fabrics & Vastralaya",
        titleHi: "फैब्रिक्स और वस्त्रालय",
        description:
          "Suit materials, shirting, suiting and traditional weaves — the heart of our vastralaya.",
        descriptionHi: "सूट मटेरियल, शर्टिंग, सूटिंग और पारंपरिक बुनाई — हमारे वस्त्रालय का हृदय।",
        image: "/images/collection-fabrics.jpg",
        imageAlt: "Stacks of folded woven fabrics in warm earthy tones",
        linkText: "Explore Fabrics & Vastralaya",
        linkTextHi: "फैब्रिक्स और वस्त्रालय देखें",
      },
      {
        key: "winter-wear-accessories",
        title: "Winter Wear & Accessories",
        titleHi: "विंटर वियर और एक्सेसरीज़",
        description:
          "Shawls, stoles, sweaters and warm winter layers for the whole family.",
        descriptionHi: "शॉल, स्टोल, स्वेटर और पूरे परिवार के लिए सर्दियों की गर्म परतें।",
        image: "/images/collection-winter.jpg",
        imageAlt: "Woman draped in a patterned woven shawl",
        linkText: "Explore Winter Wear & Accessories",
        linkTextHi: "विंटर वियर और एक्सेसरीज़ देखें",
      },
    ],
  },
  hi: {
    eyebrow: "हमारे कलेक्शन",
    heading: "हर सदस्य के लिए कुछ",
    intro:
      "परिवार के हर सदस्य के लिए पाँच अलग दुनियाएँ। हर कलेक्शन उसी देखभाल के साथ चुना गया है जिसने 1995 से हमारे नाम को परिभाषित किया है।",
    collections: [
      {
        key: "womens-collection",
        title: "महिलाओं का कलेक्शन",
        titleHi: "महिलाओं का कलेक्शन",
        description: "साड़ियाँ, जातीय पहनावा और ब्राइडल पोशाकें — कॉटन बुनाई से लेकर उत्सव के लहंगे तक।",
        descriptionHi: "साड़ियाँ, जातीय पहनावा और ब्राइडल पोशाकें — कॉटन बुनाई से लेकर उत्सव के लहंगे तक।",
        image: "/images/collection-women.jpg",
        imageAlt: "गहरी लाल रेशमी साड़ी में सोने की ज़री किनारी वाली महिला",
        linkText: "महिलाओं का कलेक्शन देखें",
        linkTextHi: "महिलाओं का कलेक्शन देखें",
      },
      {
        key: "mens-collection",
        title: "पुरुषों का कलेक्शन",
        titleHi: "पुरुषों का कलेक्शन",
        description: "जातीय, कैज़ुअल और फॉर्मल अंदाज़ — कुर्ते, शेरवानी, सूट और रोज़मर्रा की ज़रूरतें।",
        descriptionHi: "जातीय, कैज़ुअल और फॉर्मल अंदाज़ — कुर्ते, शेरवानी, सूट और रोज़मर्रा की ज़रूरतें।",
        image: "/images/collection-men.jpg",
        imageAlt: "सफेद कुर्ते के ऊपर सजी हुई हरी नेहरू जैकेट पहने पुरुष",
        linkText: "पुरुषों का कलेक्शन देखें",
        linkTextHi: "पुरुषों का कलेक्शन देखें",
      },
      {
        key: "kids-collection",
        title: "बच्चों का कलेक्शन",
        titleHi: "बच्चों का कलेक्शन",
        description: "नन्हों के लिए उत्सव और रोज़मर्रा के अंदाज़ — कुर्ते, लहंगे और कैज़ुअल वियर।",
        descriptionHi: "नन्हों के लिए उत्सव और रोज़मर्रा के अंदाज़ — कुर्ते, लहंगे और कैज़ुअल वियर।",
        image: "/images/collection-kids.jpg",
        imageAlt: "पारंपरिक आभूषणों के साथ त्योहारी नारंगी लहंगे में बच्ची",
        linkText: "बच्चों का कलेक्शन देखें",
        linkTextHi: "बच्चों का कलेक्शन देखें",
      },
      {
        key: "fabrics-vastralaya",
        title: "फैब्रिक्स और वस्त्रालय",
        titleHi: "फैब्रिक्स और वस्त्रालय",
        description: "सूट मटेरियल, शर्टिंग, सूटिंग और पारंपरिक बुनाई — हमारे वस्त्रालय का हृदय।",
        descriptionHi: "सूट मटेरियल, शर्टिंग, सूटिंग और पारंपरिक बुनाई — हमारे वस्त्रालय का हृदय।",
        image: "/images/collection-fabrics.jpg",
        imageAlt: "गर्म पारंपरिक रंगों में मुड़े हुए बुने कपड़ों के ढेर",
        linkText: "फैब्रिक्स और वस्त्रालय देखें",
        linkTextHi: "फैब्रिक्स और वस्त्रालय देखें",
      },
      {
        key: "winter-wear-accessories",
        title: "विंटर वियर और एक्सेसरीज़",
        titleHi: "विंटर वियर और एक्सेसरीज़",
        description: "शॉल, स्टोल, स्वेटर और पूरे परिवार के लिए सर्दियों की गर्म परतें।",
        descriptionHi: "शॉल, स्टोल, स्वेटर और पूरे परिवार के लिए सर्दियों की गर्म परतें।",
        image: "/images/collection-winter.jpg",
        imageAlt: "नक्काशीदार बुनी शॉल में लिपटी महिला",
        linkText: "विंटर वियर और एक्सेसरीज़ देखें",
        linkTextHi: "विंटर वियर और एक्सेसरीज़ देखें",
      },
    ],
  },
} as const;

export const OurCollections = ({ locale }: OurCollectionsProps) => {
  const c = copy[locale];
  const isHi = locale === "hi";

  return (
    <section
      id="our-collections"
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

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.collections.map((collection) => (
              <Link
                key={collection.key}
                href={`/${locale}/collections/#${collection.key}`}
                className="group block"
              >
                <article className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-beige shadow-warm-1 ring-1 ring-brand/[0.06] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-warm-3">
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 360px, 480px"
                    className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#3A1420]/30 via-transparent to-transparent"
                  />
                  <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <span className="text-[11px] font-semibold text-champagne uppercase tracking-[0.2em]">
                        {isHi ? "कलेक्शन" : "Collection"}
                      </span>
                      <h3
                        className={`mt-2 font-display text-[1.15rem] font-semibold text-ivory leading-snug ${isHi ? "leading-[1.35]" : "leading-[1.12]"}`}
                      >
                        {isHi ? collection.titleHi : collection.title}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/80">
                        {isHi ? collection.descriptionHi : collection.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-champagne"
                      />
                      <span className={`text-[12.5px] font-semibold text-brand ${isHi ? "tracking-normal" : "uppercase tracking-[0.18em]"}`}>
                        {isHi ? collection.linkTextHi : collection.linkText}
                      </span>
                      <svg
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          d="M12 5v14m-5-5 5 5 5-5"
                        />
                      </svg>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
