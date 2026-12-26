import React, { useRef, useState } from 'react';
import { OgIcon } from './OgIcon';

export interface OgInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Size variant: `md` (46px upstream default) or `sm` (34px compact table/filter density) */
  size?: 'sm' | 'md';
  /** Optional leading icon/element */
  prefixSlot?: React.ReactNode;
  /** Optional trailing action element(s) */
  suffixSlot?: React.ReactNode;
  /** Double-width right padding when `suffixSlot` contains two icon buttons */
  doubleSuffix?: boolean;
  wrapperClassName?: string;
}

/**
 * Translucent glass text input (`.glass-input`, `.glass-input--sm`).
 */
export const OgInput = React.forwardRef<HTMLInputElement, OgInputProps>(
  (
    {
      size = 'md',
      prefixSlot,
      suffixSlot,
      doubleSuffix = false,
      className = '',
      wrapperClassName = '',
      ...rest
    },
    ref,
  ) => {
    const inputClasses = [
      'glass-input',
      size === 'sm' ? 'glass-input--sm' : '',
      prefixSlot ? 'glass-input--with-prefix' : '',
      suffixSlot ? (doubleSuffix ? 'glass-input--with-suffix-double' : 'glass-input--with-suffix') : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    if (!prefixSlot && !suffixSlot) {
      return <input ref={ref} className={inputClasses} {...rest} />;
    }

    return (
      <div className={`og-input-wrap ${wrapperClassName}`.trim()}>
        {prefixSlot && <span className="og-input-prefix">{prefixSlot}</span>}
        <input ref={ref} className={inputClasses} {...rest} />
        {suffixSlot && <span className="og-input-suffix">{suffixSlot}</span>}
      </div>
    );
  },
);
OgInput.displayName = 'OgInput';

export type OgTextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/**
 * Translucent glass textarea (`.glass-textarea`).
 */
export const OgTextarea = React.forwardRef<HTMLTextAreaElement, OgTextareaProps>(
  ({ className = '', ...rest }, ref) => (
    <textarea ref={ref} className={`glass-textarea ${className}`.trim()} {...rest} />
  ),
);
OgTextarea.displayName = 'OgTextarea';

export interface OgSearchInputProps extends Omit<OgInputProps, 'prefixSlot' | 'suffixSlot' | 'value' | 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  clearLabel?: string;
}

/**
 * Search input with leading magnifying glass icon and one-click clear button.
 */
export const OgSearchInput: React.FC<OgSearchInputProps> = ({
  value,
  onChange,
  size = 'sm',
  clearLabel = 'Clear search',
  placeholder = 'Search...',
  ...rest
}) => (
  <OgInput
    type="search"
    size={size}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    prefixSlot={<OgIcon name="search" size="sm" />}
    suffixSlot={
      value ? (
        <button
          type="button"
          className="og-input-action-btn"
          aria-label={clearLabel}
          onClick={() => onChange('')}
        >
          <OgIcon name="close" size="xs" />
        </button>
      ) : null
    }
    {...rest}
  />
);

export interface OgSecretInputProps extends Omit<OgInputProps, 'type' | 'suffixSlot' | 'doubleSuffix'> {
  /** Enable one-click clipboard copy alongside eye reveal toggle */
  copyable?: boolean;
  onCopySuccess?: () => void;
}

/**
 * Masked credential/API-key input with reveal toggle and optional clipboard copy.
 */
export const OgSecretInput: React.FC<OgSecretInputProps> = ({
  copyable = true,
  onCopySuccess,
  value,
  defaultValue,
  ...rest
}) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const raw = String(value ?? defaultValue ?? '');
    if (!raw || typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(raw).then(() => {
      setCopied(true);
      onCopySuccess?.();
      window.setTimeout(() => setCopied(false), 1600);
    }).catch(() => {});
  };

  return (
    <OgInput
      type={revealed ? 'text' : 'password'}
      value={value}
      defaultValue={defaultValue}
      doubleSuffix={copyable}
      suffixSlot={
        <>
          <button
            type="button"
            className="og-input-action-btn"
            aria-label={revealed ? 'Hide secret' : 'Reveal secret'}
            onClick={() => setRevealed((prev) => !prev)}
          >
            <OgIcon name={revealed ? 'eyeOff' : 'eye'} size="sm" />
          </button>
          {copyable && (
            <button
              type="button"
              className="og-input-action-btn"
              aria-label="Copy secret"
              onClick={handleCopy}
            >
              <OgIcon name={copied ? 'check' : 'copy'} size="sm" />
            </button>
          )}
        </>
      }
      {...rest}
    />
  );
};

export interface OgCheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  size?: 'sm' | 'md';
  label?: React.ReactNode;
}

/**
 * Obsidian-glass checkbox (`.og-checkbox`, `.og-checkbox--sm`).
 */
export const OgCheckbox = React.forwardRef<HTMLInputElement, OgCheckboxProps>(
  ({ size = 'md', label, className = '', ...rest }, ref) => {
    const box = (
      <input
        ref={ref}
        type="checkbox"
        className={['og-checkbox', size === 'sm' ? 'og-checkbox--sm' : '', className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
    if (!label) return box;
    return (
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: rest.disabled ? 'not-allowed' : 'pointer' }}>
        {box}
        <span>{label}</span>
      </label>
    );
  },
);
OgCheckbox.displayName = 'OgCheckbox';

export interface OgRadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
}

/**
 * Obsidian-glass radio button (`.og-radio`).
 */
export const OgRadio = React.forwardRef<HTMLInputElement, OgRadioProps>(
  ({ label, className = '', ...rest }, ref) => {
    const radio = <input ref={ref} type="radio" className={`og-radio ${className}`.trim()} {...rest} />;
    if (!label) return radio;
    return (
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: rest.disabled ? 'not-allowed' : 'pointer' }}>
        {radio}
        <span>{label}</span>
      </label>
    );
  },
);
OgRadio.displayName = 'OgRadio';

export interface OgSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: 'sm' | 'md';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Accessible toggle switch (`.og-switch`, `.og-switch--sm`).
 */
export const OgSwitch: React.FC<OgSwitchProps> = ({
  checked,
  onChange,
  size = 'md',
  disabled = false,
  ariaLabel,
  className = '',
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    disabled={disabled}
    onClick={() => !disabled && onChange(!checked)}
    className={[
      'og-switch',
      size === 'sm' ? 'og-switch--sm' : '',
      checked ? 'active' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    <span className="og-switch-thumb" aria-hidden="true" />
  </button>
);

export type OgRangeProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>;

/**
 * Styled Obsidian Glass range slider (`.og-range`).
 */
export const OgRange = React.forwardRef<HTMLInputElement, OgRangeProps>(
  ({ className = '', ...rest }, ref) => (
    <input ref={ref} type="range" className={`og-range ${className}`.trim()} {...rest} />
  ),
);
OgRange.displayName = 'OgRange';

export interface OgFileDropzoneProps {
  onFiles: (files: FileList) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  variant?: 'default' | 'compact';
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/**
 * Drag-and-drop file upload surface (`.og-dropzone`, `.og-dropzone--compact`).
 */
export const OgFileDropzone: React.FC<OgFileDropzoneProps> = ({
  onFiles,
  accept,
  multiple = false,
  disabled = false,
  variant = 'default',
  title = 'Click or drop files to upload',
  description,
  className = '',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={(e) => {
        if (disabled) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (!disabled && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          onFiles(e.dataTransfer.files);
        }
      }}
      className={[
        'og-dropzone',
        variant === 'compact' ? 'og-dropzone--compact' : '',
        dragging ? 'is-dragging' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            onFiles(e.target.files);
            e.target.value = '';
          }
        }}
      />
      <OgIcon name="upload" size={variant === 'compact' ? 'default' : 'lg'} />
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--og-text-primary)' }}>{title}</div>
      {description && <div className="muted-text" style={{ fontSize: 12 }}>{description}</div>}
    </div>
  );
};

export interface OgTagInputProps {
  tags: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  maxTags?: number;
  className?: string;
}

/**
 * Multi-tag token input with removable chips (`.og-tag-input` + `.og-tag-chip`).
 */
export const OgTagInput: React.FC<OgTagInputProps> = ({
  tags,
  onChange,
  placeholder = 'Type and press Enter...',
  disabled = false,
  maxTags,
  className = '',
}) => {
  const [draft, setDraft] = useState('');

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (maxTags && tags.length >= maxTags) return;
    if (!tags.includes(clean)) {
      onChange([...tags, clean]);
    }
    setDraft('');
  };

  return (
    <div className={`og-tag-input ${className}`.trim()}>
      {tags.map((tag) => (
        <span key={tag} className="og-tag-chip">
          <span>{tag}</span>
          {!disabled && (
            <button
              type="button"
              className="og-tag-chip-remove"
              aria-label={`Remove ${tag}`}
              onClick={() => onChange(tags.filter((t) => t !== tag))}
            >
              <OgIcon name="close" size="xs" />
            </button>
          )}
        </span>
      ))}
      <input
        type="text"
        value={draft}
        disabled={disabled}
        placeholder={tags.length === 0 ? placeholder : ''}
        className="og-tag-field"
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addTag(draft);
          } else if (e.key === 'Backspace' && !draft && tags.length > 0) {
            onChange(tags.slice(0, -1));
          }
        }}
        onBlur={() => addTag(draft)}
      />
    </div>
  );
};

export interface OgMediaSlotChipProps {
  label: string;
  previewSrc?: string;
  onSelect?: () => void;
  onClear?: () => void;
  className?: string;
}

/**
 * Upstream media attachment slot chip (`.media-slot-wrap` + `.media-slot-chip`).
 */
export const OgMediaSlotChip: React.FC<OgMediaSlotChipProps> = ({
  label,
  previewSrc,
  onSelect,
  onClear,
  className = '',
}) => (
  <div className={`media-slot-wrap ${className}`.trim()}>
    <button
      type="button"
      onClick={onSelect}
      className={`media-slot-chip ${previewSrc ? 'has-file' : ''}`.trim()}
    >
      {previewSrc ? (
        <img src={previewSrc} alt={label} className="media-slot-preview" />
      ) : (
        <OgIcon name="attach" size="sm" />
      )}
      <span className="media-slot-label">{label}</span>
    </button>
    {previewSrc && onClear && (
      <button
        type="button"
        className="media-slot-clear"
        aria-label={`Clear ${label}`}
        onClick={onClear}
      >
        <OgIcon name="close" size="xs" />
      </button>
    )}
  </div>
);

export type OgCalloutVariant = 'info' | 'success' | 'warn' | 'danger' | 'inset';

export interface OgCalloutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: OgCalloutVariant;
  icon?: React.ReactNode;
  title?: React.ReactNode;
}

const CALLOUT_CLASS: Record<OgCalloutVariant, string> = {
  info: 'og-callout',
  success: 'og-callout og-callout--success',
  warn: 'og-callout og-callout--warn',
  danger: 'og-callout og-callout--danger',
  inset: 'og-callout og-callout--inset',
};

/**
 * Translucent notice / alert / inset callout box (`.og-callout*`).
 */
export const OgCallout: React.FC<OgCalloutProps> = ({
  variant = 'info',
  icon,
  title,
  className = '',
  children,
  ...rest
}) => (
  <div className={`${CALLOUT_CLASS[variant]} ${className}`.trim()} role="note" {...rest}>
    {icon && <span style={{ flexShrink: 0, marginTop: 1 }}>{icon}</span>}
    <div style={{ flex: 1, minWidth: 0 }}>
      {title && <div style={{ fontWeight: 600, marginBottom: children ? 4 : 0 }}>{title}</div>}
      {children}
    </div>
  </div>
);

/**
 * Upstream locked-settings banner (`.settings-lock-note`).
 */
export const OgSettingsLockNote: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <div className={`settings-lock-note ${className}`.trim()} {...rest}>
    {children}
  </div>
);

/**
 * Upstream inline error recovery panel (`.error-recovery-box`).
 */
export const OgErrorRecoveryBox: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  children,
  ...rest
}) => (
  <div className={`error-recovery-box ${className}`.trim()} role="alert" {...rest}>
    {children}
  </div>
);

export interface OgMentionTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Use video mention tint (`.prompt-mention-tag--video`) */
  mediaType?: 'image' | 'video';
}

/**
 * Upstream composer prompt `@` mention highlight pill (`.prompt-mention-tag`).
 */
export const OgMentionTag: React.FC<OgMentionTagProps> = ({
  mediaType = 'image',
  className = '',
  children,
  ...rest
}) => (
  <span
    className={[
      'prompt-mention-tag',
      mediaType === 'video' ? 'prompt-mention-tag--video' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
    {...rest}
  >
    {children}
  </span>
);
