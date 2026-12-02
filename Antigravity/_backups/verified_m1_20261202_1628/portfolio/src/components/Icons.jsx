import React from 'react';

export function IconSvg({ children, size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function SunIcon({ size = 17 }) {
  return (
    <IconSvg size={size}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </IconSvg>
  );
}

export function MoonIcon({ size = 17 }) {
  return (
    <IconSvg size={size}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </IconSvg>
  );
}

export function MusicIcon({ size = 17 }) {
  return (
    <IconSvg size={size}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </IconSvg>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <IconSvg size={size}>
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </IconSvg>
  );
}

export function CloseIcon({ size = 20 }) {
  return (
    <IconSvg size={size}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </IconSvg>
  );
}

export function EyeIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </IconSvg>
  );
}

export function PlayIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <polygon points="6 3 20 12 6 21 6 3" />
    </IconSvg>
  );
}

export function DownloadIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </IconSvg>
  );
}

export function ExternalLinkIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </IconSvg>
  );
}

export function CopyIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </IconSvg>
  );
}

export function CheckIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <polyline points="20 6 9 17 4 12" />
    </IconSvg>
  );
}

export function SearchIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </IconSvg>
  );
}

export function FolderIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </IconSvg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <IconSvg size={size}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </IconSvg>
  );
}

export function FileTypeIcon({ fileType, size = 20 }) {
  switch (fileType) {
    case 'image':
      return (
        <IconSvg size={size}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </IconSvg>
      );
    case 'video':
      return (
        <IconSvg size={size}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <polygon points="10 9 16 12 10 15 10 9" />
        </IconSvg>
      );
    case 'audio':
      return (
        <IconSvg size={size}>
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </IconSvg>
      );
    case 'csv':
    case 'xls':
      return (
        <IconSvg size={size}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="3" y1="15" x2="21" y2="15" />
          <line x1="9" y1="3" x2="9" y2="21" />
        </IconSvg>
      );
    case 'code':
    case 'notebook':
      return (
        <IconSvg size={size}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </IconSvg>
      );
    case 'zip':
      return (
        <IconSvg size={size}>
          <path d="M21 8v13H3V8" />
          <path d="M1 3h22v5H1z" />
          <path d="M10 12h4" />
        </IconSvg>
      );
    case 'ppt':
      return (
        <IconSvg size={size}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </IconSvg>
      );
    default:
      return (
        <IconSvg size={size}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </IconSvg>
      );
  }
}
