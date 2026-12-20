/* Purushottam Vastralaya & Dresses — Mobile Menu Drawer
   Ivory drawer with warm burgundy veil (never black), 44px targets,
   language switcher, and WhatsApp CTA. Navigation uses on-page anchors
   so every link works on the homepage without unbuilt routes.
*/
"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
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
      { label: "Home", hash: "#top" },
      { label: "Women", path: "/collections/womens-collection/" },
      { label: "Men", path: "/collections/mens-collection/" },
      { label: "Kids", path: "/collections/kids-collection/" },
      { label: "Fabrics", path: "/collections/fabrics-vastralaya/" },
      { label: "Winter Wear", path: "/collections/winter-wear-accessories/" },
      { label: "Our Story", path: "/about/" },
      { label: "Contact", path: "/contactus" },
    ] as NavItem[],
    menuLabel: "Mobile navigation",
    close: "Close menu",
    whatsapp: "Enquire on WhatsApp",
    tagline: "The Legacy of Truth Since 1995",
  },
  hi: {
    nav: [
      { label: "होम", hash: "#top" },
      { label: "महिलाएँ", path: "/collections/womens-collection/" },
      { label: "पुरुष", path: "/collections/mens-collection/" },
      { label: "बच्चे", path: "/collections/kids-collection/" },
      { label: "फैब्रिक्स", path: "/collections/fabrics-vastralaya/" },
      { label: "विंटर वियर", path: "/collections/winter-wear-accessories/" },
      { label: "हमारी कहानी", path: "/about/" },
      { label: "संपर्क", path: "/contactus" },
    ] as NavItem[],
    menuLabel: "मोबाइल नेविगेशन",
    close: "मेनू बंद करें",
    whatsapp: "व्हाट्सएप पर पूछें",
    tagline: "The Legacy of Truth Since 1995",
  },
} as const;

export const MobileMenu = ({ isOpen, onClose, locale }: MobileMenuProps) => {
  const prefersReducedMotion = useReducedMotion();
  const t = copy[locale];
  const panelRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []
      );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep keyboard focus inside the open drawer
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const insidePanel = !!active && !!panelRef.current?.contains(active);
      if (event.shiftKey) {
        if (!insidePanel || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!insidePanel || active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      // Start focus on the close button for predictable keyboard flow
      panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
      // Hand focus back to the menu trigger when the drawer closes
      document
        .querySelector<HTMLElement>('button[aria-controls="mobile-navigation"]')
        ?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-40 bg-[#4C1D2B]/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            key="drawer"
            ref={panelRef}
            id="mobile-navigation"
            initial={{ x: prefersReducedMotion ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: prefersReducedMotion ? 0 : "100%" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-[88%] max-w-[370px] flex-col bg-ivory shadow-warm-3"
            role="dialog"
            aria-modal="true"
            aria-label={t.menuLabel}
          >
            <div className="flex items-center justify-between border-b border-subtle px-6 py-4">
              <BrandLogo locale={locale} width={46} />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-subtle text-cocoa hover:border-brand hover:text-brand transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-5" aria-label={t.menuLabel}>
              <ul className="divide-y divide-subtle/70">
                {t.nav.map((item, index) => (
                  <li key={`${item.label}-${index}`}>
                    <Link
                      href={item.path ? `/${locale}${item.path}` : `/${locale}/${item.hash!}`}
                      onClick={onClose}
                      className="no-underline flex items-center justify-between py-3.5 font-display text-[1.35rem] font-medium text-cocoa hover:text-brand transition-colors"
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="text-champagne text-sm">0{index + 1}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-4 border-t border-subtle px-6 py-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brown">
                  {locale === "hi" ? "भाषा" : "Language"}
                </span>
                <LanguageSwitcher locale={locale} />
              </div>

              <a
                href="https://wa.me/+91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="btn-primary w-full"
              >
                {t.whatsapp}
              </a>

              <p className="text-center font-tagline text-[13px] italic text-brown">
                “{t.tagline}”
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
