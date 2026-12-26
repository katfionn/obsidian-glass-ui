import React from 'react';
import { OgIcon, type OgIconName } from './OgIcon';

export type OgBadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warn'
  | 'danger'
  | 'orange'
  | 'purple'
  | 'cyan'
  | 'readonly';

export interface OgBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: OgBadgeVariant;
  /** Render a leading semantic status dot (`.og-status-dot`) */
  dot?: boolean;
  /** Pulse ring animation on the status dot (`.og-status-dot--pulse`) */
  pulse?: boolean;
}

const BADGE_CLASS: Record<OgBadgeVariant, string> = {
  default: 'pill-badge',
  primary: 'pill-badge pill-primary',
  success: 'pill-badge pill-success',
  warn: 'pill-badge pill-warn',
  danger: 'pill-badge pill-danger',
  orange: 'pill-badge pill-orange',
  purple: 'pill-badge pill-purple',
  cyan: 'pill-badge pill-cyan',
  readonly: 'pe-cap-badge-readonly',
};

/**
 * Semantic translucent pill badge covering upstream tones + admin severity & modality tones.
 */
export const OgBadge: React.FC<OgBadgeProps> = ({
  variant = 'default',
  dot = false,
  pulse = false,
  className = '',
  children,
  ...rest
}) => (
  <span className={`${BADGE_CLASS[variant]} ${className}`.trim()} {...rest}>
    {dot && <span className={`og-status-dot ${pulse ? 'og-status-dot--pulse' : ''}`.trim()} aria-hidden="true" />}
    {children}
  </span>
);

export type OgBillingMode = 'pay_as_you_go' | 'maas_dedicated' | 'subscription' | 'relay';

export interface OgBillingBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  mode: OgBillingMode;
}

/**
 * Upstream billing mode badge (`.pe-bill-badge.pe-bill-*`).
 */
export const OgBillingBadge: React.FC<OgBillingBadgeProps> = ({
  mode,
  className = '',
  children,
  ...rest
}) => (
  <span className={`pe-bill-badge pe-bill-${mode} ${className}`.trim()} {...rest}>
    {children}
  </span>
);

export interface OgLogStatusPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: 'ok' | 'err';
}

/**
 * Upstream server/audit log status pill (`.slogs-status-pill.ok | .err`).
 */
export const OgLogStatusPill: React.FC<OgLogStatusPillProps> = ({
  status,
  className = '',
  children,
  ...rest
}) => (
  <span className={`slogs-status-pill ${status} ${className}`.trim()} {...rest}>
    {children}
  </span>
);

export interface OgSegmentedOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: OgIconName;
  disabled?: boolean;
}

export interface OgSegmentedControlProps<T extends string = string> {
  options: OgSegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  ariaLabel?: string;
}

/**
 * Upstream grouped pill toggle (`.cap-groups` + `.group-pill`).
 */
export function OgSegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  className = '',
  ariaLabel,
}: OgSegmentedControlProps<T>) {
  return (
    <div className={`cap-groups ${className}`.trim()} role="tablist" aria-label={ariaLabel}>
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={opt.disabled}
            onClick={() => onChange(opt.value)}
            className={`group-pill ${isActive ? 'active' : ''}`.trim()}
          >
            {opt.icon && <OgIcon name={opt.icon} size="sm" />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export interface OgComposerPillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: OgIconName;
}

/**
 * Upstream composer control pill (`.composer-ctl-pill`).
 */
export const OgComposerPill: React.FC<OgComposerPillProps> = ({
  icon,
  type = 'button',
  className = '',
  children,
  ...rest
}) => (
  <button type={type} className={`composer-ctl-pill ${className}`.trim()} {...rest}>
    {icon && <OgIcon name={icon} size="sm" />}
    {children}
  </button>
);

export interface OgFilterChipItem<T extends string = string> {
  value: T;
  label: React.ReactNode;
  count?: number;
}

export interface OgFilterBarProps<T extends string = string> {
  items: OgFilterChipItem<T>[];
  value: T;
  onChange: (value: T) => void;
  /** `solid` uses vivid primary fill when active; `soft` uses translucent primary tint */
  variant?: 'solid' | 'soft';
  className?: string;
  ariaLabel?: string;
}

/**
 * Delta horizontal filter chip bar (`.og-filter-bar` + `.og-filter-chip`).
 */
export function OgFilterBar<T extends string = string>({
  items,
  value,
  onChange,
  variant = 'solid',
  className = '',
  ariaLabel,
}: OgFilterBarProps<T>) {
  return (
    <div className={`og-filter-bar ${className}`.trim()} role="group" aria-label={ariaLabel}>
      {items.map((item) => {
        const isActive = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(item.value)}
            className={[
              'og-filter-chip',
              variant === 'soft' ? 'og-filter-chip--soft' : '',
              isActive ? 'active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span>{item.label}</span>
            {item.count !== undefined && <span className="mono-num" style={{ opacity: 0.78 }}>{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
