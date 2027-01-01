import fa from "./data/fa.json";
import en from "./data/en.json";
import fr from "./data/fr.json";

export type Locale = "fa" | "en" | "fr";

export interface WorkItem {
  title: string;
  year: string;
  venue: string;
  description: string;
  image?: string;
}

export interface NewsItem {
  category?: "global" | "interview" | "note" | "news";
  title: string;
  date: string;
  source?: string;
  url?: string;
  summary: string;
}

export interface VideoItem {
  title: string;
  aparatId: string;
  meta: string;
  description: string;
}

export interface CourseItem {
  title: string;
  tag: string;
  description: string;
  meta: string;
  url?: string;
}

export interface SiteContent {
  lang: Locale;
  dir: "rtl" | "ltr";
  seo?: {
    title: string;
    description: string;
    keywords: string;
  };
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
  newsCategories?: {
    all: string;
    global: string;
    interview: string;
    note: string;
    news: string;
  };
  news: NewsItem[];
  academy: {
    title: string;
    description: string;
    courses?: CourseItem[];
    highlights: string[];
    address: string;
    phones: string;
    videoSubmitNote?: string;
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
    telegram?: string;
    whatsappPhone?: string;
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
