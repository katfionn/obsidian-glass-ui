import React, { useEffect, useRef, useState } from 'react';

const DEFAULT_ECO_STORAGE_KEY = 'og-eco-mode';

/**
 * React hook syncing `body.eco-mode` with `localStorage` for one-click performance mode switching.
 */
export function useOgEcoMode(storageKey = DEFAULT_ECO_STORAGE_KEY): [boolean, (next: boolean) => void] {
  const [ecoMode, setEcoModeState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(storageKey) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('eco-mode', ecoMode);
    try {
      window.localStorage.setItem(storageKey, ecoMode ? '1' : '0');
    } catch {
      // ignore storage quota/sandbox errors
    }
  }, [ecoMode, storageKey]);

  return [ecoMode, setEcoModeState];
}

export interface OgAmbientBackdropProps {
  /** Disable cursor-tracking and ambient animations when performance/eco mode is active */
  ecoMode?: boolean;
  /** Render the optional cursor-tracking sheen orb (`.ambient-orb--cursor`, blur <= 32px) */
  cursorGlow?: boolean;
  className?: string;
}

/**
 * Full-viewport ambient lighting rig combining upstream's 4 ambient orbs with optional cursor glow.
 */
export const OgAmbientBackdrop: React.FC<OgAmbientBackdropProps> = ({
  ecoMode = false,
  cursorGlow = true,
  className = '',
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cursorGlow || ecoMode || typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 190}px, ${currentY - 190}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [cursorGlow, ecoMode]);

  return (
    <div className={`ambient-bg ${className}`.trim()} aria-hidden="true">
      <div className="ambient-orb ambient-orb--fixed-breathe" />
      <div className="ambient-orb ambient-orb--move-breathe" />
      <div className="ambient-orb ambient-orb--scatter" />
      <div className="ambient-orb ambient-orb--diffuse" />
      {cursorGlow && !ecoMode && <div ref={cursorRef} className="ambient-orb ambient-orb--cursor" />}
    </div>
  );
};

export interface OgSpinnerProps {
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Upstream translucent spinner (`.og-spinner`).
 */
export const OgSpinner: React.FC<OgSpinnerProps> = ({
  size = 18,
  className = '',
  label = 'Loading',
}) => (
  <span
    role="status"
    aria-label={label}
    className={`og-spinner ${className}`.trim()}
    style={{ width: size, height: size }}
  />
);

export interface OgShimmerProps extends React.HTMLAttributes<HTMLDivElement> {
  height?: number | string;
  width?: number | string;
  radius?: number | string;
}

/**
 * Upstream shimmer skeleton placeholder (`.shimmer-layer`).
 */
export const OgShimmer: React.FC<OgShimmerProps> = ({
  height = 16,
  width = '100%',
  radius = 'var(--radius-xs)',
  className = '',
  style,
  ...rest
}) => (
  <div
    aria-hidden="true"
    className={`shimmer-layer ${className}`.trim()}
    style={{ height, width, borderRadius: radius, ...style }}
    {...rest}
  />
);

export type OgProgressTone = 'primary' | 'success' | 'warn' | 'danger';

export interface OgProgressBarProps {
  /** Omit `value` (or pass `indeterminate`) for upstream indeterminate bar; pass 0–100 for determinate mode */
  value?: number;
  indeterminate?: boolean;
  tone?: OgProgressTone;
  size?: 'sm' | 'md';
  className?: string;
  ariaLabel?: string;
}

/**
 * Unified progress bar supporting upstream indeterminate mode and delta determinate + semantic tones.
 */
export const OgProgressBar: React.FC<OgProgressBarProps> = ({
  value,
  indeterminate,
  tone = 'primary',
  size = 'sm',
  className = '',
  ariaLabel = 'Progress',
}) => {
  const isIndeterminate = indeterminate ?? value === undefined;
  const clamped = Math.min(100, Math.max(0, value ?? 0));
  const toneClass = tone === 'primary' ? '' : `og-progress-bar--${tone}`;

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={isIndeterminate ? undefined : clamped}
      className={[
        'og-progress-track',
        size === 'md' ? 'og-progress-track--md' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isIndeterminate ? (
        <div className="og-progress-bar--indeterminate" />
      ) : (
        <div
          className={`og-progress-bar--determinate ${toneClass}`.trim()}
          style={{ width: `${clamped}%` }}
        />
      )}
    </div>
  );
};
