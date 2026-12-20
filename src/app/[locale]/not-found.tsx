/* Locale-specific 404 — helpful links to shop/home, no technical details. */
import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function LocaleNotFound() {
  return (
    <section className="section">
      <div className="text-center py-20">
        <h1 className="text-heading-1 font-display font-semibold text-brand mb-4">
          404 — Page Not Found
        </h1>
        <p className="text-body text-secondary mb-8">
          The page you are looking for does not exist. Browse our collection or
          return home.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop" className="btn-primary">
            Browse Collection
          </Link>
          <Link href="/" className="btn-quiet">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
