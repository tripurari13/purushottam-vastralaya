/* Purushottam Vastralaya & Dresses — About Us Page
   Route: /[locale]/about/
   Cinematic hero → Our Legacy → Our Philosophy → Our Collections →
   Tradition Meets Modern → Closing brand statement. Reuses existing header
   and footer from the locale layout. No backend, database or API connections.
   Complete English + Hindi copy. No invented business details.
*/

import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { OurLegacy } from "@/components/about/OurLegacy";
import { OurPhilosophy } from "@/components/about/OurPhilosophy";
import { OurCollections } from "@/components/about/OurCollections";
import { TraditionMeetsModern } from "@/components/about/TraditionMeetsModern";
import { ClosingBrandStatement } from "@/components/about/ClosingBrandStatement";

type LocaleParams = { params: Promise<{ locale: string }> };

const normaliseLocale = (requested: string | undefined): "en" | "hi" =>
  requested === "hi" ? "hi" : "en";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = normaliseLocale((await params).locale);
  const isHi = locale === "hi";

  const title = isHi
    ? "हमारे बारे में — पुरुषोत्तम वस्त्रालय एंड ड्रेसेस"
    : "About Us — Purushottam Vastralaya & Dresses";
  const description = isHi
    ? "1995 से स्थापित, पुरुषोत्तम वस्त्रालय एंड ड्रेसेस भारतीय वस्त्र विरासत और आधुनिक फैशन का संगम है। महिलाओं, पुरुषों और बच्चों के लिए परंपरागत वस्त्रालय और रेडीमेड पहनावा। The Legacy of Truth Since 1995."
    : "Established in 1995, Purushottam Vastralaya & Dresses brings together Indian textile heritage and modern fashion sensibility. Traditional vastralaya and readymade wear for women, men and children. The Legacy of Truth Since 1995.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/about/`,
      languages: {
        en: "/en/about/",
        hi: "/hi/about/",
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: isHi ? "hi_IN" : "en_IN",
      url: `/${locale}/about/`,
      siteName: "Purushottam Vastralaya & Dresses",
    },
  };
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = normaliseLocale((await params).locale);

  return (
    <>
      <AboutHero locale={locale} />
      <OurLegacy locale={locale} />
      <OurPhilosophy locale={locale} />
      <OurCollections locale={locale} />
      <TraditionMeetsModern locale={locale} />
      <ClosingBrandStatement locale={locale} />
    </>
  );
}
