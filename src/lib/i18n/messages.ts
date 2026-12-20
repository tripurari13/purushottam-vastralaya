/* Purushottam Vastralaya & Dresses — Message loading helper
   Loads translation JSON files for the active locale.
   Phase 2: static JSON files; Phase 3 may move to DB-backed translations.
*/

import type { Locale, MessageNamespace } from "./config";

/* In-browser loader used by client components.
   Server components import JSON directly at build time.
*/
export async function loadMessages(locale: Locale, namespace: MessageNamespace): Promise<Record<string, string>> {
  try {
    const response = await fetch(`/messages/${locale}/${namespace}.json`, {
      cache: "force-cache",
    });
    if (!response.ok) {
      throw new Error(`Failed to load messages: ${locale}/${namespace}`);
    }
    return (await response.json()) as Record<string, string>;
  } catch (error) {
    console.error(`[i18n] Failed to load ${locale}/${namespace}:`, error);
    /* Fallback to English if Hindi fails */
    if (locale !== "en") {
      return loadMessages("en", namespace);
    }
    return {};
  }
}

/* Simple translation lookup with fallback */
export function t(messages: Record<string, string>, key: string, fallback?: string): string {
  return messages[key] ?? fallback ?? key;
}
