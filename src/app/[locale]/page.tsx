import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Site from "@/components/Site";
import { getContent, isValidLocale } from "@/lib/content";
import { localeMetadata, structuredData } from "@/lib/seo";

type LocaleProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return localeMetadata(getContent(locale));
}

export default async function LocalePage({ params }: LocaleProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const content = getContent(locale);
  // Escape HTML-significant characters in serialized CMS content.
  const jsonLd = JSON.stringify(structuredData(content)).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Site content={content} />
    </>
  );
}
