/* Purushottam Vastralaya & Dresses — Utility functions
   Phase 2: cn helper, formatting, and shared utilities.
*/

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/* Format a price in minor units (e.g. paise) to a display string.
   Phase 2: neutral formatter; currency policy decided by owner (D-06).
*/
export function formatPrice(minorUnits: number | null, locale: string = "en-IN"): string {
  if (minorUnits === null || minorUnits === undefined) {
    return "—";
  }
  // Assume integer minor units (e.g. paise for INR). Divide by 100 for major units.
  const major = minorUnits / 100;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(major);
}

/* Format a date for display */
export function formatDate(date: Date | string, locale: string = "en-IN"): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

/* Truncate text with ellipsis */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

/* Generate a URL-safe slug */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* Build a WhatsApp deep link */
export function buildWhatsAppLink(phone: string, message?: string): string {
  const encodedMessage = message ? encodeURIComponent(message) : "";
  return `https://wa.me/${phone}${encodedMessage ? `?text=${encodedMessage}` : ""}`;
}

/* Deep merge objects */
export function deepMerge<T extends Record<string, unknown>>(
  target: T,
  source: Record<string, unknown>
): T {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    const typedKey = key as keyof T;
    const sourceValue = source[key];
    const targetValue = output[typedKey];
    if (
      sourceValue &&
      typeof sourceValue === "object" &&
      !Array.isArray(sourceValue) &&
      targetValue &&
      typeof targetValue === "object" &&
      !Array.isArray(targetValue)
    ) {
      output[typedKey] = deepMerge(
        targetValue as Record<string, unknown>,
        sourceValue as Record<string, unknown>
      ) as T[keyof T];
    } else {
      output[typedKey] = sourceValue as T[keyof T];
    }
  }
  return output as T;
}
