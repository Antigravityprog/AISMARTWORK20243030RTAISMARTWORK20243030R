import React from 'react';
import { formatFileSize, getPreviewCapability } from '../services/fileResourceUtils';
import { DownloadIcon, EyeIcon, FileTypeIcon, FolderIcon, PlayIcon } from './Icons';

export default function FileResourceCard({
  resource,
  lang,
  t,
  onPreview,
  adminContext = false,
  adminActions = null
}) {
  const capability = getPreviewCapability(resource);
  const title = resource.title?.[lang] || resource.title?.ko || resource.title?.en || resource.filename;
  const desc = resource.description?.[lang] || resource.description?.ko || resource.description?.en || '';
  const sizeLabel = formatFileSize(resource.sizeBytes, lang);
  const dateLabel = resource.updatedAt || t.resource.dateUnknown;
  const extBadge = (resource.extension || 'file').toUpperCase();
  const hasFile = Boolean(resource.url);
  const canDownload = Boolean(hasFile && resource.downloadSupported !== false);

  return (
    <article className={`resource-card ${!hasFile ? 'is-unavailable' : ''}`}>
      <div className="resource-card-head">
        <div className={`resource-icon-box type-${resource.fileType || 'other'}`}>
          <FileTypeIcon fileType={resource.fileType} size={20} />
        </div>
        <div className="resource-meta-top">
          <span className="ext-badge">{extBadge}</span>
          <span className="meta-chip">{resource.category}</span>
          {resource.sourceOrigin === 'recovered' && (
            <span className="meta-chip chip-accent">Recovered</span>
          )}
          {resource.sourceOrigin === 'reconstructed' && (
            <span className="meta-chip chip-warn">
              {lang === 'ko' ? '파생 요약 (원본 아님)' : 'Derived Summary'}
            </span>
          )}
          {adminContext && (
            <span
              className={`meta-chip ${
                resource.visibility === 'public' ? 'chip-public' : 'chip-private'
              }`}
            >
              {resource.visibility === 'public'
                ? t.resource.visibilityPublic
                : t.resource.visibilityPrivate}
            </span>
          )}
        </div>
      </div>

      <div className="resource-body">
        <h3 className="resource-title">{title}</h3>
        <p className="resource-filename" title={resource.filename}>
          <code>{resource.filename}</code>
        </p>
        {desc && <p className="resource-desc">{desc}</p>}
      </div>

      <dl className="resource-facts">
        <div>
          <dt>{lang === 'ko' ? '크기' : 'Size'}</dt>
          <dd>{sizeLabel}</dd>
        </div>
        <div>
          <dt>{lang === 'ko' ? '일자' : 'Updated'}</dt>
          <dd>{dateLabel}</dd>
        </div>
        {resource.folder && (
          <div>
            <dt>{lang === 'ko' ? '폴더' : 'Folder'}</dt>
            <dd className="folder-dd">
              <FolderIcon size={13} />
              <span>
                {resource.folder}
                {resource.subfolder ? ` / ${resource.subfolder}` : ''}
              </span>
            </dd>
          </div>
        )}
      </dl>

      {!capability.supported && capability.reason && (
        <p className="resource-notice">{capability.reason[lang] || capability.reason.en}</p>
      )}

      <div className="resource-actions">
        {capability.supported && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onPreview(resource, capability)}
          >
            {capability.actionType === 'play' ? <PlayIcon size={15} /> : <EyeIcon size={15} />}
            <span>{capability.actionType === 'play' ? t.resource.play : t.resource.preview}</span>
          </button>
        )}

        {canDownload && (
          <a
            href={resource.url}
            download={resource.filename}
            className="btn btn-primary btn-sm"
          >
            <DownloadIcon size={15} />
            <span>{t.resource.download}</span>
          </a>
        )}
      </div>

      {adminContext && adminActions && <div className="resource-admin-bar">{adminActions}</div>}
    </article>
  );
}
