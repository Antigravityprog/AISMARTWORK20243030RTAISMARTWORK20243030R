import React, { useEffect, useState } from 'react';
import { getPreviewCapability, parseCsvText } from '../services/fileResourceUtils';
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon } from './Icons';

export default function FilePreviewModal({ resource, lang, t, onClose }) {
  const [textContent, setTextContent] = useState('');
  const [csvRows, setCsvRows] = useState([]);
  const [notebookCells, setNotebookCells] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [copied, setCopied] = useState(false);

  const capability = resource ? getPreviewCapability(resource) : null;

  useEffect(() => {
    if (!resource) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resource, onClose]);

  useEffect(() => {
    if (!resource || !capability?.supported) return;
    if (!['code', 'csv', 'notebook'].includes(capability.mode)) return;

    let cancelled = false;
    setLoading(true);
    setLoadError('');
    setTextContent('');
    setCsvRows([]);
    setNotebookCells([]);

    fetch(resource.url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((raw) => {
        if (cancelled) return;
        if (capability.mode === 'csv') {
          setCsvRows(parseCsvText(raw, 40));
          setTextContent(raw);
        } else if (capability.mode === 'notebook') {
          try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.cells)) {
              setNotebookCells(parsed.cells.slice(0, 30));
            } else {
              setTextContent(raw);
            }
          } catch {
            setTextContent(raw);
          }
        } else {
          setTextContent(raw);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err.message || 'Failed to load file preview');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [resource, capability?.mode, capability?.supported]);

  if (!resource || !capability) return null;

  const title = resource.title?.[lang] || resource.title?.ko || resource.filename;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(textContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {}
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="preview-modal-title">
      <div className="modal-overlay-hit" onClick={onClose} />
      <div className="modal-panel modal-panel-lg">
        <div className="modal-header">
          <div>
            <p className="modal-kicker">
              {(resource.extension || 'FILE').toUpperCase()} · {resource.filename}
            </p>
            <h2 id="preview-modal-title" className="modal-title">
              {title}
            </h2>
          </div>
          <div className="modal-header-actions">
            {resource.url && resource.downloadSupported !== false && (
              <a href={resource.url} download={resource.filename} className="btn btn-primary btn-sm">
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

        <div className="modal-body preview-modal-body">
          {capability.mode === 'image' && (
            <figure className="preview-figure">
              <img src={resource.url} alt={title} className="preview-image" />
            </figure>
          )}

          {capability.mode === 'video' && (
            <video
              src={resource.url}
              poster={resource.posterUrl || undefined}
              controls
              className="preview-video"
            >
              {lang === 'ko'
                ? '브라우저가 비디오 재생을 지원하지 않습니다.'
                : 'Your browser does not support video playback.'}
            </video>
          )}

          {capability.mode === 'audio' && (
            <div className="preview-audio-wrap">
              <audio src={resource.url} controls className="preview-audio" />
            </div>
          )}

          {capability.mode === 'pdf' && (
            <div className="preview-pdf-wrap">
              <iframe title={title} src={resource.url} className="preview-pdf-frame" />
            </div>
          )}

          {capability.mode === 'csv' && (
            <div className="preview-data-wrap">
              {loading && <p className="muted-text">Loading CSV...</p>}
              {loadError && <p className="error-text">{loadError}</p>}
              {!loading && !loadError && csvRows.length > 0 && (
                <>
                  <p className="preview-subnote">{t.resource.showingRows}</p>
                  <div className="table-scroll">
                    <table className="csv-table">
                      <thead>
                        <tr>
                          {csvRows[0].map((header, i) => (
                            <th key={i}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {csvRows.slice(1).map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}

          {capability.mode === 'code' && (
            <div className="preview-code-wrap">
              <div className="code-toolbar">
                <span>{resource.filename}</span>
                {textContent && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyCode}>
                    {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copied ? t.contact.copied : t.resource.copyCode}</span>
                  </button>
                )}
              </div>
              {loading && <p className="muted-text">Loading...</p>}
              {loadError && <p className="error-text">{loadError}</p>}
              {!loading && !loadError && (
                <pre className="code-viewer">
                  <code>{textContent}</code>
                </pre>
              )}
            </div>
          )}

          {capability.mode === 'notebook' && (
            <div className="preview-notebook-wrap">
              {loading && <p className="muted-text">Loading notebook...</p>}
              {loadError && <p className="error-text">{loadError}</p>}
              {!loading && !loadError && notebookCells.length > 0 ? (
                <div className="notebook-cells">
                  {notebookCells.map((cell, idx) => (
                    <div key={idx} className={`nb-cell nb-${cell.cell_type}`}>
                      <span className="nb-badge">{cell.cell_type}</span>
                      <pre className="nb-source">
                        <code>{Array.isArray(cell.source) ? cell.source.join('') : cell.source}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              ) : (
                !loading &&
                !loadError && (
                  <pre className="code-viewer">
                    <code>{textContent}</code>
                  </pre>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
