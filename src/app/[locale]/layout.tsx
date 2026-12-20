/* Locale layout — wraps every /[locale]/ page with shell, header, footer.
   Sets document lang, loads messages, and provides locale context.
   Next.js 15: params must be awaited before accessing properties.
*/

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import { LangSetter } from "@/components/layout/lang-setter";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const locale = (await params).locale || DEFAULT_LOCALE;
  return {
    title: `Purushottam Vastralaya & Dresses — ${locale.toUpperCase()}`,
    description:
      "Complete family fashion — women's sarees & ethnic wear, men's wear, kids' styles, fabrics and winter essentials. The Legacy of Truth Since 1995.",
    alternates: {
      languages: {
        en: "/en/",
        hi: "/hi/",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const locale = (await params).locale || DEFAULT_LOCALE;

  if (!LOCALES.includes(locale)) {
    notFound();
  }

  return (
    <div lang={locale} className="min-h-screen bg-background text-text-primary">
      <LangSetter />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader locale={locale} />
      <main id="main-content" className="w-full">
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
