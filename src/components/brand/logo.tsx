/* Purushottam Vastralaya & Dresses — Brand Logo component
   Brand Guidelines §3, §7: Approved mark + wordmark. Clear space one-quarter
   of lockup height. No black plates. Uses the official supplied logo asset
   as-is — never modified, recoloured, or redrawn.
*/

import Link from "next/link";
import Image from "next/image";

/* Official supplied logo asset — imported as-is. */
import logoSvg from "../../../assets/Logo.svg";

interface BrandLogoProps {
  variant?: "primary" | "stacked" | "monogram";
  locale?: "en" | "hi";
  tone?: "default" | "light";
  className?: string;
  /** Size of the official circular mark in pixels. */
  width?: number;
  priority?: boolean;
}

export const BrandLogo = ({
  variant = "primary",
  locale = "en",
  tone = "default",
  className,
  width,
  priority = false,
}: BrandLogoProps) => {
  const isStacked = variant === "stacked";
  const isMonogram = variant === "monogram";
  const isLight = tone === "light";

  const markSize = width ?? (isMonogram ? 64 : isStacked ? 86 : 54);

  const nameColor = isLight ? "text-ivory" : "text-brand";
  const subColor = isLight ? "text-champagne" : "text-brown";

  return (
    <Link
      href={`/${locale}/`}
      aria-label="Purushottam Vastralaya & Dresses — Home"
      className={`group inline-flex items-center no-underline ${isStacked ? "flex-col text-center" : "flex-row"} ${className ?? ""}`.trim()}
    >
      <Image
        src={logoSvg}
        alt=""
        aria-hidden="true"
        width={markSize}
        height={markSize}
        priority={priority}
        style={{
          width: `${markSize}px`,
          height: `${markSize}px`,
          objectFit: "contain",
          display: "block",
          flexShrink: 0,
        }}
      />

      {!isMonogram && (
        <span
          className={`flex flex-col ${isStacked ? "items-center mt-2" : "items-start ml-2.5 sm:ml-3"}`}
        >
          {/* The wordmark is always Latin: pin the Playfair family inline so the
              Hindi display-font override never changes the logo's metrics. */}
          <span
            className={`font-display font-semibold ${nameColor} text-[0.86rem] sm:text-[1.12rem] xl:text-[1.2rem]`}
            style={{ letterSpacing: "0.015em", fontFamily: "var(--font-playfair)", lineHeight: 1 }}
          >
            PURUSHOTTAM
          </span>
          <span
            className={`font-display font-semibold ${nameColor} text-[0.86rem] sm:text-[1.12rem] xl:text-[1.2rem] mt-1`}
            style={{ letterSpacing: "0.015em", fontFamily: "var(--font-playfair)", lineHeight: 1 }}
          >
            VASTRALAYA
          </span>
          <span
            className={`font-sans font-semibold uppercase ${subColor} text-[0.55rem] sm:text-[0.65rem] mt-1.5`}
            style={{ letterSpacing: "0.28em", fontFamily: "var(--font-dm-sans)" }}
          >
            &amp; Dresses
          </span>
        </span>
      )}
    </Link>
  );
};
