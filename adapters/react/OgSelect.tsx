import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { OgIcon } from './OgIcon';

export interface OgSelectOption {
  value: string;
  label: string;
  hint?: string;
  group?: string;
  disabled?: boolean;
}

export type OgSelectSize = 'xs' | 'sm' | 'md';
export type OgSelectVariant = 'default' | 'ghost';

export interface OgSelectProps {
  /** Controlled selected value */
  value?: string;
  /** Uncontrolled initial value */
  defaultValue?: string;
  /** Value change handler */
  onValueChange?: (value: string) => void;
  /** Compatible change handler returning a synthetic `{ target: { value } }` */
  onChange?: (event: { target: { value: string; name?: string } }) => void;
  /** Declarative option list (or pass `<option>` / `<optgroup>` as `children`) */
  options?: OgSelectOption[];
  children?: React.ReactNode;
  placeholder?: string;
  size?: OgSelectSize;
  variant?: OgSelectVariant;
  disabled?: boolean;
  name?: string;
  id?: string;
  ariaLabel?: string;
  className?: string;
  menuClassName?: string;
  style?: React.CSSProperties;
}

function flattenText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return flattenText(node.props.children);
  }
  return '';
}

function extractOptionsFromChildren(children: React.ReactNode, group?: string): OgSelectOption[] {
  const result: OgSelectOption[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      const fragProps = child.props as { children?: React.ReactNode };
      result.push(...extractOptionsFromChildren(fragProps.children, group));
    } else if (child.type === 'optgroup') {
      const groupProps = child.props as { label?: string; children?: React.ReactNode };
      result.push(...extractOptionsFromChildren(groupProps.children, groupProps.label));
    } else if (child.type === 'option') {
      const optProps = child.props as { value?: string | number; disabled?: boolean; children?: React.ReactNode };
      const label = flattenText(optProps.children);
      result.push({
        value: optProps.value !== undefined ? String(optProps.value) : label,
        label,
        group,
        disabled: Boolean(optProps.disabled),
      });
    }
  });
  return result;
}

interface MenuCoords {
  top: number;
  left: number;
  minWidth: number;
  openUpward: boolean;
}

/**
 * Portal-rendered Obsidian Glass select dropdown (`.og-select-*`).
 * Supports both declarative `options` prop and standard `<option>`/`<optgroup>` children.
 */
export const OgSelect: React.FC<OgSelectProps> = ({
  value,
  defaultValue,
  onValueChange,
  onChange,
  options,
  children,
  placeholder = 'Select...',
  size = 'sm',
  variant = 'default',
  disabled = false,
  name,
  id,
  ariaLabel,
  className = '',
  menuClassName = '',
  style,
}) => {
  const listboxId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const items = useMemo<OgSelectOption[]>(
    () => (options ? options : extractOptionsFromChildren(children)),
    [options, children],
  );

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? items[0]?.value ?? '');
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [coords, setCoords] = useState<MenuCoords>({ top: 0, left: 0, minWidth: 160, openUpward: false });

  const selectedOption = items.find((opt) => opt.value === currentValue);

  const updatePosition = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const menuMaxH = 264;
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUpward = spaceBelow < Math.min(menuMaxH, 180) && spaceAbove > spaceBelow;
    const minWidth = Math.max(rect.width, 140);
    const maxLeft = Math.max(8, window.innerWidth - minWidth - 8);
    setCoords({
      top: openUpward ? rect.top - 6 : rect.bottom + 6,
      left: Math.min(Math.max(8, rect.left), maxLeft),
      minWidth,
      openUpward,
    });
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const idx = items.findIndex((o) => o.value === currentValue && !o.disabled);
    setActiveIndex(idx >= 0 ? idx : items.findIndex((o) => !o.disabled));
  }, [open, currentValue, items]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onResizeOrScroll = () => updatePosition();
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('resize', onResizeOrScroll);
    window.addEventListener('scroll', onResizeOrScroll, true);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('resize', onResizeOrScroll);
      window.removeEventListener('scroll', onResizeOrScroll, true);
    };
  }, [open]);

  const commit = (opt: OgSelectOption) => {
    if (opt.disabled) return;
    if (!isControlled) setInternalValue(opt.value);
    onValueChange?.(opt.value);
    onChange?.({ target: { value: opt.value, name } });
    setOpen(false);
    triggerRef.current?.focus();
  };

  const moveActive = (delta: 1 | -1) => {
    if (items.length === 0) return;
    let next = activeIndex;
    for (let step = 0; step < items.length; step++) {
      next = (next + delta + items.length) % items.length;
      if (!items[next].disabled) {
        setActiveIndex(next);
        break;
      }
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (disabled) return;
    if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        setOpen(false);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else moveActive(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(true);
      else moveActive(-1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else if (activeIndex >= 0 && items[activeIndex]) {
        commit(items[activeIndex]);
      }
    }
  };

  let lastGroup: string | undefined;

  return (
    <>
      {name && <input type="hidden" name={name} value={currentValue} />}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        style={style}
        className={[
          'og-select-trigger',
          `og-select-trigger--${size}`,
          variant === 'ghost' ? 'og-select-trigger--ghost' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span
          className={!selectedOption ? 'og-select-placeholder' : undefined}
          style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <OgIcon name="chevronDown" size="sm" className="og-select-chevron" />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            className={[
              'og-select-menu',
              coords.openUpward ? 'pop-up-in' : 'pop-down-in',
              menuClassName,
            ]
              .filter(Boolean)
              .join(' ')}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              minWidth: coords.minWidth,
              transform: coords.openUpward ? 'translateY(-100%)' : undefined,
            }}
          >
            {items.map((opt, index) => {
              const showGroup = opt.group && opt.group !== lastGroup;
              if (opt.group) lastGroup = opt.group;
              const isSelected = opt.value === currentValue;
              const isHighlighted = index === activeIndex;
              return (
                <React.Fragment key={`${opt.group ?? ''}:${opt.value}:${index}`}>
                  {showGroup && <div className="og-select-group-label">{opt.group}</div>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={opt.disabled}
                    onMouseEnter={() => !opt.disabled && setActiveIndex(index)}
                    onClick={() => commit(opt)}
                    className={`og-select-option ${isSelected || isHighlighted ? 'active' : ''}`.trim()}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {opt.label}
                      {opt.hint && <span className="og-select-option-hint"> · {opt.hint}</span>}
                    </span>
                    {isSelected && <OgIcon name="check" size="xs" />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
};
