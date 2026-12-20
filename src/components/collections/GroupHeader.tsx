/* Purushottam Vastralaya & Dresses — Collections: Group Header (Phase 4)
   Editorial chapter header for each primary collection group: index number,
   eyebrow, display title, introduction and optional subgroup jump links.
   Server component — bilingual copy is passed in from the catalogue data.
*/

import { Reveal } from "@/components/homepage/Reveal";
import type { CollectionLocale } from "@/lib/content/collections";

export interface JumpLink {
  anchor: string;
  label: string;
}

interface GroupHeaderProps {
  locale: CollectionLocale;
  index: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** id for the group's <h2>, referenced by the section aria-labelledby. */
  headingId: string;
  tone?: "light" | "dark";
  jumpLinks?: readonly JumpLink[];
}

export const GroupHeader = ({
  locale,
  index,
  eyebrow,
  title,
  intro,
  headingId,
  tone = "light",
  jumpLinks,
}: GroupHeaderProps) => {
  const isHi = locale === "hi";
  const dark = tone === "dark";

  return (
    <div className="mb-10 lg:mb-14">
      <Reveal>
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className={`font-display text-[2.3rem] font-semibold leading-none sm:text-[2.85rem] ${
              dark ? "text-champagne" : "text-[#B08A4C]"
            }`}
          >
            {index}
          </span>
          <span
            aria-hidden="true"
            className={`h-px w-10 sm:w-14 ${dark ? "bg-champagne/50" : "bg-champagne"}`}
          />
          <span
            className={`text-[11px] font-semibold sm:text-[12px] ${
              dark ? "text-champagne" : "text-brand"
            } ${isHi ? "tracking-[0.04em]" : "uppercase tracking-[0.22em]"}`}
          >
            {eyebrow}
          </span>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-12">
          <h2
            id={headingId}
            className={`font-display text-display-lg font-semibold ${
              dark ? "text-ivory" : "text-brand"
            } ${isHi ? "leading-[1.3]" : "leading-[1.06]"}`}
          >
            {title}
          </h2>
          <p
            className={`max-w-xl text-[15.5px] leading-relaxed lg:justify-self-end lg:pb-1.5 ${
              dark ? "text-ivory/80" : "text-secondary"
            }`}
          >
            {intro}
          </p>
        </div>
      </Reveal>

      {jumpLinks && jumpLinks.length > 0 && (
        <Reveal delay={0.08}>
          <nav
            aria-label={
              isHi ? `${title} — उप-श्रेणियाँ` : `${title} — subgroup navigation`
            }
            className="mt-7 flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            <span
              className={`mr-1 text-[10.5px] font-semibold ${
                dark ? "text-champagne/80" : "text-brown/85"
              } ${isHi ? "" : "uppercase tracking-[0.18em]"}`}
            >
              {isHi ? "सीधे जाएँ" : "Jump to"}
            </span>
            {jumpLinks.map((link, jumpIndex) => (
              <a
                key={link.anchor}
                href={`#${link.anchor}`}
                className={`no-underline group inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-colors duration-300 ${
                  dark
                    ? "border-champagne/30 bg-ivory/[0.06] text-ivory hover:border-champagne hover:bg-champagne hover:text-[#4C1D2B]"
                    : "border-subtle bg-paper/85 text-cocoa hover:border-brand hover:bg-brand hover:text-ivory"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`font-display text-[11px] font-semibold transition-colors duration-300 ${
                    dark
                      ? "text-champagne group-hover:text-[#4C1D2B]"
                      : "text-[#B08A4C] group-hover:text-champagne"
                  }`}
                >
                  {String(jumpIndex + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            ))}
          </nav>
        </Reveal>
      )}
    </div>
  );
};
