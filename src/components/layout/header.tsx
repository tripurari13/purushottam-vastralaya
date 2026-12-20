/* Purushottam Vastralaya & Dresses — Site Header
   Design System §5.3: Official logo, primary navigation, language switcher,
   WhatsApp CTA. Warm ivory glass bar with a burgundy announcement strip
   carrying the official tagline. No black anywhere.
*/
"use client";

import * as React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";

interface SiteHeaderProps {
  locale: "en" | "hi";
}

interface NavItem {
  label: string;
  hash?: string;
  path?: string;
}

const copy = {
  en: {
    nav: [
      { label: "Women", path: "/collections/womens-collection/" },
      { label: "Men", path: "/collections/mens-collection/" },
      { label: "Kids", path: "/collections/kids-collection/" },
      { label: "Fabrics", path: "/collections/fabrics-vastralaya/" },
      { label: "Winter Wear", path: "/collections/winter-wear-accessories/" },
      { label: "Our Story", path: "/about/" },
      { label: "Contact", path: "/contactus" },
    ] as NavItem[],
    whatsapp: "Enquire on WhatsApp",
    whatsappShort: "WhatsApp",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    tagline: "The Legacy of Truth Since 1995",
  },
  hi: {
    nav: [
      { label: "महिलाएँ", path: "/collections/womens-collection/" },
      { label: "पुरुष", path: "/collections/mens-collection/" },
      { label: "बच्चे", path: "/collections/kids-collection/" },
      { label: "फैब्रिक्स", path: "/collections/fabrics-vastralaya/" },
      { label: "विंटर वियर", path: "/collections/winter-wear-accessories/" },
      { label: "हमारी कहानी", path: "/about/" },
      { label: "संपर्क", path: "/contactus" },
    ] as NavItem[],
    whatsapp: "व्हाट्सएप पर पूछें",
    whatsappShort: "WhatsApp",
    menuOpen: "मेनू खोलें",
    menuClose: "मेनू बंद करें",
    tagline: "The Legacy of Truth Since 1995",
  },
} as const;

export const SiteHeader = ({ locale }: SiteHeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const closeMenu = React.useCallback(() => setIsMenuOpen(false), []);
  const t = copy[locale];

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement strip — official tagline, exact wording in both locales */}
      <div className="on-dark bg-brand text-ivory">
        <div className="container-boutique flex h-9 items-center justify-center gap-3 sm:justify-between">
          <span className="hidden sm:inline text-[10px] font-medium uppercase tracking-[0.24em] text-ivory/75">
            Purushottam Vastralaya &amp; Dresses
          </span>
          <span className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">
            <span aria-hidden="true" className="text-champagne">✦</span>
            {t.tagline}
            <span aria-hidden="true" className="text-champagne">✦</span>
          </span>
          <span className="hidden sm:inline text-[10px] font-medium uppercase tracking-[0.24em] text-champagne">
            Est. 1995
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={[
          "border-b border-subtle bg-ivory transition-shadow duration-300",
          isScrolled ? "shadow-[0_10px_30px_-18px_rgba(74,48,53,0.45)]" : "",
        ].join(" ")}
      >
        <div className="container-boutique">
          <div className="flex h-[68px] items-center justify-between gap-2 sm:h-[76px] sm:gap-3">
            <BrandLogo priority width={46} locale={locale} />

            {/* Desktop navigation */}
            <nav
              className="hidden lg:flex items-center gap-0.5 xl:gap-1"
              aria-label={locale === "hi" ? "मुख्य नेविगेशन" : "Primary navigation"}
            >
              {t.nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.path ? `/${locale}${item.path}` : item.hash!}
                  className="no-underline rounded-full px-2 xl:px-3.5 py-2 text-[12.5px] xl:text-[13.5px] font-medium tracking-[0.01em] text-cocoa hover:bg-brand/[0.06] hover:text-brand transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Utilities */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              <div className="sm:hidden">
                <LanguageSwitcher locale={locale} compact />
              </div>
              <div className="hidden sm:block">
                <LanguageSwitcher locale={locale} />
              </div>

              {/* Full pill from xl; icon-only round button on lg–xl where the
                  full nav + language switcher + pill would exceed the row. */}
              <div className="hidden xl:block">
                <a
                  href="https://wa.me/+91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !min-h-[44px] !px-5 !py-2.5 !text-[13px] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>
                    <span className="hidden xl:inline">Enquire on </span>
                    {t.whatsappShort}
                  </span>
                </a>
              </div>
              <div className="hidden lg:inline-flex xl:hidden">
                <a
                  href="https://wa.me/+91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.whatsapp}
                  className="btn-primary !h-11 !min-h-[44px] !w-11 !p-0"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                aria-label={t.menuOpen}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-subtle bg-paper text-cocoa hover:border-brand hover:text-brand transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M4 7h16M4 12h16M4 17h11" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} locale={locale} />
    </header>
  );
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.54 0-3.05-.41-4.37-1.19l-.31-.18-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23-.01 4.54-3.7 8.27-8.04 8.27Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.18-.48-.3Z" />
    </svg>
  );
}
