import React, { useMemo, useState } from 'react';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';

export default function ProjectsSection({
  projects,
  publicResources,
  lang,
  t,
  onSelectProject
}) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['ALL', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">02 · {t.projects.sectionTitle}</span>
          <h2 className="section-title">{t.projects.sectionTitle}</h2>
          <p className="section-subtitle">{t.projects.sectionSubtitle}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Project categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-chip ${selectedCategory === cat ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === 'ALL' ? t.projects.allCategories : cat}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state-box">
            <p>{t.projects.emptyFilter}</p>
          </div>
        ) : (
          <div className="project-grid">
            {filteredProjects.map((project) => {
              const attachedCount = publicResources.filter((r) => r.projectId === project.id).length;

              return (
                <article
                  key={project.id}
                  className={`card project-card ${project.isPlaceholder ? 'is-placeholder' : ''}`}
                >
                  <div className="project-thumb-area">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title[lang]}
                        className="project-thumb"
                      />
                    ) : (
                      <div className="project-thumb-placeholder">
                        <span>{project.category}</span>
                        <small>{project.year}</small>
                      </div>
                    )}
                  </div>

                  <div className="project-card-body">
                    <div className="project-badges">
                      <span className="meta-chip">{project.category}</span>
                      <span className={`meta-chip ${project.isPlaceholder ? 'chip-warn' : 'chip-accent'}`}>
                        {project.isPlaceholder ? t.badges.placeholder : t.badges.recovered}
                      </span>
                    </div>

                    <h3 className="project-title">{project.title[lang]}</h3>
                    <p className="project-subtitle">{project.subtitle[lang]}</p>
                    <p className="project-summary">{project.summary[lang]}</p>

                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-footer">
                      <span className="resource-count-label">
                        {lang === 'ko' ? `공개 자료 ${attachedCount}건` : `${attachedCount} public files`}
                      </span>
                      <div className="project-footer-btns">
                        {project.externalInteractiveUrl && (
                          <a
                            href={project.externalInteractiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                          >
                            <ExternalLinkIcon size={14} />
                            <span>E-Book</span>
                          </a>
                        )}
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => onSelectProject(project)}
                        >
                          <span>{t.projects.viewDetails}</span>
                          <ArrowRightIcon size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
