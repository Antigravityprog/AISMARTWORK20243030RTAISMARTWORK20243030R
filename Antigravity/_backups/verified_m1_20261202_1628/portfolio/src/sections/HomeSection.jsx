import React from 'react';
import { ArrowRightIcon, ExternalLinkIcon, FolderIcon } from '../components/Icons';
import { PROFILE } from '../data/profile';

export default function HomeSection({ lang, t, featuredProject, onOpenProject, publicCount }) {
  const stats = [
    {
      label: t.home.statItems[0].label,
      value: t.home.statItems[0].value,
      note: t.home.statItems[0].note
    },
    {
      label: t.home.statItems[1].label,
      value: String(publicCount),
      note: t.home.statItems[1].note
    },
    {
      label: t.home.statItems[2].label,
      value: t.home.statItems[2].value,
      note: t.home.statItems[2].note
    }
  ];

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badges">
            <span className="pill pill-navy">{PROFILE.affiliation[lang]}</span>
            <span className="pill pill-cyan">{t.home.eyebrow}</span>
          </div>

          <h1 className="hero-title">{PROFILE.headline[lang]}</h1>
          <p className="hero-subtitle">{PROFILE.subheadline[lang]}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>{t.home.ctaProjects}</span>
              <ArrowRightIcon size={16} />
            </a>
            <a href="#archive" className="btn btn-secondary">
              <FolderIcon size={16} />
              <span>{t.home.ctaArchive}</span>
            </a>
            <a
              href="/ebook/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <span>{t.home.ctaEbook}</span>
              <ExternalLinkIcon size={15} />
            </a>
          </div>

          <div className="hero-stats" aria-label={t.home.quickStatsTitle}>
            {stats.map((item, idx) => (
              <div key={idx} className="stat-tile">
                <div className="stat-value">{item.value}</div>
                <div className="stat-label">{item.label}</div>
                <div className="stat-note">{item.note}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-showcase">
          <div className="showcase-card">
            <div className="showcase-top">
              <span className="meta-chip chip-accent">{t.badges.recovered}</span>
              <span className="meta-chip">{t.badges.synthetic}</span>
            </div>
            <p className="showcase-kicker">{t.home.featuredLabel}</p>
            <h2 className="showcase-title">{t.home.featuredTitle}</h2>
            <p className="showcase-desc">{t.home.featuredDesc}</p>

            {featuredProject?.thumbnail && (
              <div className="showcase-thumb-wrap">
                <img
                  src={featuredProject.thumbnail}
                  alt={featuredProject.title[lang]}
                  className="showcase-thumb"
                />
              </div>
            )}

            <div className="showcase-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => featuredProject && onOpenProject(featuredProject)}
              >
                <span>{t.projects.viewDetails}</span>
                <ArrowRightIcon size={15} />
              </button>
              <a href="#research" className="text-link">
                {t.nav.research}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
