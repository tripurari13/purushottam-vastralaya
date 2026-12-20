/* Purushottam Vastralaya & Dresses — Admin Sign-In (placeholder)
   Phase 2 auth shell. Better Auth handles the actual authentication flow
   (see src/lib/auth/auth.ts). This page is the entry point for owner/staff.
   Light brand system — ivory background, burgundy primary button.
*/

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Admin Sign-In",
  noindex: true, // Admin pages are never indexed (WEBSITE_SITEMAP.md §6)
};

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-heading-1 font-display font-semibold text-brand mb-2">
            Admin Sign-In
          </h1>
          <p className="text-body text-secondary">
            Purushottam Vastralaya &amp; Dresses — Owner &amp; Staff Portal
          </p>
        </div>

        <form className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            placeholder="owner@purushottamvastralaya.com"
          />
          <Input label="Password" type="password" placeholder="••••••••" />
          <Button
            variant="primary"
            type="submit"
            className="w-full"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-body-sm text-secondary">
            No account? Contact the store owner to request an invitation.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/en/"
            className="text-label font-medium text-brand hover:text-[#5C2435] transition-colors"
          >
            Return to Storefront
          </Link>
        </div>
      </Card>
    </div>
  );
}
