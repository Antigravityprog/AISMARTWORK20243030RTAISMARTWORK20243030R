import React from 'react';
import FileResourceList from '../components/FileResourceList';

export default function ResearchSection({
  project,
  researchResources,
  lang,
  t,
  onPreviewResource
}) {
  return (
    <section id="research" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">03 · {t.research.sectionTitle}</span>
          <h2 className="section-title">{t.research.sectionTitle}</h2>
          <p className="section-subtitle">{t.research.sectionSubtitle}</p>
        </div>

        <div className="research-grid">
          <article className="card editorial-card">
            <div className="card-head-row">
              <h3>{t.research.questionTitle}</h3>
              <span className="meta-chip chip-accent">{t.badges.synthetic}</span>
            </div>
            <p className="lead-p">{t.research.questionBody}</p>

            <h4 className="subhead">{t.research.dataScopeTitle}</h4>
            <ul className="clean-list">
              {t.research.dataScopeItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="card editorial-card">
            <h3>{t.research.metricsTitle}</h3>
            <div className="findings-grid">
              {project.findings.map((f, idx) => (
                <div key={idx} className="finding-card">
                  <div className="finding-value">{f.value}</div>
                  <div className="finding-label">{f.label[lang]}</div>
                </div>
              ))}
            </div>

            <h4 className="subhead">{t.research.limitationsTitle}</h4>
            <ul className="clean-list">
              {project.limitations.map((lim, idx) => (
                <li key={idx}>{lim[lang]}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="research-resources-block">
          <div className="block-head-row">
            <h3>{t.research.resourcesTitle}</h3>
            <span className="meta-chip">{t.badges.publicOnly}</span>
          </div>
          <FileResourceList
            resources={researchResources}
            lang={lang}
            t={t}
            onPreview={onPreviewResource}
            emptyMessage={
              lang === 'ko'
                ? '표시할 공개 연구 자료가 없습니다.'
                : 'No public research resources available.'
            }
          />
        </div>

        <div className="card editorial-card placeholder-banner">
          <div>
            <span className="meta-chip chip-warn">{t.badges.placeholder}</span>
            <h3>{t.research.upcomingTitle}</h3>
            <p>{t.research.upcomingDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
