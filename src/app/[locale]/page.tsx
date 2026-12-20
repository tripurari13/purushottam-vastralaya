/* Purushottam Vastralaya & Dresses — Homepage
   Phase 3.2: Family fashion destination homepage — hero, category ribbon,
   brand intro, five-group "Shop by Category", featured collection, craft
   storytelling, store experience and closing CTA.
   No backend, no database, no API connections.
*/

import { HeroSection } from "@/components/homepage/HeroSection";
import { BrandIntroSection } from "@/components/homepage/BrandIntroSection";
import { CategorySection } from "@/components/homepage/CategorySection";
import { FeaturedCollectionSection } from "@/components/homepage/FeaturedCollectionSection";
import { StorytellingSection } from "@/components/homepage/StorytellingSection";
import { StoreSection } from "@/components/homepage/StoreSection";
import { CTSection } from "@/components/homepage/CTSection";
import { CATEGORY_GROUPS } from "@/lib/content/category-groups";

export const metadata = {
  title: "Home — Purushottam Vastralaya & Dresses",
  description:
    "Complete family fashion — women's sarees & ethnic wear, men's wear, kids' styles, fabrics and winter essentials. The Legacy of Truth Since 1995.",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: "en" | "hi" }>;
}) {
  const { locale: requestedLocale } = await params;
  // The locale layout rejects unknown locales with notFound(). Normalise here
  // as well so this page never indexes locale-keyed copy with an invalid value
  // while that boundary resolves (e.g. /favicon.ico matches [locale]).
  const locale: "en" | "hi" = requestedLocale === "hi" ? "hi" : "en";
  const isHi = locale === "hi";
  // Ribbon mirrors the five primary category groups (single source of truth)
  const stripItems = CATEGORY_GROUPS.map((group) => group.copy[locale].title);

  return (
    <>
      <HeroSection locale={locale} />

      {/* Category ribbon */}
      <div className="on-dark border-y border-champagne/20 bg-[#4C1D2B] text-ivory">
        <div className="container-boutique flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-4 sm:gap-x-6">
          {stripItems.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-4 sm:gap-6">
              <span
                className={`font-display text-[12px] font-medium text-ivory/90 sm:text-[13px] xl:text-[14.5px] ${
                  isHi ? "" : "tracking-[0.06em]"
                }`}
              >
                {item}
              </span>
              {index < stripItems.length - 1 && (
                <span aria-hidden="true" className="text-[9px] text-champagne/80">
                  ✦
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      <BrandIntroSection locale={locale} />
      <CategorySection locale={locale} />
      <FeaturedCollectionSection locale={locale} />
      <StorytellingSection locale={locale} />
      <StoreSection locale={locale} />
      <CTSection locale={locale} />
    </>
  );
}
