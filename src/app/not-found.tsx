/* Root 404 — for unknown routes without locale prefix, or the bare root.
   Renders static content (no redirect) so it can be prerendered at build
   time alongside `trailingSlash: true`. */
import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function RootNotFound() {
  return (
    <section className="section min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center py-20">
        <h1 className="text-heading-1 font-display font-semibold text-brand mb-4">
          404 — Page Not Found
        </h1>
        <p className="text-body text-secondary mb-8">
          The page you are looking for does not exist.
        </p>
        <Link href="/en/" className="btn-primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}
