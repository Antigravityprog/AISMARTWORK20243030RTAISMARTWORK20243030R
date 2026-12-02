import React, { useMemo, useState } from 'react';

export default function GallerySection({ imageResources, lang, t, onOpenLightbox }) {
  const [filter, setFilter] = useState('ALL');

  const filteredImages = useMemo(() => {
    if (filter === 'CHARTS') {
      return imageResources.filter((r) => r.subfolder === 'Charts');
    }
    if (filter === 'INFOGRAPHIC') {
      return imageResources.filter((r) => r.subfolder === 'Infographics');
    }
    if (filter === 'POSTER') {
      return imageResources.filter((r) => r.subfolder === 'Video');
    }
    return imageResources;
  }, [imageResources, filter]);

  const filterTabs = [
    { key: 'ALL', label: t.gallery.allFilter },
    { key: 'CHARTS', label: t.gallery.chartsFilter },
    { key: 'INFOGRAPHIC', label: t.gallery.infographicFilter },
    { key: 'POSTER', label: t.gallery.videoStillFilter }
  ];

  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">05 · {t.gallery.sectionTitle}</span>
          <h2 className="section-title">{t.gallery.sectionTitle}</h2>
          <p className="section-subtitle">{t.gallery.sectionSubtitle}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Gallery filter">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              className={`filter-chip ${filter === tab.key ? 'is-active' : ''}`}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredImages.length === 0 ? (
          <div className="empty-state-box">
            <p>{t.gallery.emptyState}</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {filteredImages.map((img, index) => {
              const title = img.title?.[lang] || img.title?.ko || img.filename;
              return (
                <button
                  key={img.id}
                  type="button"
                  className="card gallery-card"
                  onClick={() => onOpenLightbox(filteredImages, index)}
                >
                  <div className="gallery-img-wrap">
                    <img src={img.url} alt={title} loading="lazy" className="gallery-img" />
                  </div>
                  <div className="gallery-card-meta">
                    <span className="meta-chip">{img.subfolder || img.category}</span>
                    <h3>{title}</h3>
                    <small>{t.gallery.zoomHint}</small>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
