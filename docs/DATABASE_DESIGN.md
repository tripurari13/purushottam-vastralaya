# PURUSHOTTAM VASTRALAYA & DRESSES — Database Design

**Status:** Phase 1 logical data model  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Scope:** Bilingual catalogue, configurable merchandising, staff/RBAC, enquiries, media, audit. No cart, order, or payment tables in initial release.

This is a design specification, not a Prisma migration. Field names are logical; Phase 2 will finalize Prisma types, auth-library-owned tables, and migration SQL.

Related: [Technical Architecture](./TECHNICAL_ARCHITECTURE.md), [I18N Strategy](./I18N_STRATEGY.md), [Website Sitemap](./WEBSITE_SITEMAP.md).

---

## 1. Data principles

1. **PostgreSQL is the source of truth** for catalogue, translations, storefront configuration, users, and enquiries. Cloudinary stores binary media, not product/business data.
2. **IDs:** opaque UUID primary keys (database-generated `gen_random_uuid()` or application UUIDs; choose one consistently in Phase 2). Slugs are unique public identifiers, not primary keys.
3. **Timestamps:** `timestamptz` in UTC (`createdAt`, `updatedAt`, optional `publishedAt`, `archivedAt`). Store timezone affects display and scheduling only.
4. **Money:** integer minor units (`Int`/`BigInt` as appropriate) plus explicit currency. Never `Float`/`Double`. Currency/rounding policy pending D-06; product amounts use the site's configured base currency.
5. **Localization:** shared entity/slug + translation rows keyed by locale. No duplicate English/Hindi product tables and no JSON blob containing all languages.
6. **No destructive deletion by default** for referenced catalogue records. Archive/unpublish; hard delete only where safe and audited. Translation rows cascade only with deliberate entity purge.
7. **No fabricated production data.** System seed contains permissions, roles, locale codes, and safe default option records (e.g., a `One Size` option) only if approved. No fake prices, stock, reviews, testimonials, banners, or addresses.
8. **Server-side invariants:** Foreign keys and uniqueness in database, business rules in services/transactions; test both.

---

## 2. High-level entity map

```mermaid
erDiagram
    USER ||--o{ USER_ROLE : assigned
    ROLE ||--o{ USER_ROLE : includes
    ROLE ||--o{ ROLE_PERMISSION : grants
    PERMISSION ||--o{ ROLE_PERMISSION : in

    CATEGORY ||--o{ CATEGORY_TRANSLATION : translated
    CATEGORY ||--o{ CATEGORY : parent_of
    PRODUCT ||--o{ PRODUCT_TRANSLATION : translated
    PRODUCT ||--o{ PRODUCT_VARIANT : offers
    PRODUCT ||--o{ PRODUCT_MEDIA : has
    MEDIA_ASSET ||--o{ PRODUCT_MEDIA : used_by
    MEDIA_ASSET ||--o{ MEDIA_TRANSLATION : described
    PRODUCT ||--o{ PRODUCT_CATEGORY : classified
    CATEGORY ||--o{ PRODUCT_CATEGORY : contains
    PRODUCT ||--o{ PRODUCT_COLLECTION : curated
    COLLECTION ||--o{ PRODUCT_COLLECTION : includes
    COLLECTION ||--o{ COLLECTION_TRANSLATION : translated

    SIZE_SCALE ||--o{ SIZE : defines
    SIZE ||--o{ PRODUCT_VARIANT : selected_as
    COLOUR ||--o{ COLOUR_TRANSLATION : translated
    COLOUR ||--o{ PRODUCT_VARIANT : selected_as

    PRODUCT ||--o{ ENQUIRY : referenced_by
    USER ||--o{ ENQUIRY : assigned_to
    ENQUIRY ||--o{ ENQUIRY_ACTIVITY : history
    USER ||--o{ AUDIT_LOG : acts
```

The exact auth-library session/account tables are managed by the chosen library and omitted from business ERD; they reference `User`.

---

## 3. Identity and access entities

### `User`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID PK | |
| `email` | citext/text unique | Normalized lowercase via citext or app canonicalization; required for admin invitations |
| `username` | text unique nullable | Optional if staff sign in by username; username plugin pending auth spike |
| `name` | text | Display name of owner/staff |
| `passwordHash` | text nullable | Managed by auth library; null until invitation accepted; never selected into client/API responses |
| `kind` | enum `ADMIN`, `CUSTOMER` | Phase 1 only ADMIN exists; reserves clean distinction for future accounts |
| `status` | enum `INVITED`, `ACTIVE`, `SUSPENDED`, `DISABLED` | Suspended/disabled users cannot authenticate/manage records |
| `emailVerifiedAt` | timestamptz nullable | If email verification workflow is enabled |
| `twoFactorEnabled` | boolean | MFA state via auth library's own fields/tables if plugin-managed |
| `lastLoginAt` | timestamptz nullable | Updated on success; avoid excessive writes/session per request |
| `createdAt`, `updatedAt` | timestamptz | |

Auth-library-specific fields/tables (`sessions`, `accounts`, `verifications`, `twoFactor`, etc.) are governed by the selected library migrations. Business schema references `User.id`.

### `Role`

`id`, `key` (unique, e.g., `OWNER`, `CATALOGUE_EDITOR`, `ENQUIRY_COORDINATOR`), `name`, `description`, `isSystem` boolean, timestamps.

- `OWNER` is a protected system role with all permissions.
- Custom staff roles are created by the owner from allowed permissions.
- A staff user can hold one or more roles; effective permissions are the union.
- A user may have custom name/notes but no seed owner credentials.

### `Permission`

`id`, `key` unique (`product:create`, `product:publish`, `inventory:update`, `media:upload`, `enquiry:manage`, `staff:manage`, etc.), `module`, `description`.

### `UserRole`

Composite PK `(userId, roleId)`; `assignedById` nullable, `assignedAt`. Index by `roleId`, `userId`.

### `RolePermission`

Composite PK `(roleId, permissionId)`; `grantedAt`.

### Constraints/rules

- Cannot leave system with zero active owners; cannot remove the last active OWNER role or suspend/delete the last owner through normal UI.
- Only owner can grant/revoke OWNER or staff-management permissions.
- Customer kind can never gain admin permissions; staff never created via public sign-up.
- Invitation/reset token tables from auth library store only hashed tokens with expiry and consumed state.

---

## 4. Catalogue entities

### 4.1 `Product`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID PK | |
| `slug` | text unique | Shared EN/HI stable slug, lowercase Latin + digits + hyphens |
| `status` | enum `DRAFT`, `PUBLISHED`, `ARCHIVED` | Public queries only PUBLISHED |
| `sku` | text nullable | Product-level optional code; variant SKUs separate |
| `priceMinor` | integer nullable | Base display price in site base currency minor units |
| `compareAtPriceMinor` | integer nullable | Only if > priceMinor and business confirms it is a genuine reference price |
| `currency` | char(3) nullable | Nullable if no price; must match site base currency until multi-currency is designed |
| `featured` | boolean default false | Optional editorial selection distinct from trending collection |
| `publishedAt` | timestamptz nullable | Set/controlled on publish; drives new arrivals |
| `createdById`, `updatedById` | UUID FK User nullable | Provenance; nullable for system imports later |
| `createdAt`, `updatedAt` | timestamptz | |
| `archivedAt` | timestamptz nullable | |
| `version` | integer default 1 | Optimistic concurrency check for admin edits |

Constraints: `priceMinor >= 0`; `compareAtPriceMinor` null or `> priceMinor`; if price exists, currency exists. Product-level price may be null for "price on enquiry" only if D-06 approves; otherwise pricing policy validation blocks publication.

Visibility: `status = PUBLISHED` plus at least required translation/content per locale policy. Published product without a primary image may be blocked or displayed with explicitly approved placeholder; decide during implementation and validate in service.

### 4.2 `ProductTranslation`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID PK | |
| `productId` | UUID FK Product cascade | |
| `locale` | enum/text `en`, `hi` | |
| `name` | text | Required to complete |
| `shortDescription` | text nullable | Card/summary teaser if used |
| `description` | text | Plain text with safe line breaks; required to complete |
| `fabric` | text nullable | Only owner-supplied factual information |
| `careInstructions` | text nullable | Only owner-supplied |
| `seoTitle` | text nullable | Localized |
| `seoDescription` | text nullable | Localized |
| `status` | enum `DRAFT`, `REVIEW`, `COMPLETE` | Public serves only COMPLETE (with English fallback policy) |
| `sourceUpdatedAt` | timestamptz nullable | English source version timestamp used to detect stale Hindi |
| `translatedFromUpdatedAt` | timestamptz nullable | Compare with sourceUpdatedAt to flag stale translation |
| `updatedById` | UUID FK User nullable | |
| `createdAt`, `updatedAt` | timestamptz | |

Unique `(productId, locale)`. Do not store translated slugs in Phase 1. Required field set per content type is enforced in service + tests; English may allow missing optional fields but must meet the same required fields for `COMPLETE`.

Stale rule: when English required fields are edited, English `updatedAt` advances. Hindi is treated as needing review when its `translatedFromUpdatedAt` is older than English's content revision (use a content revision timestamp or revision number). Do not overwrite Hindi text automatically.

Provides English fallback when no COMPLETE Hindi record is available.

### 4.3 Category

`Category`: `id`, `slug` unique, `parentId` nullable FK Category (restrict circular/self-parent), `status` (`DRAFT`,`PUBLISHED`,`ARCHIVED`), `sortOrder` integer, `showInNavigation` boolean, `showInHomepage` boolean, `publishedAt`, timestamps, audit user fields.

`CategoryTranslation`: `id`, `categoryId`, `locale`, `name`, `shortDescription` nullable, `seoTitle`, `seoDescription`, `status`, `sourceUpdatedAt`, `translatedFromUpdatedAt`, timestamps. Unique `(categoryId, locale)`.

Constraints: no self-parent; reject cycles in service/recursive query; one slug unique across categories. Redirects handle slug changes.

### 4.4 Collection

`Collection`: `id`, `slug` unique, `kind` enum `MANUAL`, `NEW_ARRIVALS` (extensible `RULE_BASED` later), `status`, `showInNavigation`, `showInHomepage`, `sortOrder`, `publishedAt`, config JSON nullable (validated rule settings, e.g., newness window), timestamps.

`CollectionTranslation`: same translation contract: `name`, `description`, `seoTitle`, `seoDescription`, `status`, stale fields, unique `(collectionId, locale)`.

`ProductCollection`: composite PK `(collectionId, productId)`, `sortOrder` integer, `addedAt`. For NEW_ARRIVALS, membership computed from publishedAt; join rows may be unused or reserved. Do not mix manual and automatic add/remove for a system collection without explicit semantics.

### 4.5 `ProductCategory`

Composite PK `(productId, categoryId)`, `createdAt`. Supports a product appearing in multiple categories. Category hierarchy browsing can include descendants depending on documented query rule; do not double-count a product in one listing due to multiple matching descendants (use `DISTINCT`/EXISTS).

Recommended indexes: Product `(status, publishedAt desc)`, `(slug)`, `(featured, status)`; joins by both columns; CategoryTranslation `(locale, status)`; Collection `(status, slug)`; ProductTranslation `(locale, status)`.

---

## 5. Options, variants, price, and stock

### 5.1 Size and colour

`SizeScale`: `id`, `code` unique (e.g., `ADULT_ALPHA`, `ADULT_NUMERIC`, `KIDS_AGE` configurable), `name`, `sortOrder`.

`Size`: `id`, `scaleId`, `code`, `sortOrder`. Display label can be stored in `SizeTranslation(sizeId, locale, label)` if labels differ by language or need descriptive names (`Free Size`, `फ्री साइज़`). Codes (e.g., `M`) remain stable identifiers. Unique `(scaleId, code)`.

`Colour`: `id`, `code` unique, `sortOrder`, `swatchHex` char(7) nullable, `swatchMediaId` UUID nullable FK MediaAsset, `isActive`. `ColourTranslation`: `colourId`, `locale`, `name`, unique pair. Example names in either language only if entered by admin; codes stay locale-neutral.

- A product's available options derive from its active variants, not a separate unlinked list.
- Provide admin-manageable system option "One Size" for products without size variation and "Default/No colour" for products without multiple colour choices; these are internal options and should not display awkwardly to customers. Alternatively the service can create a single non-presented default variant. Keep the chosen contract consistent.
- Colour swatches never replace the visible colour name; screen readers hear the translated name.

### 5.2 `ProductVariant`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID PK | |
| `productId` | UUID FK Product restrict/cascade only on draft purge | |
| `sizeId` | UUID FK Size restrict | Required; use default internal size when not applicable |
| `colourId` | UUID FK Colour restrict | Required; use default internal colour when not applicable |
| `sku` | text nullable | Unique where non-null; unique constraint with partial index or normalize required SKU if business wants |
| `priceMinorOverride` | integer nullable | Null uses product base price; if product base null, a variant override alone may not be sufficient publicly |
| `compareAtPriceMinorOverride` | integer nullable | Same invariant > effective price |
| `trackInventory` | boolean default true | If false, stock is not counted; stockStatus still required/controlled |
| `stockQuantity` | integer nullable | Null when unknown/not tracked; >= 0 when tracked |
| `stockStatus` | enum `IN_STOCK`, `LOW_STOCK`, `OUT_OF_STOCK`, `UNKNOWN` | Explicit admin-controlled verified state; derived rules may update automatically |
| `lowStockThreshold` | integer nullable | Optional; avoid exposing to customers unless policy approved |
| `isActive` | boolean default true | Inactive variant not offered/enquired |
| `createdAt`, `updatedAt` | timestamptz | |

Unique `(productId, sizeId, colourId)` prevents duplicate option combinations. This is safer than nullable composite uniqueness. Stock changes should be audited with actor, before/after (see AuditLog or a dedicated InventoryAdjustment if reporting becomes necessary; Phase 1 can use audited service commands).

Availability rules:

- Customer-facing stock comes from selected variant's status and `isActive`.
- `UNKNOWN` displays "Check availability" rather than "In stock".
- `trackInventory = true` requires non-negative `stockQuantity`; automatic transitions (quantity 0 → OUT_OF_STOCK, below threshold → LOW_STOCK) must be deterministic and not overwrite explicit `UNKNOWN` unexpectedly.
- Never decrement stock for WhatsApp handoffs; there is no reservation.

Future cart/orders can foreign-key `ProductVariant.id`.

---

## 6. Media entities

### `MediaAsset`

`id` UUID PK, `provider` enum/text (`CLOUDINARY`), `publicId` text unique, `resourceType` (`IMAGE`,`VIDEO`), `format`, `bytes` integer, `width` integer nullable (videos/images), `height` integer nullable, `durationSeconds` numeric nullable, `secureUrl` text (base/original secure reference), `folder` text, `checksum` text nullable, `status` enum `ACTIVE`, `QUARANTINED`, `DELETED` (soft-delete state), `uploadedById` UUID FK User nullable, `createdAt`, `updatedAt`, `deletedAt` nullable.

Verify asset ownership before linking. Keep public IDs, not only transformed URLs.

### `ProductMedia`

`id` UUID PK, `productId` FK, `mediaAssetId` FK, `kind` enum `IMAGE`,`VIDEO`, `sortOrder` integer, `isPrimary` boolean, `createdAt`.

Constraints: unique `(productId, mediaAssetId)`; at most one primary image per product (partial unique index `WHERE is_primary = true` plus service check); sort order deterministic. Do not hard-delete MediaAsset if still referenced; deletion workflow removes join/reorders primary and soft-deletes/remotely destroys after safety checks.

### `MediaTranslation`

`id`, `mediaAssetId`, `locale`, `altText` nullable text, `caption` nullable text, timestamps. Unique `(mediaAssetId, locale)`. Required alt text for informative product images before translation can be marked complete; purely decorative editorial images store `altText = ''` by explicit flag/decision rather than forgotten field. Consider `isDecorative` boolean on `MediaAsset`/use relation when needed.

Banners/homepage/story media reference `MediaAsset` through their own join or mediaId field, not duplicate Cloudinary metadata. Translations for banner-specific alt/copy live in the banner/section translation table.

---

## 7. Content and merchandising

### 7.1 Store profile and settings

`StoreProfile` (singleton row): `id`, `displayName` (PURUSHOTTAM VASTRALAYA & DRESSES), `whatsappNumber` text nullable (verified E.164 format, never placeholder), `phone` nullable, `email` nullable, `addressLines` JSON or structured text, `city`, `region`, `postalCode`, `country`, `latitude`/`longitude` nullable decimals, `mapUrl` nullable, `timezone` IANA string nullable, `instagramUrl`, other social URLs nullable, timestamps. Only verified values are published.

`StoreHour`: `id`, `storeProfileId`, `dayOfWeek` 0–6 (document timezone convention), `opensAt` time nullable, `closesAt` time nullable, `isClosed` boolean, `note` nullable. Or a validated `store_hours` JSON on profile; relational rows make display easier. Time zone must be confirmed.

`SiteSetting`: key/value validated JSON for non-secret configurable options only (e.g., announcement publish config if not modeled separately, default SEO fallback). No API keys/secrets in DB settings. Strongly typed access via schema.

`StoreProfileTranslation` or `SiteContentTranslation`: optional localized public notes (e.g., store visit note). Keep public wording editable bilingually. `LegalPage`/`ContentPage` for About/Privacy/Terms/static content described below.

### 7.2 Homepage and banners

`Banner`: `id`, `key` (optional internal identifier), `mediaId` FK MediaAsset nullable, `status` `DRAFT`/`PUBLISHED`/`ARCHIVED`, `startAt`/`endAt` nullable, `linkType` enum `NONE`,`PRODUCT`,`CATEGORY`,`COLLECTION`,`PAGE`,`EXTERNAL` nullable, `linkProductId/linkCategoryId/linkCollectionId` nullable FKs, `linkPath` nullable validated relative path for internal Page, `linkUrl` nullable https URL for external, `sortOrder`, audit user fields, timestamps. Validate exactly one valid target consistent with linkType.

`BannerTranslation`: `bannerId`, `locale`, `title` nullable, `subtitle` nullable, `ctaLabel` nullable, `altText` nullable (or derives from media translation), `status`, stale fields, unique `(bannerId, locale)`.

`HomeSection`: `id`, `key`/type enum (`HERO`, `CATEGORY_MOSAIC`, `FEATURED_COLLECTIONS`, `NEW_ARRIVALS`, `WEDDING_EDITORIAL`, `TRENDING`, `EDITORIAL_STORY`, `BRAND_INTRO`, `WHY_IDEAL`, `TESTIMONIALS`, `INSTAGRAM`, `STORE`, `WHATSAPP_CTA`, etc.), `titleInternal`, `position` integer, `isVisible` boolean, `status` `DRAFT`/`PUBLISHED`/`ARCHIVED`, `startAt`/`endAt`, `config` JSON validated by section-type schema (e.g., product/collection IDs, limit, layout variant, banner references), audit fields, timestamps.

`HomeSectionTranslation`: `homeSectionId`, `locale`, `heading`, `subheading`, `body`, `ctaLabel`, `status`, stale fields; fields optional according to section type. Avoid duplicating product names inside section copy; reference entities live so localized product records are used automatically.

Homepage rendering filters `PUBLISHED` type config and valid schedule in store timezone, then falls back/omits sections missing required English content. Optional sections with no real data are omitted, not rendered empty.

### 7.3 Editorial stories / Lookbook

`EditorialStory`: `id`, `slug` unique, `status`, `coverMediaId` nullable, `publishedAt`, `sortOrder`, audit fields, timestamps. `EditorialStoryTranslation`: `storyId`, `locale`, `title`, `excerpt`, `body` (controlled safe content format), `seoTitle`, `seoDescription`, `status`, stale fields.

`EditorialStoryMedia`: storyId, mediaAssetId, position, optional caption override. `EditorialStoryProduct`: storyId, productId, sortOrder. This supports Lookbook without a general-purpose page builder.

Optional but planned if Lookbook launch requires it; can defer table activation if no content. Static managed pages still need tables:

`ContentPage`: `id`, `key` unique (`ABOUT`, `PRIVACY`, `TERMS` plus future), `status`, `publishedAt`, audit fields, timestamps. `ContentPageTranslation`: `pageId`, `locale`, `title`, `body` (safe structured text/Markdown validated and sanitized), `seoTitle`, `seoDescription`, `status`, stale fields. Contact and store-location pages mainly render verified `StoreProfile` + localized UI messages; page-specific intro can use ContentPage translation.

### 7.4 Testimonials and Instagram

`Testimonial`: `id`, `customerDisplayName` (approved attribution), `customerContext` nullable, `rating` nullable smallint (1–5 only if genuine review collection exists), `avatarMediaId` nullable, `consentConfirmedAt`/`consentReference` nullable (owner attests permission), `status` `DRAFT`/`PUBLISHED`/`ARCHIVED`, `sortOrder`, audit fields, timestamps. `TestimonialTranslation`: `testimonialId`, `locale`, `quote`, `status`, stale fields. No seed data; do not display unapproved or invented testimonials.

`InstagramPost` (manual curation, avoids API token complexity in Phase 1): `id`, `mediaAssetId` nullable, `externalPostUrl` nullable (https instagram.com/p/... pattern), `caption` nullable? Keep visible copy UI-driven; translating third-party caption isn't always appropriate. `status`, `sortOrder`, `approvedAt`, audit fields. Only publish when account URL/ownership and approved assets/links exist. If official API integration is requested later, add provider IDs/tokens in secret storage/env rather than overloading this table.

---

## 8. Enquiries and follow-up

### `Enquiry`

| Field | Type | Notes |
|---|---|---|
| `id` | UUID PK | |
| `reference` | text unique human-friendly | Generated random/non-sequential reference for support, no PII |
| `kind` | enum `INTENT`, `LEAD` | INTENT = WhatsApp link click/handoff attempt; LEAD = optional form actually submitted |
| `source` | enum `PRODUCT_WHATSAPP`, `FLOATING_WHATSAPP`, `STORE_WHATSAPP`, `CONTACT_FORM`, `GENERAL_WHATSAPP`, other controlled values | Matches UX |
| `locale` | enum `en`,`hi` | Language in which customer initiated |
| `productId` | UUID FK Product nullable (SET NULL on purge; snapshot preserves history) | |
| `productSlugSnapshot` | text nullable | |
| `productNameSnapshot` | text nullable | Name as shown at intent time |
| `skuSnapshot` | text nullable | |
| `sizeLabelSnapshot`, `colourLabelSnapshot` | text nullable | Display labels at time selected |
| `priceSnapshotMinor` | integer nullable | Optional only if relevant to lead context, not needed for intent metrics; do not imply held quote |
| `productUrlSnapshot` | text nullable | Relative/canonical localized URL |
| `status` | enum `NEW`, `ASSIGNED`, `CONTACTED`, `CLOSED`, `SPAM` | Internal follow-up status only |
| `assignedToId` | UUID FK User nullable | Staff/owner |
| `customerName` | text nullable | Only for LEAD/optional approved form |
| `customerPhone` | text nullable | E.164 normalized if possible; only LEAD |
| `customerEmail` | text nullable | Optional if form collects it |
| `message` | text nullable | Customer-entered note only from actual form |
| `consentAcceptedAt` | timestamptz nullable | Required for LEAD PII fields |
| `consentVersion` | text nullable | Privacy notice version shown |
| `handoffInitiatedAt` | timestamptz nullable | When application attempted/linked WhatsApp |
| `createdAt`, `updatedAt` | timestamptz | |

Constraints: PII fields must be null for `INTENT` unless truly collected via an explicit form; `LEAD` requires consent timestamp/version and minimal required contact field policy. Snapshots are immutable display history and never guarantee current stock/price. No `messageDelivered`, `sentAt`, or conversation content unless a future approved integration genuinely supplies it.

### `EnquiryActivity`

`id`, `enquiryId` FK, `actorUserId` nullable (system vs user), `type` enum `INTENT_RECORDED`, `LEAD_CREATED`, `ASSIGNED`, `STATUS_CHANGED`, `NOTE_ADDED`, `PII_CORRECTED`, `CLOSED`, `SPAM_MARKED`, `DELETED_RETENTION`, `note` text nullable, `metadata` validated JSON nullable (old/new status), `createdAt`. Index `(enquiryId, createdAt)`.

Staff notes must not be exposed publicly. Access to lead PII is permission-scoped and audited. Retention/deletion policy pending D-08; implement purge/anonymization job before collecting PII in production.

---

## 9. Redirects and audit

### `SlugRedirect`

`id`, `entityType` enum `PRODUCT`,`CATEGORY`,`COLLECTION`,`EDITORIAL_STORY`, `entityId` UUID, `oldSlug` text, `createdAt`, `createdById` nullable. Unique `(entityType, oldSlug)`. Translation not needed because shared slugs apply to both locales. Middleware/route resolver checks old slug on 404 and looks up current entity slug; only redirects `PUBLISHED` targets. Structural/static redirects can live in code config. Prevent loops; optional `hitCount` not essential.

### `AuditLog`

`id` UUID, `actorUserId` nullable FK User (SET NULL if user ever purged), `actorRoleSnapshot` nullable, `action` text stable key (`product.published`, `variant.stock_updated`, `staff.role_changed`, `setting.updated`), `entityType`, `entityId` nullable, `before` JSONB nullable, `after` JSONB nullable, `metadata` JSONB nullable (requestId, IP hash if legally approved), `createdAt`.

Rules:

- Redact password hashes, tokens, secrets, and unnecessary PII from before/after snapshots.
- Append-only from application perspective; no admin edit/delete UI. Retention/archival policy documented.
- Index `(entityType, entityId, createdAt)`, `(actorUserId, createdAt)`, `(createdAt)`.
- Log sign-in security events where safe; avoid logging failed password content.

---

## 10. Locale and translation contract

Supported locales: `en` (default/fallback), `hi`. Store locale as a constrained enum or lookup table validated by application; enum is simple for two fixed locales and migration to a table is straightforward if more languages arrive.

Required-field policy (proposed; finalize in service schemas/tests):

| Entity translation | Required to be `COMPLETE` |
|---|---|
| Product | name, description, alt text on product images; optional shortDescription/fabric/care/SEO remain optional but recommended |
| Category | name |
| Collection | name, description if shown on landing page; SEO recommended |
| HomeSection | copy fields declared required for that type; if absent English required schema controls publish |
| Banner | altText where media is informative, heading/title if layout requires it |
| ContentPage | title, body |
| EditorialStory | title, excerpt/body per template |
| Testimonial | quote |

English must be `COMPLETE` before a content record can publish. Hindi is optional for public fallback but required to mark a Hindi page fully localized/indexable. Editing English should flag Hindi as stale; admin dashboard surfaces stale/missing/draft records. Public read queries select only the active locale `COMPLETE` translation; otherwise use English `COMPLETE` and expose `contentLocale`/fallback flag for rendering and SEO policy.

PostgreSQL text search for Phase 1 can use parameterized `ILIKE`/unaccented patterns against localized names/descriptions with pg_trgm indexes if performance requires. Devanagari tokenization should be tested with actual queries; avoid assuming English stemming works. External search service is unnecessary for initial catalogue.

---

## 11. Index and query guidance

Minimum indexes to plan:

- `Product(slug)` unique; `Product(status, publishedAt desc)`; `Product(status, featured)`
- `ProductTranslation(productId, locale)` unique; `(locale, status)`
- join tables: unique composite keys and reverse indexes, e.g., `ProductCategory(categoryId, productId)`, `ProductCollection(collectionId, productId, sortOrder)`
- `Category(slug)` unique; `Collection(slug)` unique; `SlugRedirect(entityType, oldSlug)` unique
- `ProductVariant(productId, sizeId, colourId)` unique; `(productId, isActive)`; partial unique `sku WHERE sku IS NOT NULL`
- `Enquiry(status, createdAt desc)`; `(assignedToId, status)`; `(productId)`; `(reference)` unique
- `EnquiryActivity(enquiryId, createdAt)`
- `MediaAsset(publicId)` unique; `ProductMedia(productId, sortOrder)`; partial unique primary image
- `User(email)` unique; `Session` indexes per auth library
- `AuditLog(entityType, entityId, createdAt)`; `(actorUserId, createdAt)`

Pagination should use deterministic ordering with a unique tiebreaker (e.g., `publishedAt desc, id desc`) so cursor pages do not skip/duplicate products. Translation joins must not multiply rows; verify counts with tests.

---

## 12. Transactions, deletion, and seeding

### Transactions

Use transactions for multi-step writes:

- Product create/update with translations/variants/categories? Keep core entity transaction small but ensure validation + write consistency; large media uploads happen outside DB transactions.
- Role/permission assignment with last-owner check.
- Enquiry status assignment and `EnquiryActivity` insert.
- Product publication requiring required translations/media/variants checks plus publishedAt.
- Slug change + redirect record + cache invalidation trigger after commit.

### Deletion policy

- Default archive/unpublish for products/categories/collections/home sections/content.
- Referenced translations cascade only with an approved hard purge; products referenced by enquiries use snapshot and FK `SET NULL` if ever purged.
- Users are suspended/disabled rather than hard-deleted; AuditLog actor FK uses `SET NULL` with preserved actor snapshot text if purged eventually.
- PII lead purge/anonymization must preserve non-PII aggregate intent counts or anonymize reference; define retention.

### Seeding

Production seed may include: locales, permissions, OWNER system role, required system `SizeScale`/options if the implementation uses default variant options, and no user password. Bootstrap owner is a separate controlled command using approved email/invite or one-time credential setup. Never commit credentials or real business contact details into seed source. Development/staging demo products, if used for UI testing, are clearly fictional, live only in non-production DB, and never migrate to production.

---

## 13. Future commerce tables — explicitly not created now

Future phases may add `CustomerProfile`, `Address`, `Cart`, `CartItem`, `WishlistItem` (for synced accounts), `Order`, `OrderItem`, `OrderItemVariantSnapshot`, `Payment`, `PaymentAttempt`, `Shipment`, `Discount`, `GiftCard`, `LoyaltyAccount`, `InventoryReservation`, etc. Present design choices that ease expansion:

- Variants already own SKU/options/stock/price override, so carts/orders reference `ProductVariant`, not product names alone.
- Integer money + currency simplifies totals but future tax/shipping rounding needs explicit policy.
- Audit/event history patterns can extend to orders.
- WhatsApp intake can later become an order source/note field without repurposing `Enquiry` as an order.

Do not add unused tables, placeholder checkout routes, or fake order states in the catalogue release.
