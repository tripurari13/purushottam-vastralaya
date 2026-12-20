/* Purushottam Vastralaya & Dresses — Lang Setter
   Sets document.documentElement.lang based on the active locale so that
   Hindi pages correctly use lang="hi" and English pages use lang="en".
   Client component because it needs usePathname and DOM access.
*/

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function LangSetter() {
  const pathname = usePathname();

  useEffect(() => {
    const match = pathname.match(/^\/(en|hi)\//);
    const locale = match ? match[1] : "en";
    document.documentElement.lang = locale;
  }, [pathname]);

  return null;
}
