"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { SiteContent, Locale } from "@/lib/content";

export default function Site({ content }: { content: SiteContent }) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState<string>("all");

  const locales: { code: Locale; label: string }[] = [
    { code: "fa", label: "فارسی" },
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
  ];

  const filteredNews =
    activeCat === "all"
      ? content.news
      : content.news.filter((item) => item.category === activeCat);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "مسعود طیبی",
    alternateName: "Masoud Tayebi",
    jobTitle: content.hero.kicker,
    worksFor: {
      "@type": "EducationalOrganization",
      name: content.academy.title,
      address: content.academy.address,
      telephone: content.contact.whatsappPhone || "+989213834995",
      sameAs: [
        content.contact.instagram,
        content.contact.telegram,
        content.contact.tiwall,
      ].filter(Boolean),
    },
    sameAs: [
      content.contact.tiwall,
      content.contact.aparat,
      content.contact.instagram,
      content.contact.telegram,
    ].filter(Boolean),
  };

  return (
    <div dir={content.dir} lang={content.lang} className="site-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            {content.hero.title}
          </a>
          <nav className="main-nav">
            <a href="#works">{content.nav.works}</a>
            <a href="#videos">{content.nav.videos}</a>
            <a href="#news">{content.nav.news}</a>
            <a href="#academy">{content.nav.academy}</a>
            <a href="#about">{content.nav.about}</a>
            <a href="#contact">{content.nav.contact}</a>
          </nav>
          <div className="lang-switcher">
            {locales.map((loc) => (
              <Link
                key={loc.code}
                href={`/${loc.code}`}
                className={`lang-btn ${content.lang === loc.code ? "active" : ""}`}
              >
                {loc.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-text">
              <span className="kicker">{content.hero.kicker}</span>
              <h1>{content.hero.title}</h1>
              <p className="subtitle">{content.hero.subtitle}</p>
              <div className="hero-actions">
                <a href="#videos" className="btn btn-primary">
                  {content.hero.primaryCta}
                </a>
                <a href="#academy" className="btn btn-secondary">
                  {content.hero.secondaryCta}
                </a>
              </div>
            </div>
            <div className="hero-media">
              <div
                className="portrait-frame"
                onClick={() => setLightboxImage(content.hero.portrait)}
                role="button"
                tabIndex={0}
              >
                <img
                  src={content.hero.portrait}
                  alt={content.hero.title}
                  className="portrait-img"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="works" className="section">
          <div className="container">
            <h2 className="section-title">{content.nav.works}</h2>
            <div className="cards-grid">
              {content.works.map((work, idx) => (
                <article key={idx} className="card">
                  {work.image ? (
                    <div
                      className="card-image-wrap"
                      onClick={() => setLightboxImage(work.image!)}
                      role="button"
                      tabIndex={0}
                    >
                      <img src={work.image} alt={work.title} />
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: "28px 22px",
                        background:
                          "linear-gradient(135deg, rgba(199,168,117,0.16), rgba(23,23,21,0.95))",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        minHeight: "130px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          opacity: 0.7,
                          letterSpacing: "0.15em",
                        }}
                      >
                        0{idx + 1} / STAGE PRODUCTION
                      </span>
                      <strong style={{ fontSize: "1.2rem", marginTop: "12px" }}>
                        {work.title}
                      </strong>
                    </div>
                  )}
                  <div className="card-body">
                    <span className="card-meta">
                      {work.year} • {work.venue}
                    </span>
                    <h3>{work.title}</h3>
                    <p>{work.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="videos" className="section section-alt">
          <div className="container">
            <h2 className="section-title">{content.nav.videos}</h2>
            <div className="videos-grid">
              {content.videos.map((video, idx) => (
                <article key={idx} className="video-card">
                  <div className="video-embed">
                    <iframe
                      src={`https://aparat.com{video.aparatId}/vt/frame`}
                      title={video.title}
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <div className="video-info">
                    <span className="card-meta">{video.meta}</span>
                    <h3>{video.title}</h3>
                    <p>{video.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="news" className="section">
          <div className="container">
            <h2 className="section-title">{content.nav.news}</h2>

            {content.newsCategories && (
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "24px",
                }}
              >
                {(
                  ["all", "global", "interview", "note", "news"] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    className={`lang-btn ${activeCat === cat ? "active" : ""}`}
                    style={{ cursor: "pointer", padding: "8px 14px" }}
                  >
                    {content.newsCategories![cat]}
                  </button>
                ))}
              </div>
            )}

            <div className="news-grid">
              {filteredNews.map((item, idx) => (
                <article key={idx} className="news-card">
                  <span className="card-meta">
                    {item.date}
                    {item.source ? ` • ${item.source}` : ""}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: "inline-block",
                        marginTop: "10px",
                        fontSize: "0.88rem",
                        textDecoration: "underline",
                      }}
                    >
                      {content.lang === "fa"
                        ? "مشاهده منبع ←"
                        : content.lang === "fr"
                        ? "Lire la source →"
                        : "Read source →"}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="academy" className="section section-alt">
          <div className="container">
            <div className="academy-box">
              <h2 className="section-title">{content.academy.title}</h2>
              <p className="academy-desc">{content.academy.description}</p>

              {content.academy.courses && content.academy.courses.length > 0 && (
                <div
                  className="cards-grid"
                  style={{ marginTop: "24px", marginBottom: "28px" }}
                >
                  {content.academy.courses.map((course, idx) => (
                    <article key={idx} className="news-card">
                      <span className="card-meta">{course.tag}</span>
                      <h3>{course.title}</h3>
                      <p>{course.description}</p>
                      <div
                        style={{
                          marginTop: "12px",
                          fontSize: "0.84rem",
