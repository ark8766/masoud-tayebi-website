import { notFound } from "next/navigation";
import Site from "@/components/Site";
import type { Locale } from "@/lib/content";

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }, { locale: "fr" }];
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!["fa", "en", "fr"].includes(locale)) notFound();
  return <Site locale={locale as Locale} />;
}
