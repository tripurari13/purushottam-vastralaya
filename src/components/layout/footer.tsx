/* Purushottam Vastralaya & Dresses — Site Footer
   Deep burgundy close with the official logo lockup, official tagline,
   on-page anchor navigation, language switcher and WhatsApp contact.
   No black, no invented addresses, phone numbers, hours or social handles.
*/

import Link from "next/link";
import { BrandLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

interface SiteFooterProps {
  locale: "en" | "hi";
}

interface NavItem {
  label: string;
  hash?: string;
  path?: string;
}

const copy = {
  en: {
    blurb:
      "A complete family fashion destination — traditional vastralaya and readymade wear for men, women and children, rooted in trust and crafted for every celebration.",
    tagline: "The Legacy of Truth Since 1995",
    exploreTitle: "Explore",
    explore: [
      { label: "Women's Collection", path: "/collections/womens-collection/" },
      { label: "Men's Collection", path: "/collections/mens-collection/" },
      { label: "Kids' Collection", path: "/collections/kids-collection/" },
      { label: "Fabrics & Vastralaya", path: "/collections/fabrics-vastralaya/" },
      {
        label: "Winter Wear & Accessories",
        path: "/collections/winter-wear-accessories/",
      },
    ] as NavItem[],
    discoverTitle: "Discover",
    discover: [
      { label: "Our Story", path: "/about/" },
      { label: "Visit Our Store", path: "/contactus" },
      { label: "The Festive Edit", hash: "#featured" },
    ] as NavItem[],
    connectTitle: "Connect",
    whatsapp: "Enquire on WhatsApp",
    language: "Language",
    rights: "All rights reserved.",
    family: "Men · Women · Kids · Family",
  },
  hi: {
    blurb:
      "पूरे परिवार के लिए एक संपूर्ण फैशन गंतव्य — पुरुषों, महिलाओं और बच्चों के लिए पारंपरिक वस्त्रालय और रेडीमेड पहनावा, विश्वास में निहित और हर उत्सव के लिए तैयार।",
    tagline: "The Legacy of Truth Since 1995",
    exploreTitle: "श्रेणियाँ",
    explore: [
      { label: "महिलाओं का कलेक्शन", path: "/collections/womens-collection/" },
      { label: "पुरुषों का कलेक्शन", path: "/collections/mens-collection/" },
      { label: "बच्चों का कलेक्शन", path: "/collections/kids-collection/" },
      { label: "फैब्रिक्स और वस्त्रालय", path: "/collections/fabrics-vastralaya/" },
      {
        label: "विंटर वियर और एक्सेसरीज़",
        path: "/collections/winter-wear-accessories/",
      },
    ] as NavItem[],
    discoverTitle: "जानें",
    discover: [
      { label: "हमारी कहानी", path: "/about/" },
      { label: "हमारे स्टोर पर आएं", path: "/contactus" },
      { label: "फेस्टिव एडिट", hash: "#featured" },
    ] as NavItem[],
    connectTitle: "संपर्क",
    whatsapp: "व्हाट्सएप पर पूछें",
    language: "भाषा",
    rights: "सर्वाधिकार सुरक्षित।",
    family: "पुरुष · महिलाएँ · बच्चे · परिवार",
  },
} as const;

export const SiteFooter = ({ locale }: SiteFooterProps) => {
  const t = copy[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative overflow-hidden bg-[#4C1D2B] text-ivory">
      {/* Soft decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-champagne/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-burgundy/40 blur-3xl"
      />

      <div className="container-boutique relative z-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo variant="stacked" tone="light" locale={locale} width={84} />
            <p className="mx-auto mt-5 max-w-sm text-center text-[15px] leading-relaxed text-ivory/75 lg:mx-0 lg:text-left">
              {t.blurb}
            </p>
            <p className="mt-5 text-center font-tagline text-lg italic text-champagne lg:text-left">
              “{t.tagline}”
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3 lg:pt-2">
            <h3 className="font-display text-[1.05rem] font-semibold tracking-wide text-champagne">
              {t.exploreTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {t.explore.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.path ? `/${locale}${item.path}` : item.hash!}
                    className="no-underline text-[14.5px] leading-snug text-ivory/75 hover:text-champagne transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div className="lg:col-span-2 lg:pt-2">
            <h3 className="font-display text-[1.05rem] font-semibold tracking-wide text-champagne">
              {t.discoverTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {t.discover.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.path ? `/${locale}${item.path}` : item.hash!}
                    className="no-underline text-[14.5px] text-ivory/75 hover:text-champagne transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3 lg:pt-2">
            <h3 className="font-display text-[1.05rem] font-semibold tracking-wide text-champagne">
              {t.connectTitle}
            </h3>
            <a
              href="https://wa.me/+91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline mt-4 inline-flex items-center gap-2 rounded-full border border-ivory/25 px-4 py-2.5 text-[13.5px] font-medium text-ivory hover:border-champagne hover:text-champagne transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm4.52 13.99c-.21.58-1.21 1.11-1.68 1.18-.43.06-.96.09-1.55-.1-.36-.12-.81-.27-1.4-.52-2.46-1.06-4.07-3.54-4.19-3.7-.12-.16-1-1.33-1-2.54 0-1.21.63-1.8.86-2.05.23-.25.5-.31.66-.31h.48c.15.01.36-.05.56.43.21.5.71 1.73.77 1.85.06.12.1.27.02.43-.09.16-.13.27-.25.41-.12.14-.26.32-.37.43-.13.12-.25.25-.11.5.15.25.64 1.06 1.38 1.72.94.84 1.74 1.11 1.99 1.23.25.12.4.1.54-.06.14-.16.62-.72.78-.97.17-.24.33-.2.56-.12.22.09 1.44.69 1.69.81.25.12.42.19.48.3.07.1.07.6-.14 1.18Z" />
              </svg>
              {t.whatsapp}
            </a>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/55">
                {t.language}
              </p>
              <LanguageSwitcher locale={locale} tone="light" className="mt-2.5" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[12.5px] text-ivory/60">
            © {year} Purushottam Vastralaya &amp; Dresses. {t.rights}
          </p>
          <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne/90">
            <span aria-hidden="true">✦</span>
            {t.family}
            <span aria-hidden="true">✦</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
