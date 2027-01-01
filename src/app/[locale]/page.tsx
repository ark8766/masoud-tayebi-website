import { notFound } from "next/navigation";
import Site from "@/components/Site";
import { getContent, isValidLocale } from "@/lib/content";

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }, { locale: "fr" }];
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  const content = getContent(locale);
  return <Site content={content} />;
}
