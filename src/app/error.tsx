/* Root error boundary — branded fallback. */
"use client";

export default function GlobalError() {
  return (
    <html>
      <body className="bg-background text-text-primary min-h-screen flex flex-col items-center justify-center p-4">
        <main className="text-center py-20">
          <h1 className="text-heading-1 font-display font-semibold text-brand mb-4">
            Something went wrong
          </h1>
          <p className="text-body text-secondary mb-6">
            We encountered an unexpected error. Please refresh or return home.
          </p>
          <a href="/en/" className="btn-primary">
            Return Home
          </a>
        </main>
      </body>
    </html>
  );
}
