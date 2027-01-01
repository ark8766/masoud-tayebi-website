import fa from "./data/fa.json";
import en from "./data/en.json";
import fr from "./data/fr.json";

export type Locale = "fa" | "en" | "fr";

export interface WorkItem {
  title: string;
  year: string;
  venue: string;
  description: string;
  image: string;
}

export interface NewsItem {
  title: string;
  date: string;
  summary: string;
}

export interface VideoItem {
  title: string;
  aparatId: string;
  meta: string;
  description: string;
}

export interface SiteContent {
  lang: Locale;
  dir: "rtl" | "ltr";
  nav: {
    works: string;
    videos: string;
    news: string;
    academy: string;
    about: string;
    contact: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    portrait: string;
    primaryCta: string;
    secondaryCta: string;
  };
  works: WorkItem[];
  news: NewsItem[];
  academy: {
    title: string;
    description: string;
    highlights: string[];
    address: string;
    phones: string;
  };
  videos: VideoItem[];
  about: {
    title: string;
    paragraphs: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    tiwall: string;
    aparat: string;
    instagram: string;
  };
}

const dictionaries: Record<Locale, SiteContent> = {
  fa: fa as SiteContent,
  en: en as SiteContent,
  fr: fr as SiteContent,
};

export function isValidLocale(locale: string): locale is Locale {
  return locale === "fa" || locale === "en" || locale === "fr";
}

export function getContent(locale: Locale): SiteContent {
  return dictionaries[locale] ?? dictionaries.fa;
}
