import React from 'react';

/**
 * Upstream 36 creative/studio icons (`icons.js`) + 16 admin/console delta icons (`icons.ext.js`).
 * Unified 24×24 viewBox, 1.7px stroke, rounded caps/joins, `currentColor` inheritance.
 */
export type OgIconName =
  // Upstream (36)
  | 'video'
  | 'image'
  | 'template'
  | 'palette'
  | 'sliders'
  | 'brush'
  | 'eraser'
  | 'undo'
  | 'trash'
  | 'attach'
  | 'sparkles'
  | 'arrowUp'
  | 'arrowDown'
  | 'arrowLeft'
  | 'chevronDown'
  | 'edit'
  | 'film'
  | 'download'
  | 'copy'
  | 'refresh'
  | 'plus'
  | 'close'
  | 'check'
  | 'search'
  | 'chart'
  | 'folder'
  | 'bolt'
  | 'cloud'
  | 'user'
  | 'grid'
  | 'history'
  | 'play'
  | 'logout'
  | 'layers'
  | 'wand'
  | 'clock'
  // Admin & Console Delta (16)
  | 'settings'
  | 'building'
  | 'shield'
  | 'shieldCheck'
  | 'shieldAlert'
  | 'panelLeft'
  | 'panelLeftClose'
  | 'bell'
  | 'database'
  | 'cpu'
  | 'terminal'
  | 'leaf'
  | 'eye'
  | 'eyeOff'
  | 'upload'
  | 'alertTriangle';

export type OgIconSize = 'xs' | 'sm' | 'default' | 'md' | 'lg';

export interface OgIconProps extends React.SVGProps<SVGSVGElement> {
  name: OgIconName;
  size?: OgIconSize;
}

const SIZE_PX: Record<OgIconSize, number> = {
  xs: 13,
  sm: 14,
  default: 16,
  md: 18,
  lg: 20,
};

function renderIconGeometry(name: OgIconName): React.ReactNode {
  switch (name) {
    // ── Upstream 36 ─────────────────────────────────────────────────────
    case 'video':
      return (
        <>
          <rect x="3" y="5" width="13" height="14" rx="2.5" />
          <path d="M16 10l5-3v10l-5-3v-4z" />
        </>
      );
    case 'image':
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 15.5l-4.5-4.5a1.6 1.6 0 0 0-2.3 0L6 19" />
        </>
      );
    case 'template':
      return (
        <>
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="5" rx="1.8" />
          <rect x="13" y="10" width="8" height="11" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
        </>
      );
    case 'palette':
      return (
        <>
          <path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5h-.5a2 2 0 0 1-2-2 2 2 0 0 1 2-2h3a5 5 0 0 0 5-5 4 4 0 0 0-4-4h-5z" />
          <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none" />
        </>
      );
    case 'sliders':
      return (
        <>
          <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </>
      );
    case 'brush':
      return (
        <>
          <path d="M18.4 3.6a2.1 2.1 0 0 1 3 3L11 17l-4 1 1-4L18.4 3.6z" />
          <path d="M15.5 6.5l2 2" />
        </>
      );
    case 'eraser':
      return (
        <>
          <path d="M7 20h14" />
          <path d="M16.5 4.5l3 3a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-1.4.6H7.2a2 2 0 0 1-1.4-.6l-2.3-2.3a2 2 0 0 1 0-2.8l7.2-7.2a2 2 0 0 1 2.8 0z" />
        </>
      );
    case 'undo':
      return (
        <>
          <path d="M9 14L4 9l5-5" />
          <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
        </>
      );
    case 'trash':
      return (
        <>
          <path d="M3 6h18" />
          <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6M14 11v6" />
        </>
      );
    case 'attach':
      return (
        <path d="M21.4 11.1l-8.8 8.8a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.1-8.1" />
      );
    case 'sparkles':
      return (
        <>
          <path d="M12 3l1.7 4.6a2 2 0 0 0 1.2 1.2L19.5 10.5l-4.6 1.7a2 2 0 0 0-1.2 1.2L12 18l-1.7-4.6a2 2 0 0 0-1.2-1.2L4.5 10.5l4.6-1.7a2 2 0 0 0 1.2-1.2L12 3z" />
          <path d="M18.5 3.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6z" />
        </>
      );
    case 'arrowUp':
      return (
        <>
          <path d="M12 19V5" />
          <path d="M6 11l6-6 6 6" />
        </>
      );
    case 'arrowDown':
      return (
        <>
          <path d="M12 5v14" />
          <path d="M6 13l6 6 6-6" />
        </>
      );
    case 'arrowLeft':
      return (
        <>
          <path d="M19 12H5" />
          <path d="M11 6l-6 6 6 6" />
        </>
      );
    case 'chevronDown':
      return <path d="M6 9l6 6 6-6" />;
    case 'edit':
      return (
        <>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </>
      );
    case 'film':
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4" />
        </>
      );
    case 'download':
      return (
        <>
          <path d="M12 3v12" />
          <path d="M7 10l5 5 5-5" />
          <path d="M4 19h16" />
        </>
      );
    case 'copy':
      return (
        <>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </>
      );
    case 'refresh':
      return (
        <>
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
        </>
      );
    case 'plus':
      return <path d="M12 5v14M5 12h14" />;
    case 'close':
      return <path d="M18 6L6 18M6 6l12 12" />;
    case 'check':
      return <path d="M5 12.5l4.5 4.5L19 7.5" />;
    case 'search':
      return (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </>
      );
    case 'chart':
      return (
        <>
          <path d="M4 20h16" />
          <rect x="6" y="11" width="3" height="6" rx="1" />
          <rect x="11" y="7" width="3" height="10" rx="1" />
          <rect x="16" y="4" width="3" height="13" rx="1" />
        </>
      );
    case 'folder':
      return <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />;
    case 'bolt':
      return <path d="M13 2L4.5 13H12l-1 9 8.5-11H12l1-9z" />;
    case 'cloud':
      return <path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A6 6 0 0 1 17.8 8.6 4 4 0 0 1 17.5 19z" />;
    case 'user':
      return (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </>
      );
    case 'grid':
      return (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.8" />
          <rect x="14" y="3" width="7" height="7" rx="1.8" />
          <rect x="3" y="14" width="7" height="7" rx="1.8" />
          <rect x="14" y="14" width="7" height="7" rx="1.8" />
        </>
      );
    case 'history':
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      );
    case 'play':
      return <path d="M7 5.5l11 6.5-11 6.5V5.5z" fill="currentColor" stroke="none" />;
    case 'logout':
      return (
        <>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="M16 17l5-5-5-5" />
          <path d="M21 12H9" />
        </>
      );
    case 'layers':
      return (
        <>
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5L12 21l9-4.5" />
        </>
      );
    case 'wand':
      return (
        <>
          <path d="M15 4l5 5L8 21H3v-5L15 4z" />
          <path d="M12 7l5 5" />
        </>
      );
    case 'clock':
      return (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </>
      );

    // ── Admin & Console Delta 16 ────────────────────────────────────────
    case 'settings':
      return (
        <>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </>
      );
    case 'building':
      return (
        <>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 21v-4h6v4M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01" />
        </>
      );
    case 'shield':
      return <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />;
    case 'shieldCheck':
      return (
        <>
          <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </>
      );
    case 'shieldAlert':
      return (
        <>
          <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
          <path d="M12 8v4M12 16h.01" />
        </>
      );
    case 'panelLeft':
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M9 4v16" />
        </>
      );
    case 'panelLeftClose':
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M9 4v16M16 9l-3 3 3 3" />
        </>
      );
    case 'bell':
      return (
        <>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5" />
          <path d="M10.3 20a2 2 0 0 0 3.4 0" />
        </>
      );
    case 'database':
      return (
        <>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
          <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13" />
          <path d="M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
        </>
      );
    case 'cpu':
      return (
        <>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </>
      );
    case 'terminal':
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M7.5 9.5L10.5 12l-3 2.5M12.5 15h4" />
        </>
      );
    case 'leaf':
      return (
        <>
          <path d="M19 5c-7 0-12 4.5-12 11.5 0 1 .2 1.8.5 2.5 7 0 11.5-5 11.5-14z" />
          <path d="M7.5 19c1.5-3.5 4.5-6.5 8.5-8.5" />
        </>
      );
    case 'eye':
      return (
        <>
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      );
    case 'eyeOff':
      return (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4" />
          <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-4.1 4.8" />
          <path d="M6.6 6.6A17.3 17.3 0 0 0 2 12s3.5 7 10 7a10.4 10.4 0 0 0 4-.8" />
        </>
      );
    case 'upload':
      return (
        <>
          <path d="M12 16V4" />
          <path d="M7 9l5-5 5 5" />
          <path d="M4 19h16" />
        </>
      );
    case 'alertTriangle':
      return (
        <>
          <path d="M10.3 3.9L2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
          <path d="M12 9v4M12 17h.01" />
        </>
      );
  }
}

export const OgIcon: React.FC<OgIconProps> = ({
  name,
  size = 'default',
  className = '',
  style,
  ...rest
}) => {
  const px = SIZE_PX[size];
  return (
    <svg
      viewBox="0 0 24 24"
      width={px}
      height={px}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`ui-ico ${className}`.trim()}
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style }}
      {...rest}
    >
      {renderIconGeometry(name)}
    </svg>
  );
};
