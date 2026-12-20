/* Purushottam Vastralaya & Dresses — Store Location Configuration
   Centralized configuration for store contact details and Google Maps URL.
   Update this file when store location or contact details change.
*/

export const STORE_GOOGLE_MAPS_URL = "https://maps.app.goo.gl/vmCrVn9n1E175pcf8";

/* Optional embed URL — set this if you obtain a valid Google Maps embed URL
   that doesn't require an API key. Leave as null to use the branded fallback
   map-preview panel instead. */
export const STORE_GOOGLE_MAPS_EMBED_URL: string | null = null;

export const STORE_ADDRESS = "Benipur Bus Stand, 847103, Darbhanga";

/* Phone number — set this when a verified number is available. Leave as null
   to display a neutral placeholder message. */
export const STORE_PHONE: string | null = null;

/* WhatsApp number — set this when a verified number is available. Leave as null
   to display a neutral placeholder message. Do not invent a WhatsApp link. */
export const STORE_WHATSAPP: string | null = null;

/* Business hours — set this when verified hours are available. Leave as null
   to display a neutral placeholder message. Do not invent opening hours. */
export const STORE_HOURS: string | null = null;
