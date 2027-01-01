import type { Metadata } from "next";
import type { Locale, SiteContent } from "./content";

// Current production origin from the repository's CMS configuration.
// Update this constant when an official custom domain is connected.
export const siteOrigin = "https://masoud-tayebi-website.ark8766tester.workers.dev";
const ogLocales: Record<Locale, string> = { fa: "fa_IR", en: "en_US", fr: "fr_FR" };
const languages: Locale[] = ["fa", "en", "fr"];
const academyNames: Record<Locale, string> = {
  fa: "آکادمی هنرهای نمایشی میزانسن",
  en: "Mise-en-Scène Performing Arts Academy",
  fr: "Académie des arts de la scène Mise-en-Scène",
};
const street: Record<Locale, string> = {
  fa: "میدان انقلاب، خیابان کارگر جنوبی، نبش کوچه شعله‌ور، پلاک ۹۱۶، طبقه دوم",
  en: "No. 916, 2nd floor, corner of Sholevar Alley, South Kargar Street, Enghelab Square",
  fr: "N° 916, 2e étage, angle de l’allée Sholevar, rue Kargar Sud, place Enghelab",
};
const city: Record<Locale, string> = { fa: "تهران", en: "Tehran", fr: "Téhéran" };

export function localeMetadata(content: SiteContent): Metadata {
  return {
    metadataBase: new URL(siteOrigin),
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.metaKeywords,
    alternates: {
      canonical: `/${content.lang}`,
      languages: { fa: "/fa", en: "/en", fr: "/fr", "x-default": "/fa" },
    },
    openGraph: {
      type: "website",
      title: content.metaTitle,
      description: content.metaDescription,
      url: `/${content.lang}`,
      siteName: content.hero.title,
      locale: ogLocales[content.lang],
      alternateLocale: languages.filter((lang) => lang !== content.lang).map((lang) => ogLocales[lang]),
      images: [{ url: content.hero.portrait, alt: content.hero.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metaTitle,
      description: content.metaDescription,
      images: [content.hero.portrait],
    },
  };
}

export function structuredData(content: SiteContent) {
  const personId = `${siteOrigin}/#masoud-tayebi`;
  const academyId = `${siteOrigin}/#mise-en-scene-academy`;
  const localeUrl = `${siteOrigin}/${content.lang}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: content.hero.title,
        alternateName: content.lang === "fa" ? "Masoud Tayebi" : "مسعود طیبی",
        description: content.about.paragraphs[0],
        jobTitle: content.hero.kicker,
        url: localeUrl,
        image: new URL(content.hero.portrait, siteOrigin).href,
        sameAs: [content.contact.tiwall, content.contact.aparat],
        affiliation: { "@id": academyId },
      },
      {
        "@type": "EducationalOrganization",
        "@id": academyId,
        name: academyNames[content.lang],
        alternateName: content.lang === "fa" ? academyNames.en : academyNames.fa,
        description: content.academy.description,
        url: `${localeUrl}#academy`,
        founder: { "@id": personId },
        telephone: content.contact.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: street[content.lang],
          addressLocality: city[content.lang],
          addressCountry: "IR",
        },
        sameAs: [content.contact.telegram, content.contact.instagram],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: content.contact.phone,
          contactType: "course enquiries",
          url: content.contact.whatsapp,
        },
      },
    ],
  };
}
