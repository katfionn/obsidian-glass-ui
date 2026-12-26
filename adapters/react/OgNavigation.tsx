import React from 'react';
import { OgIcon, type OgIconName } from './OgIcon';
import { OgSelect } from './OgSelect';

export interface OgSplitOvalItem<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: OgIconName;
}

export interface OgSplitOvalPillProps<T extends string = string> {
  items: OgSplitOvalItem<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * Upstream split oval mode switcher (`.split-oval-pill` + `.split-oval-btn`).
 */
export function OgSplitOvalPill<T extends string = string>({
  items,
  value,
  onChange,
  className = '',
}: OgSplitOvalPillProps<T>) {
  return (
    <div className={`split-oval-pill ${className}`.trim()} role="tablist">
      {items.map((item, idx) => (
        <React.Fragment key={item.value}>
          {idx > 0 && <span className="split-oval-divider" aria-hidden="true" />}
          <button
            type="button"
            role="tab"
            aria-selected={item.value === value}
            onClick={() => onChange(item.value)}
            className={`split-oval-btn ${item.value === value ? 'active' : ''}`.trim()}
          >
            {item.icon && <OgIcon name={item.icon} size="sm" />}
            <span>{item.label}</span>
          </button>
        </React.Fragment>
      ))}
    </div>
  );
}

export interface OgDomainRailItem<T extends string = string> {
  value: T;
  label: string;
  icon: OgIconName;
}

export interface OgDomainRailProps<T extends string = string> {
  items: OgDomainRailItem<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * Upstream vertical floating icon rail (`.domain-rail` + `.domain-rail-btn`).
 */
export function OgDomainRail<T extends string = string>({
  items,
  value,
  onChange,
  className = '',
}: OgDomainRailProps<T>) {
  return (
    <nav className={`domain-rail ${className}`.trim()} aria-label="Domain navigation">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          title={item.label}
          aria-label={item.label}
          aria-current={item.value === value ? 'page' : undefined}
          onClick={() => onChange(item.value)}
          className={`domain-rail-btn ${item.value === value ? 'active' : ''}`.trim()}
        >
          <OgIcon name={item.icon} size="md" />
        </button>
      ))}
    </nav>
  );
}

export interface OgPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (nextPage: number) => void;
  /** Optional page-size options (renders `.og-pagination-size` using `OgSelect`) */
  pageSizeOptions?: number[];
  onPageSizeChange?: (nextSize: number) => void;
  summaryText?: React.ReactNode;
  className?: string;
}

function buildPageNumbers(current: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  if (current > 3) pages.push('ellipsis');
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);
  for (let p = start; p <= end; p++) pages.push(p);
  if (current < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

/**
 * Unified pagination bar combining upstream `.og-pagination` with optional delta page-size selector.
 */
export const OgPagination: React.FC<OgPaginationProps> = ({
  page,
  pageSize,
  total,
  onPageChange,
  pageSizeOptions,
  onPageSizeChange,
  summaryText,
  className = '',
}) => {
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(total, safePage * pageSize);
  const pageList = buildPageNumbers(safePage, totalPages);

  return (
    <div className={`og-pagination ${className}`.trim()}>
      <div className="og-pagination-meta">
        {summaryText ?? (
          <>
            Total <strong className="mono-num">{total}</strong> · Showing{' '}
            <span className="mono-num">
              {start}–{end}
            </span>
          </>
        )}
      </div>

      <div className="og-pagination-controls">
        {pageSizeOptions && onPageSizeChange && (
          <div className="og-pagination-size">
            <span>Rows</span>
            <OgSelect
              size="xs"
              value={String(pageSize)}
              onValueChange={(v) => onPageSizeChange(Number(v))}
              options={pageSizeOptions.map((n) => ({ value: String(n), label: `${n} / page` }))}
            />
          </div>
        )}

        <button
          type="button"
          className="og-page-btn"
          disabled={safePage <= 1}
          aria-label="Previous page"
          onClick={() => onPageChange(safePage - 1)}
        >
          ‹
        </button>

        {pageList.map((entry, idx) =>
          entry === 'ellipsis' ? (
            <span key={`e-${idx}`} className="og-page-ellipsis">
              …
            </span>
          ) : (
            <button
              key={entry}
              type="button"
              className={`og-page-btn ${entry === safePage ? 'active' : ''}`.trim()}
              aria-current={entry === safePage ? 'page' : undefined}
              onClick={() => onPageChange(entry)}
            >
              {entry}
            </button>
          ),
        )}

        <button
          type="button"
          className="og-page-btn"
          disabled={safePage >= totalPages}
          aria-label="Next page"
          onClick={() => onPageChange(safePage + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
};

export interface OgBreadcrumbItem {
  label: React.ReactNode;
  onClick?: () => void;
}

export interface OgBreadcrumbProps {
  items: OgBreadcrumbItem[];
  className?: string;
}

/**
 * Delta breadcrumb trail (`.og-breadcrumb`).
 */
export const OgBreadcrumb: React.FC<OgBreadcrumbProps> = ({ items, className = '' }) => (
  <nav className={`og-breadcrumb ${className}`.trim()} aria-label="Breadcrumb">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={idx}>
          {idx > 0 && <span className="og-breadcrumb-sep">/</span>}
          {isLast || !item.onClick ? (
            <span className={isLast ? 'og-breadcrumb-current' : undefined}>{item.label}</span>
          ) : (
            <button
              type="button"
              onClick={item.onClick}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'inherit',
                font: 'inherit',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);

export interface OgTabItem<T extends string = string> {
  value: T;
  label: React.ReactNode;
  badge?: React.ReactNode;
  icon?: OgIconName;
  disabled?: boolean;
}

export interface OgTabsProps<T extends string = string> {
  items: OgTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  /** `pill` renders translucent capsule tabs; `underline` renders a bottom indicator rail */
  variant?: 'pill' | 'underline';
  className?: string;
}

/**
 * Delta horizontal tab rail (`.og-tabs`, `.og-tabs--underline`).
 */
export function OgTabs<T extends string = string>({
  items,
  value,
  onChange,
  variant = 'pill',
  className = '',
}: OgTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={[
        'og-tabs',
        variant === 'underline' ? 'og-tabs--underline' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {items.map((item) => {
        const isActive = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={item.disabled}
            onClick={() => onChange(item.value)}
            className={`og-tab-btn ${isActive ? 'active' : ''}`.trim()}
          >
            {item.icon && <OgIcon name={item.icon} size="sm" />}
            <span>{item.label}</span>
            {item.badge !== undefined && <span className="mono-num" style={{ opacity: 0.78 }}>{item.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

export interface OgStepItem {
  key: string;
  label: React.ReactNode;
  status: 'pending' | 'active' | 'done';
}

export interface OgStepperProps {
  steps: OgStepItem[];
  onStepClick?: (key: string) => void;
  className?: string;
}

/**
 * Delta horizontal wizard stepper (`.og-stepper`).
 */
export const OgStepper: React.FC<OgStepperProps> = ({ steps, onStepClick, className = '' }) => (
  <div className={`og-stepper ${className}`.trim()} role="list">
    {steps.map((step, index) => (
      <React.Fragment key={step.key}>
        {index > 0 && <span className="og-step-connector" aria-hidden="true" />}
        <div
          role="listitem"
          className={[
            'og-step-item',
            step.status === 'active' ? 'active' : '',
            step.status === 'done' ? 'done' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          onClick={onStepClick ? () => onStepClick(step.key) : undefined}
          style={{ cursor: onStepClick ? 'pointer' : 'default' }}
        >
          <span className="og-step-index">
            {step.status === 'done' ? <OgIcon name="check" size="xs" /> : index + 1}
          </span>
          <span>{step.label}</span>
        </div>
      </React.Fragment>
    ))}
  </div>
);

export interface OgAccordionProps {
  summary: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Delta collapsible glass disclosure panel (`.og-accordion`).
 */
export const OgAccordion: React.FC<OgAccordionProps> = ({
  summary,
  defaultOpen = false,
  className = '',
  children,
}) => (
  <details open={defaultOpen} className={`og-accordion ${className}`.trim()}>
    <summary>
      <span>{summary}</span>
      <OgIcon name="chevronDown" size="sm" />
    </summary>
    <div style={{ padding: '0 14px 12px' }}>{children}</div>
  </details>
);

export interface OgAdminNavItem {
  key: string;
  label: React.ReactNode;
  icon?: OgIconName;
}

export interface OgAdminTabChip {
  key: string;
  label: React.ReactNode;
  closable?: boolean;
}

export interface OgAdminShellProps {
  brand?: React.ReactNode;
  navItems: OgAdminNavItem[];
  activeKey: string;
  onSelectNav: (key: string) => void;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
  tabs?: OgAdminTabChip[];
  activeTabKey?: string;
  onSelectTab?: (key: string) => void;
  onCloseTab?: (key: string) => void;
  sidebarFooter?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Multi-pane admin console layout (`.og-admin-sidebar`, `.og-admin-header`, `.og-tab-strip`).
 */
export const OgAdminShell: React.FC<OgAdminShellProps> = ({
  brand,
  navItems,
  activeKey,
  onSelectNav,
  headerLeft,
  headerRight,
  tabs,
  activeTabKey,
  onSelectTab,
  onCloseTab,
  sidebarFooter,
  children,
}) => (
  <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
    <aside
      className="og-admin-sidebar"
      style={{ width: 232, flexShrink: 0, display: 'flex', flexDirection: 'column', padding: 12, gap: 6 }}
    >
      {brand && <div style={{ padding: '6px 8px 12px' }}>{brand}</div>}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelectNav(item.key)}
            className={`og-admin-nav-item ${item.key === activeKey ? 'active' : ''}`.trim()}
          >
            {item.icon && <OgIcon name={item.icon} size="sm" />}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      {sidebarFooter && <div style={{ paddingTop: 10 }}>{sidebarFooter}</div>}
    </aside>

    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
      <header
        className="og-admin-header"
        style={{
          height: 54,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>{headerLeft}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{headerRight}</div>
      </header>

      {tabs && tabs.length > 0 && (
        <div className="og-tab-strip">
          {tabs.map((tab) => {
            const isActive = tab.key === activeTabKey;
            return (
              <div
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab?.(tab.key)}
                className={`og-tab-chip ${isActive ? 'active' : ''}`.trim()}
              >
                <span>{tab.label}</span>
                {tab.closable && onCloseTab && (
                  <button
                    type="button"
                    aria-label="Close tab"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseTab(tab.key);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'inherit',
                      display: 'inline-flex',
                      cursor: 'pointer',
                      padding: 0,
                      opacity: 0.72,
                    }}
                  >
                    <OgIcon name="close" size="xs" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      <main style={{ flex: 1, minWidth: 0, padding: 20 }}>{children}</main>
    </div>
  </div>
);
