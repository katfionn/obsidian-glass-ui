import React, { useState } from 'react';
import { OgButton } from './OgButton';
import { OgIcon, type OgIconName } from './OgIcon';

export interface OgTableColumn<T> {
  key: string;
  header: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: string | number;
  render: (row: T, index: number) => React.ReactNode;
}

export interface OgTableProps<T> {
  columns: OgTableColumn<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string;
  interactive?: boolean;
  stickyHeader?: boolean;
  selectedRowKey?: string;
  isErrorRow?: (row: T) => boolean;
  onRowClick?: (row: T) => void;
  emptyState?: React.ReactNode;
  className?: string;
}

/**
 * Obsidian Glass data table combining upstream `.glass-table` with delta interactive/sticky/row-state variants.
 */
export function OgTable<T>({
  columns,
  data,
  rowKey,
  interactive = false,
  stickyHeader = false,
  selectedRowKey,
  isErrorRow,
  onRowClick,
  emptyState,
  className = '',
}: OgTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table
        className={[
          'glass-table',
          interactive || onRowClick ? 'glass-table--interactive' : '',
          stickyHeader ? 'glass-table--sticky' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ textAlign: col.align ?? 'left', width: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => {
            const key = rowKey(row, idx);
            const isSelected = selectedRowKey !== undefined && key === selectedRowKey;
            const hasError = isErrorRow ? isErrorRow(row) : false;
            return (
              <tr
                key={key}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={[
                  isSelected ? 'glass-table-row--selected' : '',
                  hasError ? 'glass-table-row--error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {columns.map((col) => (
                  <td key={col.key} style={{ textAlign: col.align ?? 'left' }}>
                    {col.render(row, idx)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export interface OgKvItem {
  key: React.ReactNode;
  value: React.ReactNode;
  full?: boolean;
  preWrap?: boolean;
}

export interface OgKvGridProps {
  items: OgKvItem[];
  className?: string;
}

/**
 * Upstream structured key-value inspection grid (`.slogs-kv-grid`).
 */
export const OgKvGrid: React.FC<OgKvGridProps> = ({ items, className = '' }) => (
  <div className={`slogs-kv-grid ${className}`.trim()}>
    {items.map((item, idx) => (
      <div key={idx} className={`slogs-kv-item ${item.full ? 'full' : ''}`.trim()}>
        <div className="slogs-kv-key">{item.key}</div>
        <div className={`slogs-kv-val ${item.preWrap ? 'pre-wrap' : ''}`.trim()}>{item.value}</div>
      </div>
    ))}
  </div>
);

export interface OgCodeBlockProps {
  code: string;
  language?: string;
  /** `block` renders header + copy button; `raw` renders upstream `.slogs-raw-pre` directly */
  variant?: 'block' | 'raw';
  copyable?: boolean;
  className?: string;
}

/**
 * Monospace JSON/cURL/code viewer (`.og-code-block` or upstream `.slogs-raw-pre`).
 */
export const OgCodeBlock: React.FC<OgCodeBlockProps> = ({
  code,
  language = 'json',
  variant = 'block',
  copyable = true,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }).catch(() => {});
  };

  if (variant === 'raw') {
    return <pre className={`slogs-raw-pre ${className}`.trim()}>{code}</pre>;
  }

  return (
    <div className={`og-code-block ${className}`.trim()}>
      <div className="og-code-header">
        <span style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>{language}</span>
        {copyable && (
          <OgButton
            variant="ghost"
            size="xs"
            icon={copied ? 'check' : 'copy'}
            onClick={handleCopy}
          >
            {copied ? 'Copied' : 'Copy'}
          </OgButton>
        )}
      </div>
      <pre className="og-code-pre">{code}</pre>
    </div>
  );
};

export interface OgKpiCardProps {
  label: React.ReactNode;
  value: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
}

/**
 * Delta KPI summary tile (`.og-kpi-card`).
 */
export const OgKpiCard: React.FC<OgKpiCardProps> = ({ label, value, sub, className = '' }) => (
  <div className={`og-kpi-card ${className}`.trim()}>
    <div className="og-kpi-label">{label}</div>
    <div className="og-kpi-value">{value}</div>
    {sub && <div className="og-kpi-sub">{sub}</div>}
  </div>
);

export const OgKpiGrid: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <div className={`og-kpi-grid ${className}`.trim()} {...rest}>
    {children}
  </div>
);

export type OgHubAccent = 'primary' | 'indigo' | 'emerald' | 'amber' | 'rose';

export interface OgSettingsHubCardProps {
  title: React.ReactNode;
  description: React.ReactNode;
  icon: OgIconName | React.ReactNode;
  accent?: OgHubAccent;
  badge?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

/**
 * Delta settings hub navigation tile (`.og-hub-tile` + `.og-hub-icon*`).
 */
export const OgSettingsHubCard: React.FC<OgSettingsHubCardProps> = ({
  title,
  description,
  icon,
  accent = 'primary',
  badge,
  onClick,
  className = '',
}) => {
  const iconClass = accent === 'primary' ? 'og-hub-icon' : `og-hub-icon og-hub-icon--${accent}`;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`og-hub-tile ${className}`.trim()}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <span className={iconClass}>
          {typeof icon === 'string' ? <OgIcon name={icon as OgIconName} size="md" /> : icon}
        </span>
        {badge}
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--og-text-primary)' }}>{title}</div>
        <div className="muted-text" style={{ marginTop: 4, fontSize: 12.5, lineHeight: 1.5 }}>
          {description}
        </div>
      </div>
    </button>
  );
};

export const OgSettingsHubGrid: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <div className={`og-hub-grid ${className}`.trim()} {...rest}>
    {children}
  </div>
);

export interface OgModelCardItem {
  id: string;
  name: React.ReactNode;
  meta?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface OgModelCardGridProps {
  items: OgModelCardItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Upstream model selection tile grid (`.model-card-grid` + `.model-card-tile`).
 */
export const OgModelCardGrid: React.FC<OgModelCardGridProps> = ({
  items,
  selectedId,
  onSelect,
  className = '',
}) => (
  <div className={`model-card-grid ${className}`.trim()}>
    {items.map((item) => {
      const isSelected = item.id === selectedId;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect?.(item.id)}
          className={`model-card-tile ${isSelected ? 'selected active' : ''}`.trim()}
          style={{ textAlign: 'left', color: 'inherit', font: 'inherit' }}
        >
          <div className="mct-top">
            <span className="mct-name">{item.name}</span>
            {item.badge}
          </div>
          {item.meta && <div className="mct-meta">{item.meta}</div>}
        </button>
      );
    })}
  </div>
);

export interface OgVariantCardItem {
  id: string;
  name: React.ReactNode;
  url?: string;
  badge?: React.ReactNode;
  footer?: React.ReactNode;
}

export interface OgVariantCardGridProps {
  items: OgVariantCardItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Upstream provider endpoint variant card grid (`.pe-variant-grid` + `.pe-variant-card`).
 */
export const OgVariantCardGrid: React.FC<OgVariantCardGridProps> = ({
  items,
  selectedId,
  onSelect,
  className = '',
}) => (
  <div className={`pe-variant-grid ${className}`.trim()}>
    {items.map((item) => {
      const isSelected = item.id === selectedId;
      return (
        <div
          key={item.id}
          role="button"
          tabIndex={0}
          onClick={() => onSelect?.(item.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect?.(item.id);
            }
          }}
          className={`pe-variant-card ${isSelected ? 'selected active' : ''}`.trim()}
        >
          <div className="pe-variant-card-top">
            <span className="pe-variant-card-name">{item.name}</span>
            {item.badge}
          </div>
          {item.url && <div className="pe-variant-card-url">{item.url}</div>}
          {item.footer}
        </div>
      );
    })}
  </div>
);

export interface OgMediaCardProps {
  src: string;
  alt?: string;
  mediaType?: 'image' | 'video';
  onDownload?: () => void;
  onEdit?: () => void;
  footer?: React.ReactNode;
  className?: string;
}

/**
 * Upstream studio media output frame (`.ai-media-card` + `.ai-media-frame`).
 */
export const OgMediaCard: React.FC<OgMediaCardProps> = ({
  src,
  alt = '',
  mediaType = 'image',
  onDownload,
  onEdit,
  footer,
  className = '',
}) => (
  <div className={`ai-media-card ${className}`.trim()}>
    <div className="ai-media-frame">
      {mediaType === 'video' ? (
        <video src={src} controls playsInline style={{ width: '100%', display: 'block' }} />
      ) : (
        <img src={src} alt={alt} style={{ width: '100%', display: 'block' }} />
      )}
      {onDownload && (
        <OgButton
          variant="mediaDownload"
          icon="download"
          aria-label="Download media"
          onClick={onDownload}
        />
      )}
      {onEdit && (
        <OgButton
          variant="mediaEdit"
          icon="edit"
          aria-label="Edit media"
          onClick={onEdit}
        />
      )}
    </div>
    {footer}
  </div>
);

export interface OgEmptyStateProps {
  icon?: OgIconName;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Delta dashed translucent empty state box (`.og-empty-box`).
 */
export const OgEmptyState: React.FC<OgEmptyStateProps> = ({
  icon = 'layers',
  title,
  description,
  action,
  className = '',
}) => (
  <div className={`og-empty-box ${className}`.trim()}>
    <OgIcon name={icon} size="lg" />
    <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--og-text-primary)' }}>{title}</div>
    {description && <div style={{ fontSize: 12.5, maxWidth: 360 }}>{description}</div>}
    {action && <div style={{ marginTop: 6 }}>{action}</div>}
  </div>
);

export interface OgTimelineEntry {
  id: string;
  title: React.ReactNode;
  timestamp?: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'primary' | 'success' | 'warn' | 'danger';
}

export interface OgTimelineProps {
  entries: OgTimelineEntry[];
  className?: string;
}

/**
 * Delta vertical execution/audit timeline (`.og-timeline`).
 */
export const OgTimeline: React.FC<OgTimelineProps> = ({ entries, className = '' }) => (
  <div className={`og-timeline ${className}`.trim()}>
    {entries.map((entry) => {
      const nodeTone =
        entry.tone && entry.tone !== 'primary' ? `og-timeline-node--${entry.tone}` : '';
      return (
        <div key={entry.id} className="og-timeline-item">
          <span className={`og-timeline-node ${nodeTone}`.trim()} aria-hidden="true" />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
            <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--og-text-primary)' }}>
              {entry.title}
            </div>
            {entry.timestamp && (
              <span className="muted-text mono-num" style={{ fontSize: 11.5, flexShrink: 0 }}>
                {entry.timestamp}
              </span>
            )}
          </div>
          {entry.description && (
            <div className="muted-text" style={{ marginTop: 4, fontSize: 12.5, lineHeight: 1.5 }}>
              {entry.description}
            </div>
          )}
        </div>
      );
    })}
  </div>
);

export interface OgSplitWorkspaceProps {
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}

/**
 * Delta two-column inspector workspace (`.og-split-workspace`).
 */
export const OgSplitWorkspace: React.FC<OgSplitWorkspaceProps> = ({
  left,
  right,
  className = '',
}) => (
  <div className={`og-split-workspace ${className}`.trim()}>
    <div style={{ minWidth: 0 }}>{left}</div>
    <div style={{ minWidth: 0 }}>{right}</div>
  </div>
);

export interface OgLoginCardProps {
  logo?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/**
 * Delta authentication glass card with recessed brand halo (`.og-login-card` + `.og-logo-ring`).
 */
export const OgLoginCard: React.FC<OgLoginCardProps> = ({
  logo,
  title,
  subtitle,
  footer,
  className = '',
  children,
}) => (
  <div className={`og-login-card surface-rise-in ${className}`.trim()}>
    {logo && (
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        <div className="og-logo-ring">{logo}</div>
      </div>
    )}
    <div style={{ textAlign: 'center', marginBottom: 22 }}>
      <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--og-text-primary)' }}>
        {title}
      </h1>
      {subtitle && (
        <p className="muted-text" style={{ margin: '6px 0 0', fontSize: 13 }}>
          {subtitle}
        </p>
      )}
    </div>
    {children}
    {footer && <div style={{ marginTop: 18 }}>{footer}</div>}
  </div>
);

export interface OgMediaLibraryItem {
  id: string;
  src: string;
  name: React.ReactNode;
  time?: React.ReactNode;
  orderBadge?: React.ReactNode;
}

export interface OgMediaLibraryGridProps {
  items: OgMediaLibraryItem[];
  selectedIds?: string[];
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Upstream media asset library card grid (`.media-lib-grid` + `.media-lib-card`).
 */
export const OgMediaLibraryGrid: React.FC<OgMediaLibraryGridProps> = ({
  items,
  selectedIds = [],
  onSelect,
  className = '',
}) => (
  <div className={`media-lib-grid ${className}`.trim()}>
    {items.map((item) => {
      const isSelected = selectedIds.includes(item.id);
      return (
        <div
          key={item.id}
          role="button"
          tabIndex={0}
          onClick={() => onSelect?.(item.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect?.(item.id);
            }
          }}
          className={`media-lib-card ${isSelected ? 'selected' : ''}`.trim()}
        >
          <div className="media-lib-thumb">
            <img src={item.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {item.orderBadge !== undefined && (
              <span className="media-lib-order-badge">{item.orderBadge}</span>
            )}
          </div>
          <div className="media-lib-meta">
            <div className="media-lib-name">{item.name}</div>
            {item.time && <div className="media-lib-time">{item.time}</div>}
          </div>
        </div>
      );
    })}
  </div>
);

export interface OgPaletteCardItem {
  id: string;
  title: React.ReactNode;
  swatches: string[];
  bannerStyle?: React.CSSProperties;
}

export interface OgPaletteCardGridProps {
  items: OgPaletteCardItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Upstream color palette selector grid (`.palette-card-grid` + `.palette-card`).
 */
export const OgPaletteCardGrid: React.FC<OgPaletteCardGridProps> = ({
  items,
  selectedId,
  onSelect,
  className = '',
}) => (
  <div className={`palette-card-grid ${className}`.trim()}>
    {items.map((item) => (
      <div
        key={item.id}
        role="button"
        tabIndex={0}
        onClick={() => onSelect?.(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect?.(item.id);
          }
        }}
        className={`palette-card ${item.id === selectedId ? 'selected active' : ''}`.trim()}
      >
        <div
          className="palette-card-banner"
          style={
            item.bannerStyle ?? {
              background: `linear-gradient(135deg, ${item.swatches.join(', ')})`,
            }
          }
        />
        <div className="palette-card-title">{item.title}</div>
        <div className="palette-card-swatches">
          {item.swatches.map((hex, i) => (
            <span
              key={i}
              style={{
                width: 14,
                height: 14,
                borderRadius: 9999,
                background: hex,
                border: '1px solid var(--og-border-strong)',
                display: 'inline-block',
              }}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export interface OgTemplateCardItem {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  preview?: React.ReactNode;
}

export interface OgTemplateCardGridProps {
  items: OgTemplateCardItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Upstream prompt/workflow template card grid (`.template-card-grid` + `.template-card`).
 */
export const OgTemplateCardGrid: React.FC<OgTemplateCardGridProps> = ({
  items,
  selectedId,
  onSelect,
  className = '',
}) => (
  <div className={`template-card-grid ${className}`.trim()}>
    {items.map((item) => (
      <div
        key={item.id}
        role="button"
        tabIndex={0}
        onClick={() => onSelect?.(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect?.(item.id);
          }
        }}
        className={`template-card ${item.id === selectedId ? 'selected active' : ''}`.trim()}
      >
        {item.preview}
        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{item.title}</div>
        {item.description && (
          <div className="muted-text" style={{ fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>
            {item.description}
          </div>
        )}
      </div>
    ))}
  </div>
);

export interface OgChatTurnProps {
  userContent: React.ReactNode;
  assistantContent?: React.ReactNode;
  collapsibleUser?: boolean;
  defaultCollapsed?: boolean;
  className?: string;
}

/**
 * Upstream creative waterfall conversation turn pair (`.turn-pair` + `.user-bubble` + `.ai-bubble-wrap`).
 */
export const OgChatTurn: React.FC<OgChatTurnProps> = ({
  userContent,
  assistantContent,
  collapsibleUser = false,
  defaultCollapsed = false,
  className = '',
}) => {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <div className={`turn-pair ${className}`.trim()}>
      <div className="user-bubble-wrap">
        <div className="user-bubble">
          <div
            className={[
              collapsibleUser ? 'user-msg-collapsible' : '',
              collapsibleUser && collapsed ? 'is-collapsed' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {userContent}
          </div>
          {collapsibleUser && (
            <button
              type="button"
              className="user-msg-collapse-btn"
              onClick={() => setCollapsed((prev) => !prev)}
            >
              {collapsed ? 'Expand' : 'Collapse'}
            </button>
          )}
        </div>
      </div>
      {assistantContent && <div className="ai-bubble-wrap">{assistantContent}</div>}
    </div>
  );
};
