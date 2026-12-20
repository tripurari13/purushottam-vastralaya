/* Purushottam Vastralaya & Dresses — Admin Layout
   Protected admin shell outside the public locale tree (WEBSITE_SITEMAP.md §6).
   Admin UI is English initially; Hindi admin localization is pending (D-12).
   Light brand system — never a black login/dashboard template.
*/

import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory text-text-primary">
      <header className="bg-surface border-b border-subtle px-6 py-4 sticky top-0 z-20 shadow-warm-1">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link href="/admin" className="font-display font-semibold text-brand text-lg">
            Admin — Purushottam Vastralaya &amp; Dresses
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/admin/products" className="text-label font-medium text-text-primary hover:text-brand transition-colors">
              Products
            </Link>
            <Link href="/admin/categories" className="text-label font-medium text-text-primary hover:text-brand transition-colors">
              Categories
            </Link>
            <Link href="/admin/enquiries" className="text-label font-medium text-text-primary hover:text-brand transition-colors">
              Enquiries
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
}
