import React, { useMemo, useState } from 'react';
import FileResourceList from '../components/FileResourceList';
import {
  detectFileType,
  extractExtension
} from '../services/fileResourceUtils';
import {
  getSupabaseEnvStatus,
  LocalDraftStorageBoundary
} from '../services/storageBoundary';

const CATEGORY_OPTIONS = [
  'Reports & Docs',
  'Data & Scripts',
  'Visuals & Infographics',
  'Motion & Media',
  'Bundles & Templates'
];

export default function AdminWorkspace({
  resources,
  setResources,
  projects,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  t,
  onPreviewResource,
  onExitAdmin
}) {
  const [search, setSearch] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [projectFilter, setProjectFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');
  const [editingId, setEditingId] = useState(null);
  const [draftForm, setDraftForm] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  const supabaseStatus = getSupabaseEnvStatus();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = resources.filter((r) => {
      if (visibilityFilter !== 'ALL' && r.visibility !== visibilityFilter) return false;
      if (categoryFilter !== 'ALL' && r.category !== categoryFilter) return false;
      if (projectFilter !== 'ALL' && r.projectId !== projectFilter) return false;
      if (!q) return true;
      return (
        r.filename.toLowerCase().includes(q) ||
        (r.title?.ko || '').toLowerCase().includes(q) ||
        (r.title?.en || '').toLowerCase().includes(q) ||
        (r.folder || '').toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === 'name') sorted.sort((a, b) => a.filename.localeCompare(b.filename));
    else if (sortBy === 'size') sorted.sort((a, b) => (b.sizeBytes || 0) - (a.sizeBytes || 0));
    else sorted.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    return sorted;
  }, [resources, search, visibilityFilter, categoryFilter, projectFilter, sortBy]);

  const handleUploadFiles = (event) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const today = new Date().toISOString().slice(0, 10);
    const created = files.map((file) => {
      const localFile = LocalDraftStorageBoundary.createLocalDraftFile(file);
      const ext = extractExtension(file.name);
      return {
        id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: {
          ko: file.name,
          en: file.name
        },
        filename: file.name,
        extension: ext || 'bin',
        fileType: detectFileType(file.name),
        sizeBytes: file.size,
        description: {
          ko: '[로컬 초안] 브라우저 세션에만 임시 보관됩니다 (온라인 영구 저장 아님).',
          en: '[Local Draft] Stored in current browser session only (not persisted online).'
        },
        updatedAt: today,
        category: 'Reports & Docs',
        folder: 'Uploaded Drafts',
        subfolder: 'Local Session',
        projectId: projects[0]?.id || '',
        downloadSupported: true,
        url: localFile.url,
        visibility: 'private',
        sourceOrigin: 'admin-local-draft'
      };
    });

    setResources((prev) => [...created, ...prev]);
    setStatusMsg(
      lang === 'ko'
        ? `${created.length}개 파일이 로컬 비공개(private) 초안으로 추가되었습니다. 온라인 저장소는 아직 연결되지 않았습니다.`
        : `Added ${created.length} file(s) as local private draft(s). Not persisted online.`
    );
    event.target.value = '';
  };

  const handleReplaceFile = (resourceId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const localFile = LocalDraftStorageBoundary.createLocalDraftFile(file);
    const ext = extractExtension(file.name);
    const today = new Date().toISOString().slice(0, 10);

    setResources((prev) =>
      prev.map((item) => {
        if (item.id !== resourceId) return item;
        LocalDraftStorageBoundary.revokeLocalDraftUrl(item.url);
        return {
          ...item,
          filename: file.name,
          extension: ext || item.extension,
          fileType: detectFileType(file.name),
          sizeBytes: file.size,
          updatedAt: today,
          url: localFile.url,
          downloadSupported: true,
          sourceOrigin: 'admin-local-draft'
        };
      })
    );
    setStatusMsg(
      lang === 'ko'
        ? `파일이 로컬 세션에서 '${file.name}'(으)로 교체되었습니다.`
        : `Replaced local file with '${file.name}'.`
    );
    event.target.value = '';
  };

  const handleDelete = (resourceId) => {
    setResources((prev) => {
      const target = prev.find((r) => r.id === resourceId);
      if (target) LocalDraftStorageBoundary.revokeLocalDraftUrl(target.url);
      return prev.filter((r) => r.id !== resourceId);
    });
    if (editingId === resourceId) {
      setEditingId(null);
      setDraftForm(null);
    }
  };

  const handleStartEdit = (resource) => {
    setEditingId(resource.id);
    setDraftForm({
      titleKo: resource.title?.ko || '',
      titleEn: resource.title?.en || '',
      descKo: resource.description?.ko || '',
      descEn: resource.description?.en || '',
      category: resource.category || CATEGORY_OPTIONS[0],
      folder: resource.folder || '',
      subfolder: resource.subfolder || '',
      projectId: resource.projectId || '',
      visibility: resource.visibility || 'private',
      downloadSupported: resource.downloadSupported !== false
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingId || !draftForm) return;
    setResources((prev) =>
      prev.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: { ko: draftForm.titleKo, en: draftForm.titleEn },
              description: { ko: draftForm.descKo, en: draftForm.descEn },
              category: draftForm.category,
              folder: draftForm.folder,
              subfolder: draftForm.subfolder,
              projectId: draftForm.projectId,
              visibility: draftForm.visibility,
              downloadSupported: draftForm.downloadSupported
            }
          : item
      )
    );
    setEditingId(null);
    setDraftForm(null);
    setStatusMsg(
      lang === 'ko'
        ? '메타데이터가 현재 브라우저 상태에 반영되었습니다.'
        : 'Metadata updated in current browser state.'
    );
  };

  const handleExportManifest = () => {
    const clean = resources.map((r) => ({
      ...r,
      url: r.url && r.url.startsWith('blob:') ? null : r.url
    }));
    const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-resources-manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-shell">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand-link">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-text">ADMIN PREPARATION · ISOLATED BOUNDARY</span>
          </div>
          <div className="header-controls">
            <button type="button" className="control-pill" onClick={onToggleLang}>
              {t.controls.langToggle}
            </button>
            <button type="button" className="control-pill" onClick={onToggleTheme}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onExitAdmin}>
              {lang === 'ko' ? '공개 사이트로 돌아가기' : 'Back to Public Site'}
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        <div className="admin-warning-banner" role="alert">
          <h1>
            {lang === 'ko'
              ? '관리자 파일 관리 준비 워크스페이스 (M1 Local Boundary)'
              : 'Admin File Management Preparation (M1 Local Boundary)'}
          </h1>
          <p>
            {lang === 'ko'
              ? '정적 React/Vite 프론트엔드 단독 환경은 온라인 영구 파일 저장소 및 실제 인증을 제공하지 않습니다. 이곳의 업로드·수정은 로컬 세션 미리보기용이며, 실제 온라인 저장 및 접근 제어는 M2 이후 Supabase Auth + Supabase Storage(RLS) 연결이 필요합니다.'
              : 'This static React/Vite frontend does NOT provide permanent online storage or real authentication. Uploads and edits here are local browser-session drafts only. Real persistence and private access control require Supabase Auth + Storage RLS in M2+.'}
          </p>
          <div className="boundary-pills">
            <span className="meta-chip chip-warn">Auth: Not Connected (No Fake Login)</span>
            <span className="meta-chip">
              Storage Mode: {supabaseStatus.mode}
            </span>
          </div>
        </div>

        {statusMsg && (
          <div className="admin-status-toast" role="status">
            <span>{statusMsg}</span>
            <button type="button" onClick={() => setStatusMsg('')}>
              {t.resource.close}
            </button>
          </div>
        )}

        <section className="card editorial-card admin-upload-panel">
          <div className="admin-upload-row">
            <div>
              <h2>{lang === 'ko' ? '로컬 드래프트 파일 추가' : 'Add Local Draft Files'}</h2>
              <p className="hint-note">
                {lang === 'ko'
                  ? '새로 추가되는 파일은 기본 비공개(private) 상태로 등록됩니다.'
                  : 'Newly added local files default to private visibility.'}
              </p>
            </div>
            <div className="admin-top-actions">
              <label className="btn btn-primary">
                <span>{lang === 'ko' ? '파일 선택 (로컬 테스트)' : 'Select Files (Local Test)'}</span>
                <input type="file" multiple onChange={handleUploadFiles} hidden />
              </label>
              <button type="button" className="btn btn-secondary" onClick={handleExportManifest}>
                {lang === 'ko' ? 'JSON 매니페스트 내보내기' : 'Export Manifest JSON'}
              </button>
            </div>
          </div>

          <div className="archive-toolbar">
            <input
              type="search"
              className="admin-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.archive.searchPlaceholder}
            />
            <select
              className="toolbar-select"
              value={visibilityFilter}
              onChange={(e) => setVisibilityFilter(e.target.value)}
            >
              <option value="ALL">All Visibility</option>
              <option value="public">Public Only</option>
              <option value="private">Private Only</option>
            </select>
            <select
              className="toolbar-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="ALL">All Categories</option>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              className="toolbar-select"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
            >
              <option value="ALL">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title[lang]}
                </option>
              ))}
            </select>
            <select
              className="toolbar-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">{t.archive.sortNewest}</option>
              <option value="name">{t.archive.sortName}</option>
              <option value="size">{t.archive.sortSize}</option>
            </select>
          </div>
        </section>

        {editingId && draftForm && (
          <form className="card editorial-card admin-edit-form" onSubmit={handleSaveEdit}>
            <h2>{lang === 'ko' ? '자료 메타데이터 편집' : 'Edit Resource Metadata'}</h2>
            <div className="detail-two-col">
              <label className="form-field">
                <span>Title (KO)</span>
                <input
                  type="text"
                  value={draftForm.titleKo}
                  onChange={(e) => setDraftForm({ ...draftForm, titleKo: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Title (EN)</span>
                <input
                  type="text"
                  value={draftForm.titleEn}
                  onChange={(e) => setDraftForm({ ...draftForm, titleEn: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Description (KO)</span>
                <textarea
                  rows={2}
                  value={draftForm.descKo}
                  onChange={(e) => setDraftForm({ ...draftForm, descKo: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Description (EN)</span>
                <textarea
                  rows={2}
                  value={draftForm.descEn}
                  onChange={(e) => setDraftForm({ ...draftForm, descEn: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Category</span>
                <select
                  value={draftForm.category}
                  onChange={(e) => setDraftForm({ ...draftForm, category: e.target.value })}
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                <span>Linked Project</span>
                <select
                  value={draftForm.projectId}
                  onChange={(e) => setDraftForm({ ...draftForm, projectId: e.target.value })}
                >
                  <option value="">None</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                <span>Folder</span>
                <input
                  type="text"
                  value={draftForm.folder}
                  onChange={(e) => setDraftForm({ ...draftForm, folder: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Subfolder</span>
                <input
                  type="text"
                  value={draftForm.subfolder}
                  onChange={(e) => setDraftForm({ ...draftForm, subfolder: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Visibility</span>
                <select
                  value={draftForm.visibility}
                  onChange={(e) => setDraftForm({ ...draftForm, visibility: e.target.value })}
                >
                  <option value="public">Public (Visible on public pages)</option>
                  <option value="private">Private (Hidden from public pages)</option>
                </select>
              </label>
              <label className="form-checkbox">
                <input
                  type="checkbox"
                  checked={draftForm.downloadSupported}
                  onChange={(e) =>
                    setDraftForm({ ...draftForm, downloadSupported: e.target.checked })
                  }
                />
                <span>Allow download action</span>
              </label>
            </div>
            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                {lang === 'ko' ? '저장' : 'Save Changes'}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setEditingId(null);
                  setDraftForm(null);
                }}
              >
                {t.resource.close}
              </button>
            </div>
          </form>
        )}

        <FileResourceList
          resources={filtered}
          lang={lang}
          t={t}
          onPreview={onPreviewResource}
          emptyMessage="No matching resources."
          adminContext
          renderAdminActions={(res) => (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleStartEdit(res)}
              >
                {lang === 'ko' ? '메타데이터 수정' : 'Edit Metadata'}
              </button>
              <label className="btn btn-ghost btn-sm">
                <span>{lang === 'ko' ? '파일 교체' : 'Replace File'}</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) => handleReplaceFile(res.id, e)}
                />
              </label>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(res.id)}
              >
                {lang === 'ko' ? '삭제' : 'Delete'}
              </button>
            </>
          )}
        />
      </main>
    </div>
  );
}
