export type Locale = "fa" | "en" | "fr";

export const copy = {
  fa: {
    nav: ["خانه", "آثار", "ویدئوها", "درباره", "تماس"],
    role: "کارگردان تئاتر · نویسنده",
    titleA: "روایت‌هایی",
    titleB: "برای صحنه",
    intro: "جهانی میان کلمه، حرکت و تصویر؛ نگاهی به تجربه‌های تئاتری و مسیر هنری مسعود طیبی.",
    explore: "دیدن آثار",
    more: "درباره هنرمند",
    selected: "انتخابی از آثار",
    selectedNote: "مروری بر جهان اجرایی و تجربه‌های صحنه‌ای. اطلاعات این بخش در نسخه نهایی با سوابق تأییدشده تکمیل می‌شود.",
    watch: "تماشای ویدئوها",
    videoTitle: "تصویرهایی از صحنه",
    videoDesc: "ویدئوها و مستندات تصویری اجراها از کانال آپارات در این بخش نمایش داده خواهند شد.",
    aparat: "رفتن به کانال آپارات",
    about: "درباره",
    aboutText: "این وب‌سایت دریچه‌ای است به جهان هنری مسعود طیبی؛ مجموعه‌ای از اجراها، تجربه‌ها، گفت‌وگوها و مسیر خلاقه. زندگی‌نامه و جزئیات آثار پس از بازبینی و تأیید نهایی منتشر می‌شوند.",
    contactTitle: "برای همکاری و گفت‌وگو",
    contact: "ارتباط با ما",
    footer: "تمام حقوق این وب‌سایت محفوظ است.",
    works: [
      { title: "اثر نمایشی نخست", category: "اجرا · تئاتر", year: "اطلاعات تکمیل می‌شود", desc: "عنوان و جزئیات اثر پس از تأیید درج می‌شود." },
      { title: "اثر نمایشی دوم", category: "اجرا · تئاتر", year: "اطلاعات تکمیل می‌شود", desc: "عنوان و جزئیات اثر پس از تأیید درج می‌شود." },
      { title: "پروژه پژوهشی", category: "پژوهش · تجربه", year: "اطلاعات تکمیل می‌شود", desc: "عنوان و جزئیات پروژه پس از تأیید درج می‌شود." }
    ]
  },
  en: {
    nav: ["Home", "Works", "Videos", "About", "Contact"],
    role: "Theatre Director · Writer",
    titleA: "Stories",
    titleB: "for the stage",
    intro: "A world between words, movement and image — an introduction to the theatrical practice and artistic journey of Masoud Tayebi.",
    explore: "Explore works",
    more: "About the artist",
    selected: "Selected works",
    selectedNote: "A glimpse into stage work and creative practice. This section will be completed with verified credits before launch.",
    watch: "Watch videos",
    videoTitle: "Images from the stage",
    videoDesc: "Performance videos and visual documentation from the Aparat channel will appear here.",
    aparat: "Visit Aparat channel",
    about: "About",
    aboutText: "This website opens a window into the artistic world of Masoud Tayebi: performances, experiences, conversations and creative work. The biography and production details will be published after final review and approval.",
    contactTitle: "For collaboration and enquiries",
    contact: "Get in touch",
    footer: "All rights reserved.",
    works: [
      { title: "Stage work one", category: "Performance · Theatre", year: "Details to be confirmed", desc: "Title and production details will be added after approval." },
      { title: "Stage work two", category: "Performance · Theatre", year: "Details to be confirmed", desc: "Title and production details will be added after approval." },
      { title: "Research project", category: "Research · Practice", year: "Details to be confirmed", desc: "Project details will be added after approval." }
    ]
  },
  fr: {
    nav: ["Accueil", "Œuvres", "Vidéos", "À propos", "Contact"],
    role: "Metteur en scène · Auteur",
    titleA: "Des récits",
    titleB: "pour la scène",
    intro: "Un univers entre le mot, le mouvement et l’image — à la découverte du parcours théâtral et artistique de Masoud Tayebi.",
    explore: "Voir les œuvres",
    more: "À propos de l’artiste",
    selected: "Œuvres choisies",
    selectedNote: "Un aperçu du travail scénique et des expériences artistiques. Cette rubrique sera complétée avec des références vérifiées avant publication.",
    watch: "Voir les vidéos",
    videoTitle: "Images de la scène",
    videoDesc: "Les vidéos des spectacles et les archives visuelles de la chaîne Aparat seront présentées ici.",
    aparat: "Visiter la chaîne Aparat",
    about: "À propos",
    aboutText: "Ce site ouvre une fenêtre sur l’univers artistique de Masoud Tayebi : spectacles, expériences, entretiens et recherches créatives. La biographie et les détails des productions seront publiés après validation finale.",
    contactTitle: "Collaborations et demandes",
    contact: "Nous contacter",
    footer: "Tous droits réservés.",
    works: [
      { title: "Création scénique un", category: "Spectacle · Théâtre", year: "Informations à confirmer", desc: "Le titre et les détails seront ajoutés après validation." },
      { title: "Création scénique deux", category: "Spectacle · Théâtre", year: "Informations à confirmer", desc: "Le titre et les détails seront ajoutés après validation." },
      { title: "Projet de recherche", category: "Recherche · Pratique", year: "Informations à confirmer", desc: "Les détails du projet seront ajoutés après validation." }
    ]
  }
} as const;
