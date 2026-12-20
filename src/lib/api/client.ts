/* Purushottam Vastralaya & Dresses — Centralized API Configuration
   Phase 2: Axios-based HTTP client for calling Next.js API routes (/api/v1/*).
   Single source of truth for base URL, headers, timeouts, and error handling.
*/

import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosError, AxiosResponse } from "axios";

export const API_CONFIG = {
  /* Base URL for API routes. Defaults to same-origin in development/production.
     Override via NEXT_PUBLIC_API_URL if the API is on a different origin. */
  BASE_URL: typeof window !== "undefined" ? (window as unknown as { __NEXT_PUBLIC_API_URL?: string }).__NEXT_PUBLIC_API_URL || "/" : process.env.NEXT_PUBLIC_API_URL || "/",
  /* API version prefix per Technical Architecture §6.1 */
  PREFIX: "/api/v1",
  /* Request timeout in ms */
  TIMEOUT: 30000,
  /* Default headers */
  HEADERS: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
} as const;

/* Create a typed Axios instance */
export function createApiClient(baseURL: string = API_CONFIG.BASE_URL): AxiosInstance {
  const client: AxiosInstance = axios.create({
    baseURL,
    timeout: API_CONFIG.TIMEOUT,
    headers: API_CONFIG.HEADERS,
    withCredentials: true, // Send cookies for auth/session
  });

  /* Request interceptor — attach auth/session headers if needed */
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
      // Attach CSRF token or session header here if auth library requires it
      const token = typeof document !== "undefined" ? document.cookie.match(/(\b|;)next-auth.callback-url=([^;]*)/)?.pop() : undefined;
      if (token) {
        config.headers.set("X-CSRF-TOKEN", decodeURIComponent(token));
      }
      return config;
    },
    (error: AxiosError): Promise<AxiosError> => {
      return Promise.reject(error);
    }
  );

  /* Response interceptor — centralized error handling */
  client.interceptors.response.use(
    (response: AxiosResponse): AxiosResponse => {
      return response;
    },
    (error: AxiosError): Promise<AxiosError> => {
      /* Centralized error normalization — never leak raw stack traces to UI */
      const status = error?.response?.status;
      const responseData = error.response?.data as { error?: { message?: string } } | undefined;
      const message =
        responseData?.error?.message ||
        error.message ||
        "An unexpected error occurred";

      /* Log correlation id server-side; client only sees user-safe message */
      if (process.env.NODE_ENV === "development") {
        console.error("[API Error]", { status, message, url: error.config?.url });
      }

      return Promise.reject(new ApiError(status ?? 500, message, error.response?.data));
    }
  );

  return client;
}

/* Standardized API error class */
export class ApiError extends Error {
  public readonly status: number;
  public readonly data?: unknown;

  constructor(status: number, message: string, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

/* Default exported client for use throughout the frontend */
export const api = createApiClient();

/* Helper: build a full API path */
export function apiPath(path: string): string {
  return `${API_CONFIG.PREFIX}${path}`;
}
