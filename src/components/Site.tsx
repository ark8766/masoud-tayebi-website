"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { SiteContent, Locale, NewsFilter } from "@/lib/content";
import { newsCategories, uiLabels, formatSubmissionPhone } from "@/lib/content";

export default function Site({ content }: { content: SiteContent }) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [newsFilter, setNewsFilter] = useState<NewsFilter>("all");
  const labels = uiLabels[content.lang];
  const filters: NewsFilter[] = ["all", ...newsCategories];
  const visibleNews = content.news.filter((item) => newsFilter === "all" || item.category === newsFilter);
  const submissionPhone = formatSubmissionPhone(content.lang, content.contact.phone);

  useEffect(() => {
    document.documentElement.lang = content.lang;
    document.documentElement.dir = content.dir;
    setNewsFilter("all");
  }, [content.lang, content.dir]);

  useEffect(() => {
    if (!lightboxImage) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxImage]);
  const locales: { code: Locale; label: string }[] = [
    { code: "fa", label: "فارسی" },
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
  ];

  return (
    <div dir={content.dir} lang={content.lang} className="site-wrapper">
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
                aria-current={content.lang === loc.code ? "page" : undefined}
                lang={loc.code}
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
              <button
                type="button"
                className="portrait-frame"
                onClick={() => setLightboxImage(content.hero.portrait)}
                aria-label={labels.portraitZoom}
              >
                <img
                  src={content.hero.portrait}
                  alt={content.hero.title}
                  className="portrait-img"
                />
              </button>
            </div>
          </div>
        </section>

        <section id="works" className="section">
          <div className="container">
            <h2 className="section-title">{content.nav.works}</h2>
            <div className="cards-grid">
              {content.works.map((work, idx) => (
                <article key={work.title} className="card work-card">
                  <div className={`work-poster work-poster-${idx % 4}`}>
                    <div className="poster-top">
                      <span className="poster-number">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="poster-year">{work.year}</span>
                    </div>
                    <h3>{work.title}</h3>
                    <div className="poster-rule" aria-hidden="true" />
                  </div>
                  <div className="card-body">
                    <span className="card-meta">{work.venue}</span>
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
                      src={`https://www.aparat.com/video/video/embed/videohash/${video.aparatId}/vt/frame`}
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
            <div className="news-filters" role="group" aria-label={labels.filterLabel}>
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`news-filter ${newsFilter === filter ? "active" : ""}`}
                  aria-pressed={newsFilter === filter}
                  aria-controls="news-results"
                  onClick={() => setNewsFilter(filter)}
                >
                  {labels.filters[filter]}
                </button>
              ))}
            </div>
            <div className="news-grid" id="news-results" aria-live="polite">
              {visibleNews.map((item) => (
                <article key={item.title} className="news-card">
                  <div className="news-meta">
                    <span className="news-category">{labels.filters[item.category]}</span>
                    <span className="card-meta">{item.date}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {item.url ? (
                    <a className="source-link" href={item.url} target="_blank" rel="noopener noreferrer">
                      {labels.readSource}{item.source ? ` · ${item.source}` : ""} <span aria-hidden="true">↗</span>
                    </a>
                  ) : item.source ? (
                    <span className="news-source">{item.source}</span>
                  ) : null}
                </article>
              ))}
              {visibleNews.length === 0 && <p className="empty-news">{labels.emptyNews}</p>}
            </div>
          </div>
        </section>

        <section id="academy" className="section section-alt">
          <div className="container">
            <div className="academy-box">
              <h2 className="section-title">{content.academy.title}</h2>
              <p className="academy-desc">{content.academy.description}</p>
              <h3 className="subsection-title">{labels.courses}</h3>
              <div className="academy-grid">
                {content.academy.courses.map((course) => (
                  <article key={course.title} className="course-card">
                    <span className="card-meta">{course.meta}</span>
                    <h4>{course.title}</h4>
                    <p>{course.description}</p>
                    {course.url && (
                      <a className="source-link" href={course.url} target="_blank" rel="noopener noreferrer">
                        {labels.courseLink} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </article>
                ))}
              </div>
              <h3 className="subsection-title">{labels.facilities}</h3>
              <ul className="academy-list">
                {content.academy.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="academy-contact">
                <p><strong>{labels.address}: </strong>{content.academy.address}</p>
                <p><strong>{labels.phones}: </strong><span dir="ltr">{content.academy.phones}</span></p>
                <p>{content.academy.submission}</p>
                <div className="academy-actions">
                  <a href={content.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{labels.whatsapp}</a>
                  <a href={content.contact.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{labels.telegram}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container narrow">
            <h2 className="section-title">{content.about.title}</h2>
            {content.about.paragraphs.map((p, idx) => (
              <p key={idx} className="about-paragraph">
                {p}
              </p>
            ))}
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container narrow center">
            <h2 className="section-title">{content.contact.title}</h2>
            <p className="subtitle">{content.contact.subtitle}</p>
            <div className="contact-number">
              <span>{labels.phoneLabel}</span>
              <a href={`tel:${content.contact.phone}`} dir="ltr">{submissionPhone}</a>
            </div>
            <div className="social-links">
              <a href={`tel:${content.contact.phone}`} className="btn btn-primary">{labels.call}</a>
              <a href={content.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{labels.whatsapp}</a>
              <a href={content.contact.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{labels.telegram}</a>
              <a href={content.contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{labels.instagram}</a>
              <a href={content.contact.tiwall} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{labels.tiwall}</a>
              <a href={content.contact.aparat} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{labels.aparat}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} {content.hero.title} — Mise-en-Scène Theater Group</p>
        </div>
      </footer>

      {lightboxImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={content.hero.title} onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close" type="button" autoFocus aria-label={labels.galleryClose} onClick={() => setLightboxImage(null)}>×</button>
          <img src={lightboxImage} alt={content.hero.title} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
