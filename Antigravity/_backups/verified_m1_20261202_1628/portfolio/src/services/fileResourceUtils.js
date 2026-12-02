/**
 * File Resource Utilities & Honest Preview Capability Matrix
 */

const IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg']);
const VIDEO_EXTS = new Set(['mp4', 'webm', 'mov']);
const AUDIO_EXTS = new Set(['mp3', 'wav', 'ogg', 'm4a']);
const CODE_EXTS = new Set([
  'py', 'js', 'jsx', 'ts', 'tsx', 'css', 'html', 'txt', 'md', 'json', 'r', 'sql', 'yml', 'yaml'
]);
const PPT_EXTS = new Set(['ppt', 'pptx']);
const DOC_EXTS = new Set(['doc', 'docx']);
const XLS_EXTS = new Set(['xls', 'xlsx']);
const ARCHIVE_EXTS = new Set(['zip', 'tar', 'gz', '7z', 'rar']);

/**
 * Derive normalized fileType from filename/extension.
 */
export function detectFileType(filename = '') {
  const ext = extractExtension(filename);
  if (ext === 'pdf') return 'pdf';
  if (PPT_EXTS.has(ext)) return 'ppt';
  if (DOC_EXTS.has(ext)) return 'doc';
  if (XLS_EXTS.has(ext)) return 'xls';
  if (ext === 'csv') return 'csv';
  if (IMAGE_EXTS.has(ext)) return 'image';
  if (VIDEO_EXTS.has(ext)) return 'video';
  if (AUDIO_EXTS.has(ext)) return 'audio';
  if (ARCHIVE_EXTS.has(ext)) return 'zip';
  if (ext === 'ipynb') return 'notebook';
  if (CODE_EXTS.has(ext)) return 'code';
  return 'other';
}

export function extractExtension(filename = '') {
  const parts = String(filename).split('.');
  if (parts.length < 2) return '';
  return parts.pop().toLowerCase().trim();
}

/**
 * Strict visibility filter for all public surfaces.
 */
export function getPublicResources(resources = []) {
  return resources.filter((item) => item && item.visibility === 'public');
}

/**
 * Determine whether browser preview is genuinely supported for a resource.
 * Never claims preview availability when url is missing or format requires local app.
 */
export function getPreviewCapability(resource) {
  if (!resource || !resource.url) {
    return {
      supported: false,
      mode: 'none',
      actionType: 'none',
      reason: {
        ko: '연결된 파일이 아직 업로드되지 않았습니다.',
        en: 'No file binary has been uploaded yet.'
      }
    };
  }

  const ext = (resource.extension || extractExtension(resource.filename)).toLowerCase();
  const type = resource.fileType || detectFileType(resource.filename);

  if (type === 'image' || IMAGE_EXTS.has(ext)) {
    return { supported: true, mode: 'image', actionType: 'preview' };
  }
  if (type === 'video' || VIDEO_EXTS.has(ext)) {
    return { supported: true, mode: 'video', actionType: 'play' };
  }
  if (type === 'audio' || AUDIO_EXTS.has(ext)) {
    return { supported: true, mode: 'audio', actionType: 'play' };
  }
  if (type === 'pdf' || ext === 'pdf') {
    return { supported: true, mode: 'pdf', actionType: 'preview' };
  }
  if (type === 'csv' || ext === 'csv') {
    return { supported: true, mode: 'csv', actionType: 'preview' };
  }
  if (type === 'notebook' || ext === 'ipynb') {
    return { supported: true, mode: 'notebook', actionType: 'preview' };
  }
  if (type === 'code' || CODE_EXTS.has(ext)) {
    return { supported: true, mode: 'code', actionType: 'preview' };
  }

  if (type === 'ppt' || PPT_EXTS.has(ext)) {
    return {
      supported: false,
      mode: 'none',
      actionType: 'download-only',
      reason: {
        ko: 'PPT/PPTX 프레젠테이션은 정적 브라우저 뷰어를 지원하지 않아 다운로드 후 열어야 합니다.',
        en: 'PPT/PPTX presentations require downloading to view locally.'
      }
    };
  }

  if (type === 'doc' || DOC_EXTS.has(ext)) {
    return {
      supported: false,
      mode: 'none',
      actionType: 'download-only',
      reason: {
        ko: 'DOC/DOCX 문서는 브라우저 직접 미리보기를 지원하지 않으므로 다운로드해 확인하세요.',
        en: 'DOC/DOCX documents are download-only in this static environment.'
      }
    };
  }

  if (type === 'xls' || XLS_EXTS.has(ext)) {
    return {
      supported: false,
      mode: 'none',
      actionType: 'download-only',
      reason: {
        ko: 'XLS/XLSX 스프레드시트는 다운로드 후 Excel 등에서 확인해야 합니다. (CSV는 브라우저 미리보기 지원)',
        en: 'XLS/XLSX spreadsheets require downloading (CSV files support in-browser table preview).'
      }
    };
  }

  if (type === 'zip' || ARCHIVE_EXTS.has(ext)) {
    return {
      supported: false,
      mode: 'none',
      actionType: 'download-only',
      reason: {
        ko: 'ZIP 압축 아카이브는 다운로드 후 압축을 해제하여 사용하세요.',
        en: 'ZIP/archive bundles must be downloaded and extracted locally.'
      }
    };
  }

  return {
    supported: false,
    mode: 'none',
    actionType: 'download-only',
    reason: {
      ko: '이 파일 형식은 브라우저 직접 미리보기를 지원하지 않습니다. 다운로드하여 확인하세요.',
      en: 'This file format does not support direct browser preview. Download to open locally.'
    }
  };
}

export function formatFileSize(bytes, lang = 'ko') {
  if (typeof bytes !== 'number' || Number.isNaN(bytes) || bytes < 0) {
    return lang === 'ko' ? '크기 정보 없음' : 'Size unknown';
  }
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

/**
 * Lightweight RFC-4180-tolerant CSV parser for preview tables.
 */
export function parseCsvText(rawText, maxRows = 50) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < rawText.length; i += 1) {
    const ch = rawText[i];
    const next = rawText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }

    if (rows.length >= maxRows + 1) break;
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell !== ''));
}
