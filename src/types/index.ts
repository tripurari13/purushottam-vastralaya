/* Purushottam Vastralaya & Dresses — Shared TypeScript types
   Phase 2: foundation types extended in Phase 3+.
*/

/* Locale type */
export type Locale = "en" | "hi";

/* Entity publication status */
export type PublishStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

/* User roles */
export type UserRole = "OWNER" | "STAFF";

/* Permission key strings (Technical Architecture §7.2) */
export type PermissionKey =
  | "product:view"
  | "product:create"
  | "product:update"
  | "product:publish"
  | "product:archive"
  | "inventory:update"
  | "media:upload"
  | "enquiry:view"
  | "enquiry:manage"
  | "staff:manage"
  | "settings:manage"
  | "audit:view";

/* Generic API response envelope (Technical Architecture §6.2) */
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: {
    code: string;
    message: string;
    fieldErrors?: Record<string, string>;
    requestId: string;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    nextCursor?: string | null;
  };
}

/* Paginated list result */
export interface PaginatedResult<T> {
  items: T[];
  nextCursor: string | null;
  total: number;
}

/* Design token roles (Design System §2.2) */
export type ColorToken =
  | "background"
  | "background-alternate"
  | "surface"
  | "text-primary"
  | "text-brand"
  | "text-secondary"
  | "text-on-brand"
  | "text-on-accent"
  | "border-subtle"
  | "border-control"
  | "focus-ring-light-bg"
  | "focus-ring-brand-bg";
