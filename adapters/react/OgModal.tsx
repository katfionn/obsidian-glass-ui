import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { OgButton } from './OgButton';
import { OgIcon, type OgIconName } from './OgIcon';

export type OgModalVariant = 'dialog' | 'drawer' | 'drawer-lg';

export interface OgModalProps {
  open: boolean;
  onClose: () => void;
  /** Unified modal & right slide-over drawer variants */
  variant?: OgModalVariant;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  hideCloseButton?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Portal-rendered modal dialog and slide-over drawer (`.modal-backdrop*` + `.modal-dialog*`).
 */
export const OgModal: React.FC<OgModalProps> = ({
  open,
  onClose,
  variant = 'dialog',
  title,
  footer,
  closeOnBackdrop = true,
  closeOnEscape = true,
  hideCloseButton = false,
  className = '',
  style,
  children,
}) => {
  useEffect(() => {
    if (!open || !closeOnEscape) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeOnEscape, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const isDrawer = variant === 'drawer' || variant === 'drawer-lg';

  return createPortal(
    <div
      className={`modal-backdrop ${isDrawer ? 'modal-backdrop--drawer' : ''}`.trim()}
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (closeOnBackdrop && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={[
          'modal-dialog',
          variant === 'drawer' ? 'modal-dialog--drawer drawer-slide-in' : '',
          variant === 'drawer-lg' ? 'modal-dialog--drawer modal-dialog--drawer-lg drawer-slide-in' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        style={style}
      >
        {(title !== undefined || !hideCloseButton) && (
          <div className="modal-header">
            <div style={{ fontWeight: 600, fontSize: 16 }}>{title}</div>
            {!hideCloseButton && <OgButton variant="close" aria-label="Close" onClick={onClose} />}
          </div>
        )}
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
};

export interface OgConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'info' | 'warn' | 'danger';
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

/**
 * Compact confirmation dialog (`.modal-dialog--confirm` + `.og-confirm-icon*`).
 */
export const OgConfirmModal: React.FC<OgConfirmModalProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  tone = 'warn',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
}) => {
  const iconClass =
    tone === 'danger'
      ? 'og-confirm-icon og-confirm-icon--danger'
      : tone === 'warn'
        ? 'og-confirm-icon og-confirm-icon--warn'
        : 'og-confirm-icon';
  const iconName: OgIconName =
    tone === 'danger' ? 'shieldAlert' : tone === 'warn' ? 'alertTriangle' : 'sparkles';

  return (
    <OgModal
      open={open}
      onClose={onClose}
      className="modal-dialog--confirm"
      hideCloseButton
      footer={
        <>
          <OgButton variant="ghost" size="sm" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </OgButton>
          <OgButton
            variant={tone === 'danger' ? 'danger' : 'primary'}
            size="sm"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </OgButton>
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        <span className={iconClass} aria-hidden="true">
          <OgIcon name={iconName} size="md" />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--og-text-primary)' }}>{title}</div>
          {description && (
            <div className="muted-text" style={{ marginTop: 6, fontSize: 13, lineHeight: 1.55 }}>
              {description}
            </div>
          )}
        </div>
      </div>
    </OgModal>
  );
};

export interface OgMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Upstream vertical dropdown menu list (`.og-menu-list`).
 */
export const OgMenu: React.FC<OgMenuProps> = ({ className = '', children, ...rest }) => (
  <div className={`og-menu-list ${className}`.trim()} role="menu" {...rest}>
    {children}
  </div>
);

export interface OgMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: OgIconName;
  active?: boolean;
  /** Destructive action styling (`.og-menu-item--danger`) */
  danger?: boolean;
  trailing?: React.ReactNode;
}

/**
 * Menu item row (`.og-menu-item` + `.og-menu-item--danger`).
 */
export const OgMenuItem: React.FC<OgMenuItemProps> = ({
  icon,
  active = false,
  danger = false,
  trailing,
  type = 'button',
  className = '',
  children,
  ...rest
}) => (
  <button
    type={type}
    role="menuitem"
    className={[
      'og-menu-item',
      active ? 'active' : '',
      danger ? 'og-menu-item--danger' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
      {icon && <OgIcon name={icon} size="sm" />}
      <span>{children}</span>
    </span>
    {trailing}
  </button>
);

export interface OgActionBubbleItem {
  key: string;
  label: React.ReactNode;
  icon?: OgIconName;
  onClick: () => void;
  disabled?: boolean;
}

export interface OgActionBubbleProps {
  items: OgActionBubbleItem[];
  className?: string;
}

/**
 * Upstream contextual floating action pill (`.slot-action-bubble` + `.slot-bubble-item`).
 */
export const OgActionBubble: React.FC<OgActionBubbleProps> = ({ items, className = '' }) => (
  <div className={`slot-action-bubble pop-up-in ${className}`.trim()} role="toolbar">
    {items.map((item) => (
      <button
        key={item.key}
        type="button"
        disabled={item.disabled}
        onClick={item.onClick}
        className="slot-bubble-item"
      >
        {item.icon && <OgIcon name={item.icon} size="xs" />}
        <span>{item.label}</span>
      </button>
    ))}
  </div>
);

export type OgTooltipPlacement = 'bottom' | 'top' | 'left' | 'right';

export interface OgTooltipProps {
  content: React.ReactNode;
  placement?: OgTooltipPlacement;
  className?: string;
  children: React.ReactNode;
}

/**
 * Obsidian Glass micro-tooltip (`.og-tooltip-wrap` + `.og-tooltip-bubble*`).
 */
export const OgTooltip: React.FC<OgTooltipProps> = ({
  content,
  placement = 'bottom',
  className = '',
  children,
}) => {
  const placementClass = placement === 'bottom' ? '' : `og-tooltip-bubble--${placement}`;
  return (
    <span className={`og-tooltip-wrap ${className}`.trim()}>
      {children}
      <span role="tooltip" className={`og-tooltip-bubble ${placementClass}`.trim()}>
        {content}
      </span>
    </span>
  );
};

export type OgToastVariant = 'info' | 'success' | 'warn' | 'danger';

export interface OgToastProps {
  message: React.ReactNode;
  variant?: OgToastVariant;
  onDismiss?: () => void;
  className?: string;
}

const TOAST_ICON: Record<OgToastVariant, OgIconName> = {
  info: 'sparkles',
  success: 'check',
  warn: 'alertTriangle',
  danger: 'shieldAlert',
};

/**
 * Floating translucent status toast (`.og-toast*`).
 */
export const OgToast: React.FC<OgToastProps> = ({
  message,
  variant = 'info',
  onDismiss,
  className = '',
}) => (
  <div
    role="status"
    className={[
      'og-toast',
      variant === 'info' ? '' : `og-toast--${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    <OgIcon name={TOAST_ICON[variant]} size="sm" />
    <span style={{ flex: 1 }}>{message}</span>
    {onDismiss && (
      <button
        type="button"
        className="og-input-action-btn"
        aria-label="Dismiss"
        onClick={onDismiss}
      >
        <OgIcon name="close" size="xs" />
      </button>
    )}
  </div>
);

export interface OgAvatarMenuProps {
  /** User initials, image element, or custom avatar content */
  avatar: React.ReactNode;
  /** Optional header block inside the popover (e.g. name + email) */
  header?: React.ReactNode;
  /** Menu items (`OgMenuItem` elements) */
  children: React.ReactNode;
  /** Trigger open on hover (with safe close delay) in addition to click */
  openOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Circular avatar button with anchored translucent user popover (`.og-avatar-btn` + `.og-user-popover`).
 */
export const OgAvatarMenu: React.FC<OgAvatarMenuProps> = ({
  avatar,
  header,
  children,
  openOnHover = true,
  ariaLabel = 'Account menu',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => {
        if (!openOnHover) return;
        clearTimer();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!openOnHover) return;
        clearTimer();
        timerRef.current = window.setTimeout(() => setOpen(false), 140);
      }}
    >
      <button
        type="button"
        className="og-avatar-btn"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="og-avatar-inner">{avatar}</span>
      </button>

      {open && (
        <div
          className="og-user-popover pop-down-in"
          style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0 }}
        >
          {header && <div className="og-user-popover-header">{header}</div>}
          <OgMenu>{children}</OgMenu>
        </div>
      )}
    </div>
  );
};

export interface OgAtSlotItem {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  status?: React.ReactNode;
  occupied?: boolean;
  disabled?: boolean;
}

export interface OgAtSlotPopoverProps {
  header?: React.ReactNode;
  items: OgAtSlotItem[];
  onSelect: (id: string) => void;
  className?: string;
}

/**
 * Upstream `@`-mention media slot picker popover (`.at-slot-popover`).
 */
export const OgAtSlotPopover: React.FC<OgAtSlotPopoverProps> = ({
  header,
  items,
  onSelect,
  className = '',
}) => (
  <div className={`at-slot-popover pop-up-in ${className}`.trim()} role="listbox">
    {header && <div className="at-slot-header">{header}</div>}
    <div className="at-slot-list">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={item.disabled}
          onClick={() => onSelect(item.id)}
          className={`at-slot-btn ${item.occupied ? 'occupied' : ''}`.trim()}
        >
          <div style={{ textAlign: 'left', minWidth: 0 }}>
            <div className="at-slot-title">{item.title}</div>
            {item.subtitle && <div className="at-slot-sub">{item.subtitle}</div>}
          </div>
          {item.status && <span className="at-slot-status">{item.status}</span>}
        </button>
      ))}
    </div>
  </div>
);
