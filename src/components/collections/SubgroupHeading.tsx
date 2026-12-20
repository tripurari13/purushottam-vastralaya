/* Purushottam Vastralaya & Dresses — Collections: Subgroup Heading (Phase 4)
   Kicker + display title + short descriptor for a collection subgroup.
   Server component; used across Women's, Men's and Kids' sections.
*/

import type { CollectionLocale } from "@/lib/content/collections";

interface SubgroupHeadingProps {
  locale: CollectionLocale;
  /** Two-digit subgroup index, e.g. "01". */
  index: string;
  kicker: string;
  title: string;
  tagline: string;
  /** id for the subgroup <h3>, referenced by aria-labelledby. */
  headingId: string;
  tone?: "light" | "dark";
}

export const SubgroupHeading = ({
  locale,
  index,
  kicker,
  title,
  tagline,
  headingId,
  tone = "light",
}: SubgroupHeadingProps) => {
  const isHi = locale === "hi";
  const dark = tone === "dark";

  return (
    <div>
      <span
        className={`inline-flex items-center gap-3 text-[11px] font-semibold ${
          dark ? "text-champagne" : "text-brand"
        } ${isHi ? "tracking-[0.04em]" : "uppercase tracking-[0.2em]"}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-7 ${dark ? "bg-champagne/60" : "bg-champagne"}`}
        />
        <span
          aria-hidden="true"
          className={`font-display text-[12px] font-semibold ${
            dark ? "text-champagne" : "text-[#B08A4C]"
          }`}
        >
          {index}
        </span>
        <span>{kicker}</span>
      </span>

      <h3
        id={headingId}
        className={`mt-3 font-display text-heading-2 font-semibold ${
          dark ? "text-ivory" : "text-brand"
        } ${isHi ? "leading-[1.3]" : "leading-[1.12]"}`}
      >
        {title}
      </h3>

      <p
        className={`mt-3 max-w-md text-[15px] leading-relaxed ${
          dark ? "text-ivory/80" : "text-secondary"
        }`}
      >
        {tagline}
      </p>
    </div>
  );
};
