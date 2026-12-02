import React, { useMemo, useState } from 'react';
import FileResourceList from '../components/FileResourceList';
import { FolderIcon, SearchIcon } from '../components/Icons';

export default function ArchiveSection({ publicResources, lang, t, onPreviewResource }) {
  const [query, setQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');

  const folders = useMemo(() => {
    const unique = Array.from(new Set(publicResources.map((r) => r.folder).filter(Boolean)));
    return ['ALL', ...unique];
  }, [publicResources]);

  const fileTypes = useMemo(() => {
    const unique = Array.from(new Set(publicResources.map((r) => r.fileType).filter(Boolean)));
    return ['ALL', ...unique];
  }, [publicResources]);

  const visibleResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = publicResources.filter((r) => {
      if (selectedFolder !== 'ALL' && r.folder !== selectedFolder) return false;
      if (selectedType !== 'ALL' && r.fileType !== selectedType) return false;
      if (!q) return true;
      const titleKo = (r.title?.ko || '').toLowerCase();
      const titleEn = (r.title?.en || '').toLowerCase();
      const descKo = (r.description?.ko || '').toLowerCase();
      const descEn = (r.description?.en || '').toLowerCase();
      return (
        r.filename.toLowerCase().includes(q) ||
        titleKo.includes(q) ||
        titleEn.includes(q) ||
        descKo.includes(q) ||
        descEn.includes(q) ||
        (r.category || '').toLowerCase().includes(q)
      );
    });

    const sorted = [...filtered];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.filename.localeCompare(b.filename));
    } else if (sortBy === 'size') {
      sorted.sort((a, b) => (b.sizeBytes || 0) - (a.sizeBytes || 0));
    } else {
      sorted.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    }
    return sorted;
  }, [publicResources, query, selectedFolder, selectedType, sortBy]);

  return (
    <section id="archive" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">06 · {t.archive.sectionTitle}</span>
          <h2 className="section-title">{t.archive.sectionTitle}</h2>
          <p className="section-subtitle">{t.archive.sectionSubtitle}</p>
        </div>

        <div className="archive-notice-bar">
          <span className="meta-chip chip-public">{t.badges.publicOnly}</span>
          <p>{t.archive.publicNotice}</p>
        </div>

        <div className="archive-toolbar">
          <label className="search-input-wrap">
            <SearchIcon size={16} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.archive.searchPlaceholder}
              aria-label={t.archive.searchPlaceholder}
            />
          </label>

          <div className="toolbar-selects">
            <label className="select-wrap">
              <FolderIcon size={15} />
              <select
                value={selectedFolder}
                onChange={(e) => setSelectedFolder(e.target.value)}
                aria-label="Filter by folder"
              >
                {folders.map((folder) => (
                  <option key={folder} value={folder}>
                    {folder === 'ALL' ? t.archive.allFolders : folder}
                  </option>
                ))}
              </select>
            </label>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="toolbar-select"
              aria-label="Filter by file type"
            >
              {fileTypes.map((type) => (
                <option key={type} value={type}>
                  {type === 'ALL' ? t.archive.allTypes : type.toUpperCase()}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="toolbar-select"
              aria-label="Sort resources"
            >
              <option value="newest">{t.archive.sortNewest}</option>
              <option value="name">{t.archive.sortName}</option>
              <option value="size">{t.archive.sortSize}</option>
            </select>
          </div>
        </div>

        <FileResourceList
          resources={visibleResources}
          lang={lang}
          t={t}
          onPreview={onPreviewResource}
          emptyMessage={t.archive.emptyState}
        />
      </div>
    </section>
  );
}
