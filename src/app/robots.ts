/* Purushottam Vastralaya & Dresses — robots.txt
   SEO: disallow admin, API, search, wishlist, recently-viewed.
   Points to sitemap index.
*/

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: ["/"],
      disallow: [
        "/admin/",
        "/api/",
        "/search/",
        "/wishlist/",
        "/recently-viewed/",
      ],
    },
    sitemap: "https://purushottamvastralaya.com/sitemap.xml",
  };
}
