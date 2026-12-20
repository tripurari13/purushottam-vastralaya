/* Purushottam Vastralaya & Dresses — API route constants
   Centralized path definitions so callers never hardcode URL strings.
   Mirrors Technical Architecture §6.1 initial candidate endpoints.
*/

export const API_ROUTES = {
  /* Public / client APIs */
  health: "/health",
  enquiries: "/enquiries",
  mediaSign: "/media/sign",

  /* Auth (Better Auth / fallback — catch-all) */
  auth: "/auth",

  /* Admin internal (Server Actions preferred; these are fallback REST) */
  admin: {
    base: "/admin",
    signIn: "/admin/sign-in",
  },
} as const;

/* Build a full URL from an API_ROUTES entry */
export function buildApiUrl(route: string, params?: Record<string, string | number>): string {
  let url = route;
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url = url.replace(`:${key}`, String(value));
    }
  }
  return url;
}
