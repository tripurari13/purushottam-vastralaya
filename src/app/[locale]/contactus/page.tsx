/* Purushottam Vastralaya & Dresses — Contact Us Page
   Route: /[locale]/contactus
   Cinematic hero → Contact information → Store location (Google Maps) →
   Store visit experience → Customer enquiry form → Closing brand statement.
   Complete English + Hindi copy. No backend, API, database or external services.
   UI-only enquiry form — submission not connected.
*/

import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInformation } from "@/components/contact/ContactInformation";
import { StoreLocation } from "@/components/contact/StoreLocation";
import { StoreVisit } from "@/components/contact/StoreVisit";
import { ContactForm } from "@/components/contact/ContactForm";
import { ClosingContact } from "@/components/contact/ClosingContact";

type LocaleParams = { params: Promise<{ locale: string }> };

const normaliseLocale = (requested: string | undefined): "en" | "hi" =>
  requested === "hi" ? "hi" : "en";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = normaliseLocale((await params).locale);
  const isHi = locale === "hi";

  const title = isHi
    ? "संपर्क करें — पुरुषोत्तम वस्त्रालय एंड ड्रेसेस"
    : "Contact Us — Purushottam Vastralaya & Dresses";
  const description = isHi
    ? "पुरुषोत्तम वस्त्रालय एंड ड्रेसेस से संपर्क करें। बेनिपुर, दरभंगा, बिहार, भारत में स्थित। महिलाओं, पुरुषों और बच्चों के लिए परंपरागत वस्त्रालय और रेडीमेड पहनावा। The Legacy of Truth Since 1995."
    : "Contact Purushottam Vastralaya & Dresses. Located in Benipur, Darbhanga, Bihar, India. Traditional vastralaya and readymade wear for women, men and children. The Legacy of Truth Since 1995.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/contactus`,
      languages: {
        en: "/en/contactus",
        hi: "/hi/contactus",
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: isHi ? "hi_IN" : "en_IN",
      url: `/${locale}/contactus`,
      siteName: "Purushottam Vastralaya & Dresses",
    },
  };
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = normaliseLocale((await params).locale);

  return (
    <>
      <ContactHero locale={locale} />
      <ContactInformation locale={locale} />
      <StoreLocation locale={locale} />
      <StoreVisit locale={locale} />
      <ContactForm locale={locale} />
      <ClosingContact locale={locale} />
    </>
  );
}
