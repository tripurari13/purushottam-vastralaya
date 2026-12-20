import { MetadataRoute } from "next";

/* Purushottam Vastralaya & Dresses — sitemap.xml
   Phase 2: static core pages only. Phase 3+ adds dynamic product/category/collection URLs.
   Only indexable, published, fully localized URLs.
*/

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticPages = [
    "",
    "shop/",
    "about/",
    "contact/",
    "store-location/",
    "privacy/",
    "terms/",
    "lookbook/",
    "new-arrivals/",
    "trending/",
    "collections/",
  ].map((path) => ({
    url: `${baseUrl}/en/${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const hindiPages = [
    "",
    "shop/",
    "about/",
    "contact/",
    "store-location/",
    "privacy/",
    "terms/",
    "lookbook/",
    "new-arrivals/",
    "trending/",
    "collections/",
  ].map((path) => ({
    url: `${baseUrl}/hi/${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  return [...staticPages, ...hindiPages];
}
