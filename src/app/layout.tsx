import type { Metadata } from "next";
import {
  Playfair_Display,
  DM_Sans,
  Noto_Serif_Devanagari,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "../styles/globals.css";
import "../styles/tokens.css";

/* Root layout — provides html/body, self-hosted brand fonts and global CSS.
   Locale-specific layout lives in [locale]/layout.tsx.
*/

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--ff-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--ff-dm-sans",
  display: "swap",
});

const notoSerifHi = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["500", "600", "700"],
  variable: "--ff-noto-serif-hi",
  display: "swap",
});

const notoSansHi = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--ff-noto-sans-hi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Purushottam Vastralaya & Dresses",
  description:
    "Premium fashion boutique catalogue — men, women, children, and families. The Legacy of Truth Since 1995.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${dmSans.variable} ${notoSerifHi.variable} ${notoSansHi.variable}`}
    >
      <head />
      <body>{children}</body>
    </html>
  );
}
