/* Locale-specific error boundary — branded fallback, never browser default. */
"use client";

export default function LocaleError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section className="section">
      <div className="text-center py-20">
        <h1 className="text-heading-1 font-display font-semibold text-brand mb-4">
          Something went wrong
        </h1>
        <p className="text-body text-secondary mb-8">
          We encountered an unexpected error. Please try again.
        </p>
        <button
          onClick={() => reset()}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
