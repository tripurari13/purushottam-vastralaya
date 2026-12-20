/* Purushottam Vastralaya & Dresses — global-error.tsx
   React error boundary for the root layout. Uncaught errors render here.
*/
"use client";

export default function GlobalErrorComponent({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <html>
      <body className="bg-background text-text-primary min-h-screen flex flex-col items-center justify-center p-4">
        <main className="text-center py-20">
          <h1 className="text-heading-1 font-display font-semibold text-brand mb-4">
            Something went wrong
          </h1>
          <p className="text-body text-secondary mb-6">
            An unexpected error occurred. Please try again.
          </p>
          <button
            onClick={() => reset()}
            className="btn-primary"
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
