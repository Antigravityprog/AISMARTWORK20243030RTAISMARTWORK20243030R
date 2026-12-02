import React from 'react';
import { PROFILE } from '../data/profile';

export default function AboutSection({ lang, t }) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">01 · {t.about.sectionTitle}</span>
          <h2 className="section-title">{t.about.sectionTitle}</h2>
          <p className="section-subtitle">{t.about.sectionSubtitle}</p>
        </div>

        <div className="about-grid">
          <div className="card editorial-card">
            <div className="card-head-row">
              <h3>{t.about.identityLabel}</h3>
              <span className="meta-chip chip-warn">{t.badges.placeholder}</span>
            </div>

            <dl className="identity-list">
              <div>
                <dt>{t.about.nameLabel}</dt>
                <dd>{PROFILE.name[lang]}</dd>
              </div>
              <div>
                <dt>{t.about.idLabel}</dt>
                <dd>{PROFILE.studentId.value}</dd>
              </div>
              <div>
                <dt>{t.about.affiliationLabel}</dt>
                <dd>{PROFILE.affiliation[lang]}</dd>
              </div>
            </dl>

            <div className="bio-box">
              <h4>{t.about.bioLabel}</h4>
              <p>{PROFILE.bio[lang]}</p>
              <p className="hint-note">{t.about.placeholderHint}</p>
            </div>
          </div>

          <div className="about-right-stack">
            <div className="card editorial-card">
              <h3>{t.about.focusLabel}</h3>
              <div className="focus-list">
                {PROFILE.focusAreas.map((area) => (
                  <div key={area.id} className="focus-item">
                    <h4>{area.title[lang]}</h4>
                    <p>{area.desc[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card editorial-card">
              <h3>{t.about.toolsLabel}</h3>
              <ul className="tool-pills">
                {PROFILE.tools.map((tool, i) => (
                  <li key={i} className="tool-pill">
                    <span>{tool.label}</span>
                    <small>{tool.verifiedFrom}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="card editorial-card timeline-card">
          <h3>{t.about.timelineLabel}</h3>
          <div className="timeline-list">
            {PROFILE.timeline.map((item, idx) => (
              <div key={idx} className={`timeline-item ${item.isPlaceholder ? 'is-placeholder' : ''}`}>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-content">
                  <div className="timeline-head">
                    <h4>{item.title[lang]}</h4>
                    {item.isPlaceholder && (
                      <span className="meta-chip chip-warn">{t.badges.placeholder}</span>
                    )}
                  </div>
                  <p>{item.detail[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
