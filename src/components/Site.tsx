"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { SiteContent, Locale } from "@/lib/content";

export default function Site({ content }: { content: SiteContent }) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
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
                  <div
                    className="card-image-wrap"
                    onClick={() => setLightboxImage(work.image)}
                    role="button"
                    tabIndex={0}
                  >
                    <img src={work.image} alt={work.title} />
                  </div>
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
            <div className="news-grid">
              {content.news.map((item, idx) => (
                <article key={idx} className="news-card">
                  <span className="card-meta">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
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
              <ul className="academy-list">
                {content.academy.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="academy-contact">
                <p>
                  <strong>{content.lang === "fa" ? "نشانی: " : content.lang === "fr" ? "Adresse : " : "Address: "}</strong>
                  {content.academy.address}
                </p>
                <p>
                  <strong>{content.lang === "fa" ? "تلفن: " : content.lang === "fr" ? "Téléphone : " : "Phone: "}</strong>
                  <span dir="ltr">{content.academy.phones}</span>
                </p>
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
            <div className="social-links">
              <a href={content.contact.tiwall} target="_blank" rel="noreferrer" className="btn btn-secondary">
                Tiwall
              </a>
              <a href={content.contact.aparat} target="_blank" rel="noreferrer" className="btn btn-secondary">
                Aparat
              </a>
              <a href={content.contact.instagram} target="_blank" rel="noreferrer" className="btn btn-secondary">
                Instagram
              </a>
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
        <div className="lightbox" onClick={() => setLightboxImage(null)}>
          <img src={lightboxImage} alt="Preview" />
        </div>
      )}
    </div>
  );
}
