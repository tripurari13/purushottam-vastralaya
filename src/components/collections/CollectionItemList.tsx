/* Purushottam Vastralaya & Dresses — Collections: Category Item List (Phase 4)
   Shared, server-rendered presentation for category names (no links to
   unbuilt pages, no pricing or availability claims). Variants give each
   collection a distinct editorial rhythm while keeping one data source.

   Variants:
   - ledger      : two-column numbered list on light surfaces
   - cards       : two-column soft cards on light surfaces
   - chips       : wrapping pills on light surfaces
   - dark-tiles  : two-column bordered tiles on burgundy surfaces
   - dark-ledger : single-column numbered list with descriptors on burgundy
*/

import type { CollectionItem, CollectionLocale } from "@/lib/content/collections";

export type CollectionItemListVariant =
  | "ledger"
  | "cards"
  | "chips"
  | "dark-tiles"
  | "dark-ledger";

interface CollectionItemListProps {
  items: readonly CollectionItem[];
  locale: CollectionLocale;
  variant?: CollectionItemListVariant;
  className?: string;
}

const numberLabel = (position: number) => String(position + 1).padStart(2, "0");

export const CollectionItemList = ({
  items,
  locale,
  variant = "ledger",
  className = "",
}: CollectionItemListProps) => {
  if (variant === "cards") {
    return (
      <ul className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${className}`.trim()}>
        {items.map((item, position) => (
          <li
            key={item.slug}
            className="flex items-center gap-3 rounded-2xl border border-subtle bg-paper px-4 py-3.5 shadow-warm-1 transition-[border-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-champagne"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/[0.07] font-display text-[11.5px] font-semibold leading-none text-brand"
            >
              {numberLabel(position)}
            </span>
            <span className="text-[14.5px] font-medium leading-snug text-cocoa">
              {item.name[locale]}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "chips") {
    return (
      <ul className={`flex flex-wrap gap-2.5 ${className}`.trim()}>
        {items.map((item, position) => (
          <li key={item.slug}>
            <span className="inline-flex items-center gap-2 rounded-full border border-subtle bg-ivory px-4 py-2.5 text-[13.5px] font-medium leading-none text-cocoa">
              <span
                aria-hidden="true"
                className="font-display text-[10.5px] font-semibold text-[#B08A4C]"
              >
                {numberLabel(position)}
              </span>
              {item.name[locale]}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "dark-tiles") {
    return (
      <ul className={`grid grid-cols-2 gap-3 ${className}`.trim()}>
        {items.map((item, position) => (
          <li
            key={item.slug}
            className="rounded-2xl border border-champagne/25 bg-ivory/[0.05] px-4 py-4"
          >
            <span
              aria-hidden="true"
              className="font-display text-[11.5px] font-semibold text-champagne"
            >
              {numberLabel(position)}
            </span>
            <span className="mt-1.5 block font-display text-[1.06rem] font-semibold leading-snug text-ivory sm:text-[1.16rem]">
              {item.name[locale]}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "dark-ledger") {
    return (
      <ul className={className}>
        {items.map((item, position) => (
          <li
            key={item.slug}
            className="flex gap-4 border-b border-ivory/10 py-3.5 last:border-b-0 sm:gap-5"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 w-6 shrink-0 font-display text-[13px] font-semibold text-champagne"
            >
              {numberLabel(position)}
            </span>
            <div className="min-w-0">
              <p className="font-display text-[1.1rem] font-semibold leading-snug text-ivory sm:text-[1.18rem]">
                {item.name[locale]}
              </p>
              {item.note && (
                <p className="mt-0.5 text-[13px] leading-relaxed text-ivory/70 sm:text-[13.5px]">
                  {item.note[locale]}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  /* Default: "ledger" */
  return (
    <ul className={`grid grid-cols-1 gap-x-8 sm:grid-cols-2 ${className}`.trim()}>
      {items.map((item, position) => (
        <li
          key={item.slug}
          className="flex items-center gap-3 border-b border-subtle/80 py-3.5"
        >
          <span
            aria-hidden="true"
            className="w-5 shrink-0 font-display text-[12px] font-semibold text-[#B08A4C]"
          >
            {numberLabel(position)}
          </span>
          <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-champagne" />
          <span className="text-[14.5px] font-medium leading-snug text-cocoa">
            {item.name[locale]}
          </span>
        </li>
      ))}
    </ul>
  );
};
