import React, { useEffect } from 'react';
import { CloseIcon, DownloadIcon } from './Icons';

export default function LightboxModal({ item, lang, t, onClose, onPrev, onNext, hasMultiple }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev();
      if (hasMultiple && e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, hasMultiple, onClose, onPrev, onNext]);

  if (!item) return null;

  const title = item.title?.[lang] || item.title?.ko || item.filename;
  const desc = item.description?.[lang] || item.description?.ko || '';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div className="modal-overlay-hit" onClick={onClose} />
      <div className="modal-panel modal-panel-lg">
        <div className="modal-header">
          <div>
            <p className="modal-kicker">{item.filename}</p>
            <h2 id="lightbox-title" className="modal-title">
              {title}
            </h2>
          </div>
          <div className="modal-header-actions">
            {item.url && (
              <a href={item.url} download={item.filename} className="btn btn-primary btn-sm">
                <DownloadIcon size={15} />
                <span>{t.resource.download}</span>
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

        <div className="modal-body lightbox-body">
          <img src={item.url} alt={title} className="preview-image" />
          {desc && <p className="lightbox-caption">{desc}</p>}
          {hasMultiple && (
            <div className="lightbox-nav">
              <button type="button" className="btn btn-secondary btn-sm" onClick={onPrev}>
                {lang === 'ko' ? '이전' : 'Previous'}
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onNext}>
                {lang === 'ko' ? '다음' : 'Next'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
