import React from 'react';
import FileResourceCard from './FileResourceCard';

export default function FileResourceList({
  resources,
  lang,
  t,
  onPreview,
  emptyMessage,
  adminContext = false,
  renderAdminActions = null
}) {
  if (!resources || resources.length === 0) {
    return (
      <div className="empty-state-box" role="status">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="resource-grid">
      {resources.map((resource) => (
        <FileResourceCard
          key={resource.id}
          resource={resource}
          lang={lang}
          t={t}
          onPreview={onPreview}
          adminContext={adminContext}
          adminActions={renderAdminActions ? renderAdminActions(resource) : null}
        />
      ))}
    </div>
  );
}
