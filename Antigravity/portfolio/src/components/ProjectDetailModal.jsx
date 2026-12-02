import React, { useEffect } from 'react';
import FileResourceList from './FileResourceList';
import { CloseIcon, ExternalLinkIcon } from './Icons';

export default function ProjectDetailModal({
  project,
  resources,
  lang,
  t,
  onClose,
  onPreviewResource
}) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const title = project.title?.[lang] || project.title?.ko;
  const subtitle = project.subtitle?.[lang] || project.subtitle?.ko;
  const problem = project.problem?.[lang] || project.problem?.ko;
  const method = project.method?.[lang] || project.method?.ko;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className="modal-overlay-hit" onClick={onClose} />
      <div className="modal-panel modal-panel-xl">
        <div className="modal-header">
          <div>
            <div className="modal-badges">
              <span className="meta-chip">{project.category}</span>
              <span className="meta-chip">{project.year}</span>
              <span className={`meta-chip ${project.isPlaceholder ? 'chip-warn' : 'chip-accent'}`}>
                {project.isPlaceholder ? t.badges.placeholder : t.badges.recovered}
              </span>
            </div>
            <h2 id="project-modal-title" className="modal-title">
              {title}
            </h2>
            <p className="modal-subtitle">{subtitle}</p>
          </div>
          <div className="modal-header-actions">
            {project.externalInteractiveUrl && (
              <a
                href={project.externalInteractiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLinkIcon size={15} />
                <span>{t.projects.openEbook}</span>
              </a>
            )}
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label={t.resource.close}
            >
              <CloseIcon size={19} />
            </button>
          </div>
        </div>

        <div className="modal-body project-modal-body">
          <div className="detail-two-col">
            <section className="detail-block">
              <h3>{t.projects.modalProblem}</h3>
              <p>{problem}</p>
            </section>
            <section className="detail-block">
              <h3>{t.projects.modalMethod}</h3>
              <p>{method}</p>
            </section>
          </div>

          {project.findings && project.findings.length > 0 && (
            <section className="detail-block">
              <h3>{t.projects.modalFindings}</h3>
              <div className="findings-grid">
                {project.findings.map((item, idx) => (
                  <div key={idx} className="finding-card">
                    <div className="finding-value">{item.value}</div>
                    <div className="finding-label">{item.label?.[lang] || item.label?.ko}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {project.limitations && project.limitations.length > 0 && (
            <section className="detail-block">
              <h3>{t.projects.modalLimitations}</h3>
              <ul className="clean-list">
                {project.limitations.map((lim, idx) => (
                  <li key={idx}>{lim?.[lang] || lim?.ko}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="detail-block">
            <h3>{t.projects.modalResources}</h3>
            <FileResourceList
              resources={resources}
              lang={lang}
              t={t}
              onPreview={onPreviewResource}
              emptyMessage={
                lang === 'ko'
                  ? '이 프로젝트에 연결된 공개 파일이 아직 없습니다.'
                  : 'No public resources are attached to this project slot yet.'
              }
            />
          </section>
        </div>
      </div>
    </div>
  );
}
