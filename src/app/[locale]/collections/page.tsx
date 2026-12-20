/* Purushottam Vastralaya & Dresses — Collections page (Phase 4)
   Route: /[locale]/collections/
   Cinematic hero → primary collection showcase → sticky section navigation →
   Women's, Men's, Kids', Fabrics & Vastralaya, Winter Wear & Accessories →
   closing brand section. The locale layout supplies the existing header and
   footer; no backend, database or API connections.

   All navigation on this page is in-page anchors: category detail routes are
   intentionally not linked until those pages exist.
*/

import type { Metadata } from "next";
import { CollectionsHero } from "@/components/collections/CollectionsHero";
import { CollectionShowcase } from "@/components/collections/CollectionShowcase";
import { CollectionSubNav } from "@/components/collections/CollectionSubNav";
import { WomenCollectionSection } from "@/components/collections/WomenCollectionSection";
import { MenCollectionSection } from "@/components/collections/MenCollectionSection";
import { KidsCollectionSection } from "@/components/collections/KidsCollectionSection";
import { FabricsCollectionSection } from "@/components/collections/FabricsCollectionSection";
import { WinterCollectionSection } from "@/components/collections/WinterCollectionSection";
import { ClosingSection } from "@/components/collections/ClosingSection";
import { COLLECTION_GROUPS, type CollectionLocale } from "@/lib/content/collections";

type LocaleParams = { params: Promise<{ locale: string }> };

const normaliseLocale = (requested: string | undefined): CollectionLocale =>
  requested === "hi" ? "hi" : "en";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = normaliseLocale((await params).locale);
  const isHi = locale === "hi";

  const title = isHi
    ? "कलेक्शन — पुरुषोत्तम वस्त्रालय एंड ड्रेसेस"
    : "Collections — Purushottam Vastralaya & Dresses";
  const description = isHi
    ? "महिलाओं, पुरुषों और बच्चों के कलेक्शन, फैब्रिक्स और वस्त्रालय तथा विंटर वियर और एक्सेसरीज़ — परिवार के हर सदस्य के लिए चुनिंदा अंदाज़। The Legacy of Truth Since 1995."
    : "Explore our collections — women's sarees, ethnic and bridal wear, men's ethnic, casual and formal styles, kids' wear, fabrics and vastralaya, and winter wear & accessories. The Legacy of Truth Since 1995.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/collections/`,
      languages: {
        en: "/en/collections/",
        hi: "/hi/collections/",
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: isHi ? "hi_IN" : "en_IN",
      url: `/${locale}/collections/`,
      siteName: "Purushottam Vastralaya & Dresses",
    },
  };
}

export default async function CollectionsPage({ params }: LocaleParams) {
  const locale = normaliseLocale((await params).locale);

  // Secondary navigation and showcase derived from the single catalogue source.
  const navItems = COLLECTION_GROUPS.map((group) => ({
    anchor: group.anchor,
    index: group.index,
    title: group.title[locale],
    path: `/${locale}/collections/${group.slug}/`,
  }));

  const showcaseItems = COLLECTION_GROUPS.map((group) => ({
    anchor: group.anchor,
    index: group.index,
    title: group.title[locale],
    description: group.description[locale],
    image: group.image,
    path: `/${locale}/collections/${group.slug}/`,
    highlights:
      group.subgroups.length > 0
        ? group.subgroups.map((subgroup) => subgroup.name[locale])
        : group.items.slice(0, 4).map((item) => item.name[locale]),
  }));

  return (
    <>
      <CollectionsHero locale={locale} />
      <CollectionShowcase locale={locale} items={showcaseItems} />
      <CollectionSubNav locale={locale} items={navItems} />
      <WomenCollectionSection locale={locale} />
      <MenCollectionSection locale={locale} />
      <KidsCollectionSection locale={locale} />
      <FabricsCollectionSection locale={locale} />
      <WinterCollectionSection locale={locale} />
      <ClosingSection locale={locale} />
    </>
  );
}
