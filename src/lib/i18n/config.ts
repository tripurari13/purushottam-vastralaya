/* Purushottam Vastralaya & Dresses — i18n Configuration
   Phase 2: Locale support (en / hi), routing policy, and message loading.
   Mirrors I18N Strategy + Technical Architecture §4.
*/

export type Locale = "en" | "hi";

export const LOCALES: Locale[] = ["en", "hi"];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  hi: "हिंदी",
};

/* All supported paths are locale-prefixed. Structural segments stay identical
   across locales (WEBSITE_SITEMAP.md §1.4). */
export const LOCALE_PREFIX_PATTERN = /^\/((en|hi))\//;

/* Strip locale prefix from a pathname for internal routing */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  const match = pathname.match(LOCALE_PREFIX_PATTERN);
  if (match) {
    return { locale: match[1] as Locale, path: pathname.slice(match[0].length - 1) };
  }
  return { locale: DEFAULT_LOCALE, path: pathname };
}

/* Prepend locale prefix to a pathname */
export function addLocale(pathname: string, locale: Locale): string {
  const stripped = stripLocale(pathname).path;
  return `/${locale}${stripped}`;
}

/* Get the opposite locale for the switcher toggle */
export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "hi" : "en";
}

/* Message namespace keys — one file per domain */
export type MessageNamespace = "common" | "nav" | "shop" | "product" | "contact" | "admin" | "errors";

/* Build the messages import path for a locale + namespace */
export function messagesPath(locale: Locale, namespace: MessageNamespace): string {
  return `/messages/${locale}/${namespace}.json`;
}
