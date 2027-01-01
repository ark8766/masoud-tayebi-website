import fa from "./data/fa.json";
import en from "./data/en.json";
import fr from "./data/fr.json";

export type Locale = "fa" | "en" | "fr";
export const newsCategories = ["global", "interviews", "notes", "performances"] as const;
export type NewsCategory = (typeof newsCategories)[number];
export type NewsFilter = "all" | NewsCategory;

export interface WorkItem {
  title: string;
  year: string;
  venue: string;
  description: string;
}

export interface NewsItem {
  title: string;
  date: string;
  summary: string;
  category: NewsCategory;
  url?: string;
  source?: string;
}

export interface CourseItem {
  title: string;
  meta: string;
  description: string;
  url?: string;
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
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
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
    courses: CourseItem[];
    submission: string;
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
    telegram: string;
    phone: string;
    whatsapp: string;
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
  return dictionaries[locale];
}

interface UiLabels {
  filters: Record<NewsFilter, string>;
  filterLabel: string;
  emptyNews: string;
  readSource: string;
  courses: string;
  facilities: string;
  courseLink: string;
  address: string;
  phones: string;
  galleryClose: string;
  portraitZoom: string;
  telegram: string;
  instagram: string;
  tiwall: string;
  aparat: string;
  call: string;
  phoneLabel: string;
  whatsapp: string;
}

export const uiLabels: Record<Locale, UiLabels> = {
  fa: {
    filters: { all: "همه مطالب", global: "دستاوردهای جهانی", interviews: "گفت‌وگوها و مصاحبه‌ها", notes: "یادداشت‌های کارگردان", performances: "اخبار اجراها" },
    filterLabel: "فیلتر اخبار", emptyNews: "خبری در این دسته ثبت نشده است.", readSource: "مطالعه منبع",
    courses: "کارگاه‌ها و دوره‌های آموزشی", facilities: "امکانات و فعالیت‌های آکادمی", courseLink: "اطلاعات دوره در تیوال",
    address: "نشانی", phones: "تلفن‌های آکادمی", galleryClose: "بستن تصویر", portraitZoom: "بزرگ‌نمایی پرتره",
    telegram: "کانال تلگرام آکادمی", instagram: "اینستاگرام آکادمی", tiwall: "صفحه رسمی تیوال", aparat: "کانال آپارات",
    call: "تماس تلفنی", phoneLabel: "تلفن / تلگرام / واتس‌اپ ارسال ویدیو", whatsapp: "ارسال پیام در واتس‌اپ",
  },
  en: {
    filters: { all: "All posts", global: "Global achievements", interviews: "Conversations & interviews", notes: "Director’s notes", performances: "Performance news" },
    filterLabel: "Filter news", emptyNews: "No posts in this category.", readSource: "Read source",
    courses: "Workshops and courses", facilities: "Academy facilities and activities", courseLink: "Course details on Tiwall",
    address: "Address", phones: "Academy telephone numbers", galleryClose: "Close image", portraitZoom: "Enlarge portrait",
    telegram: "Academy Telegram channel", instagram: "Academy Instagram", tiwall: "Official Tiwall page", aparat: "Aparat channel",
    call: "Call", phoneLabel: "Phone / Telegram / WhatsApp for video submissions", whatsapp: "Message on WhatsApp",
  },
  fr: {
    filters: { all: "Tous les articles", global: "Réalisations internationales", interviews: "Entretiens et interviews", notes: "Notes du metteur en scène", performances: "Actualités des spectacles" },
    filterLabel: "Filtrer les actualités", emptyNews: "Aucun article dans cette catégorie.", readSource: "Lire la source",
    courses: "Ateliers et formations", facilities: "Installations et activités de l’académie", courseLink: "Détails sur Tiwall",
    address: "Adresse", phones: "Téléphones de l’académie", galleryClose: "Fermer l’image", portraitZoom: "Agrandir le portrait",
    telegram: "Chaîne Telegram de l’académie", instagram: "Instagram de l’académie", tiwall: "Page officielle Tiwall", aparat: "Chaîne Aparat",
    call: "Appeler", phoneLabel: "Téléphone / Telegram / WhatsApp pour les vidéos", whatsapp: "Écrire sur WhatsApp",
  },
};

export function formatSubmissionPhone(locale: Locale, phone: string): string {
  return locale === "fa" ? phone.replace(/^\+98/, "0") : phone;
}
