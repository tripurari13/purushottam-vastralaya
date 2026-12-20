/* Purushottam Vastralaya & Dresses — Individual Collection Page
   Route: /[locale]/collections/[slug]/
   Renders one collection group with its hero, section content and closing
   brand statement. Slugs match the stable identifiers in collections.ts.
*/

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionsHero } from "@/components/collections/CollectionsHero";
import { ClosingSection } from "@/components/collections/ClosingSection";
import { WomenCollectionSection } from "@/components/collections/WomenCollectionSection";
import { MenCollectionSection } from "@/components/collections/MenCollectionSection";
import { KidsCollectionSection } from "@/components/collections/KidsCollectionSection";
import { FabricsCollectionSection } from "@/components/collections/FabricsCollectionSection";
import { WinterCollectionSection } from "@/components/collections/WinterCollectionSection";
import { COLLECTION_GROUPS, type CollectionLocale } from "@/lib/content/collections";

const COLLECTION_SECTIONS: Record<string, React.ComponentType<{ locale: CollectionLocale }>> = {
  "womens-collection": WomenCollectionSection,
  "mens-collection": MenCollectionSection,
  "kids-collection": KidsCollectionSection,
  "fabrics-vastralaya": FabricsCollectionSection,
  "winter-wear-accessories": WinterCollectionSection,
};

type LocaleParams = { params: Promise<{ locale: string; slug: string }> };

const normaliseLocale = (requested: string | undefined): CollectionLocale =>
  requested === "hi" ? "hi" : "en";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const normLocale = normaliseLocale(locale);
  const group = COLLECTION_GROUPS.find((g) => g.slug === slug);
  const isHi = normLocale === "hi";

  if (!group) {
    return {
      title: isHi ? "कलेक्शन नहीं मिला" : "Collection Not Found",
    };
  }

  return {
    title: isHi
      ? `${group.title.hi} — पुरुषोत्तम वस्त्रालय एंड ड्रेसेस`
      : `${group.title.en} — Purushottam Vastralaya & Dresses`,
    description: group.description[normLocale],
    alternates: {
      canonical: `/${normLocale}/collections/${slug}/`,
      languages: {
        en: `/en/collections/${slug}/`,
        hi: `/hi/collections/${slug}/`,
      },
    },
    openGraph: {
      title: isHi
        ? `${group.title.hi} — पुरुषोत्तम वस्त्रालय एंड ड्रेसेस`
        : `${group.title.en} — Purushottam Vastralaya & Dresses`,
      description: group.description[normLocale],
      type: "website",
      locale: isHi ? "hi_IN" : "en_IN",
      url: `/${normLocale}/collections/${slug}/`,
      siteName: "Purushottam Vastralaya & Dresses",
    },
  };
}

export default async function CollectionPage({ params }: LocaleParams) {
  const { locale, slug } = await params;
  const normLocale = normaliseLocale(locale);
  const group = COLLECTION_GROUPS.find((g) => g.slug === slug);

  if (!group || !COLLECTION_SECTIONS[slug]) {
    notFound();
  }

  const SectionComponent = COLLECTION_SECTIONS[slug];

  return (
    <>
      <CollectionsHero locale={normLocale} />
      <SectionComponent locale={normLocale} />
      <ClosingSection locale={normLocale} />
    </>
  );
}
