import React from 'react';
import { OgIcon, type OgIconName } from './OgIcon';

export type OgButtonVariant =
  | 'primary'
  | 'ghost'
  | 'danger'
  | 'icon'
  | 'close'
  | 'mediaDownload'
  | 'mediaEdit';

export type OgButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface OgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant mapping to upstream `buttons.css` + delta `buttons-badges.ext.css` */
  variant?: OgButtonVariant;
  /** Size tier (`xs` / `sm` / `md` / `lg`) */
  size?: OgButtonSize;
  /** Active state for icon buttons (`.btn-icon--active`) */
  active?: boolean;
  /** Show inline loading spinner and disable clicks */
  loading?: boolean;
  /** Optional leading icon from `OgIcon` */
  icon?: OgIconName;
}

const VARIANT_CLASS: Record<OgButtonVariant, string> = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  danger: 'btn-danger',
  icon: 'btn-icon',
  close: 'modal-close-icon-btn',
  mediaDownload: 'media-corner-download-btn',
  mediaEdit: 'media-corner-edit-btn',
};

/**
 * Unified Obsidian Glass button covering all upstream button variants + admin icon variants.
 */
export const OgButton = React.forwardRef<HTMLButtonElement, OgButtonProps>(
  (
    {
      variant = 'ghost',
      size = 'md',
      active = false,
      loading = false,
      icon,
      type = 'button',
      disabled,
      className = '',
      children,
      ...rest
    },
    ref,
  ) => {
    const sizeClass =
      variant === 'icon'
        ? size === 'sm' || size === 'xs'
          ? 'btn-icon--sm'
          : ''
        : variant === 'primary' || variant === 'ghost' || variant === 'danger'
          ? size === 'md'
            ? ''
            : `btn-${size}`
          : '';

    const activeClass = variant === 'icon' && active ? 'btn-icon--active' : '';
    const iconSize = size === 'xs' ? 'xs' : size === 'sm' ? 'sm' : 'default';

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={[VARIANT_CLASS[variant], sizeClass, activeClass, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {loading ? (
          <span className="og-spinner" style={{ width: 14, height: 14, borderWidth: 2 }} aria-hidden="true" />
        ) : variant === 'close' && !children ? (
          <OgIcon name={icon ?? 'close'} size={iconSize} />
        ) : icon ? (
          <OgIcon name={icon} size={iconSize} />
        ) : null}
        {children}
      </button>
    );
  },
);
OgButton.displayName = 'OgButton';

export interface OgVersionBadgeProps {
  /** Semantic version label (e.g. "v2.7.0") */
  version: string;
  /** Target repository or changelog URL */
  href?: string;
  /** Fixed viewport corner badge or inline flow badge */
  variant?: 'fixed' | 'inline';
  /** Hide when entering immersive canvas / fullscreen preview */
  hidden?: boolean;
  /** Accessible title */
  title?: string;
  className?: string;
}

/**
 * Ambient GitHub + version badge (`.og-version-badge`, `.og-version-badge--inline`).
 */
export const OgVersionBadge: React.FC<OgVersionBadgeProps> = ({
  version,
  href,
  variant = 'fixed',
  hidden = false,
  title,
  className = '',
}) => {
  if (hidden) return null;

  const badgeClass = [
    'og-version-badge',
    variant === 'inline' ? 'og-version-badge--inline' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        style={{ flexShrink: 0, opacity: 0.9 }}
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
      <span>{version}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={title ?? version}
        className={badgeClass}
      >
        {content}
      </a>
    );
  }

  return (
    <span title={title ?? version} className={badgeClass}>
      {content}
    </span>
  );
};
