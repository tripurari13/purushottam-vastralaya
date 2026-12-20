/* Root page — the bare / has no locale prefix, so redirect to the canonical
   /en/ homepage. Kept as a client redirect so it does not interfere with
   static generation of the localized routes. */
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/en/");
  }, [router]);
  return null;
}
