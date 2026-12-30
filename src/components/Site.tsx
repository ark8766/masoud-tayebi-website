"use client";

import { useState } from "react";
import type { Locale } from "@/lib/content";
import { copy } from "@/lib/content";

const channelUrl = "https://www.aparat.com/masoudtayebi_theater";

export default function Site({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const rtl = locale === "fa";
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const ids = ["home", "works", "videos", "about", "contact"];

  return (
    <main className="site-shell" dir={rtl ? "rtl" : "ltr"}>
      <header className="container topbar">
        <a className="brand" href={`/${locale}`} aria-label="Masoud Tayebi home">MASOUD <span>TAYEBI</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          {t.nav.map((item, i) => <a key={item} href={`#${ids[i]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="top-actions">
          <div className="langs">
            {(["fa", "en", "fr"] as Locale[]).map((l) => <a key={l} className={locale === l ? "active" : ""} href={`/${l}`}>{l.toUpperCase()}</a>)}
          </div>
        </div>
      </header>

      <section className="container hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">{t.role}</div>
          <h1>{t.titleA}<em>{t.titleB}</em></h1>
          <p className="hero-desc">{t.intro}</p>
          <div className="hero-links">
            <a className="primary-link" href="#works">{t.explore}</a>
            <a className="text-link" href="#about">{t.more}</a>
          </div>
        </div>
        <div className="hero-art" role="img" aria-label="Artistic portrait placeholder">
          <span className="art-index">01 / THEATRE &amp; ART</span>
          <div className="portrait-placeholder" />
          <span className="art-caption">Portrait · Image placeholder</span>
        </div>
      </section>

      <section className="section" id="works">
        <div className="container">
          <div className="section-head">
            <div><div className="kicker">01 — PORTFOLIO</div><h2>{t.selected}</h2></div>
            <p className="section-note">{t.selectedNote}</p>
          </div>
          <div className="works-grid">
            {t.works.map((work, i) => (
              <article className="work-card" key={work.title} onClick={() => setSelected(i)}>
                <div className={`work-image ${i === 1 ? "alt-2" : i === 2 ? "alt-3" : ""}`}>
                  <span className="art-index">0{i + 1}</span>
                  <span className="play-mark">↗</span>
                </div>
                <div className="work-meta"><small>{work.category}</small><h3>{work.title}</h3><p>{work.year}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="videos">
        <div className="container">
          <div className="section-head">
            <div><div className="kicker">02 — VIDEO ARCHIVE</div><h2>{t.watch}</h2></div>
          </div>
          <div className="video-panel">
            <div className="video-screen"><span className="play-mark">▶</span></div>
            <div className="video-copy"><div className="kicker">APARAT · VIDEO</div><h3>{t.videoTitle}</h3><p>{t.videoDesc}</p><a href={channelUrl} target="_blank" rel="noreferrer">{t.aparat} ↗</a></div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about-grid">
          <div><div className="kicker">03 — {t.about}</div><div className="about-number">MT.</div></div>
          <div className="about-copy"><h2>{t.about}</h2><p>{t.aboutText}</p></div>
        </div>
      </section>

      <section className="container" id="contact">
        <div className="contact-band">
          <h2>{t.contactTitle}</h2>
          <a href="mailto:contact@masoudtayebi.com">{t.contact} ↗</a>
        </div>
      </section>

      <footer className="container footer"><strong>MASOUD TAYEBI</strong><span>© {new Date().getFullYear()} · {t.footer}</span><span>THEATRE / ART / IDEAS</span></footer>

      {selected !== null && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <div className={`modal-art work-image ${selected === 1 ? "alt-2" : selected === 2 ? "alt-3" : ""}`} />
            <div className="modal-caption">{t.works[selected].title} — {t.works[selected].desc}</div>
          </div>
        </div>
      )}
    </main>
  );
}
