/* Purushottam Vastralaya & Dresses — Language Switcher
   Design System §5.3: visible text control, explicit labels (English / हिंदी),
   accessible name, current-state indicator. Never icon-only.
*/
"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALE_LABELS, addLocale, type Locale } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  /** Compact labels for narrow headers: EN / हिं */
  compact?: boolean;
  /** Use light styling on burgundy surfaces */
  tone?: "default" | "light";
  className?: string;
}

export const LanguageSwitcher = ({
  locale,
  compact = false,
  tone = "default",
  className,
}: LanguageSwitcherProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const isLight = tone === "light";

  const switchTo = (target: Locale) => {
    if (target === locale) return;
    router.push(addLocale(pathname || `/${locale}/`, target));
  };

  return (
    <div
      role="group"
      aria-label={locale === "hi" ? "भाषा चुनें" : "Choose language"}
      className={[
        "inline-flex items-center rounded-full border p-0.5",
        isLight
          ? "border-ivory/25 bg-ivory/10"
          : "border-subtle bg-paper",
        className ?? "",
      ].join(" ")}
    >
      {(["en", "hi"] as const).map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => switchTo(code)}
            aria-pressed={active}
            aria-label={
              active
                ? `${LOCALE_LABELS[code]} — ${locale === "hi" ? "चयनित भाषा" : "selected language"}`
                : `${locale === "hi" ? "भाषा बदलें" : "Switch language to"} ${LOCALE_LABELS[code]}`
            }
            className={[
              "inline-flex min-h-[32px] items-center justify-center rounded-full font-semibold leading-none transition-colors",
              compact ? "px-2 text-[11px]" : "px-2.5 sm:px-3 text-[11.5px] sm:text-[12px]",
              active
                ? isLight
                  ? "bg-champagne text-[#4C1D2B]"
                  : "bg-brand text-ivory"
                : isLight
                  ? "text-ivory/80 hover:text-ivory"
                  : "text-brown hover:text-brand",
            ].join(" ")}
          >
            {compact ? (code === "en" ? "EN" : "हिं") : LOCALE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
};
