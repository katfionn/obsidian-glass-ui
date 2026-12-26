import React from 'react';

export type OgSurfaceMotion = 'none' | 'rise' | 'fade' | 'popDown' | 'popUp';

const MOTION_CLASS: Record<OgSurfaceMotion, string> = {
  none: '',
  rise: 'surface-rise-in',
  fade: 'pane-fade-in',
  popDown: 'pop-down-in',
  popUp: 'pop-up-in',
};

export interface OgSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enable pointer-tracking specular sheen (`.glass-specular-interactive`) */
  specularInteractive?: boolean;
  /** Entry animation preset from upstream `transitions.css` */
  motion?: OgSurfaceMotion;
}

function handleSpecularPointerMove(
  enabled: boolean,
  userHandler?: React.PointerEventHandler<HTMLDivElement>,
): React.PointerEventHandler<HTMLDivElement> | undefined {
  if (!enabled) return userHandler;
  return (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      el.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    }
    userHandler?.(event);
  };
}

/**
 * Primary translucent obsidian glass card (`.glass-card`).
 */
export const OgCard = React.forwardRef<HTMLDivElement, OgSurfaceProps>(
  ({ specularInteractive = false, motion = 'none', className = '', onPointerMove, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={[
        'glass-card',
        specularInteractive ? 'glass-specular-interactive' : '',
        MOTION_CLASS[motion],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onPointerMove={handleSpecularPointerMove(specularInteractive, onPointerMove)}
      {...rest}
    >
      {children}
    </div>
  ),
);
OgCard.displayName = 'OgCard';

/**
 * Nested translucent sub-surface (`.glass-subcard`).
 */
export const OgSubcard = React.forwardRef<HTMLDivElement, OgSurfaceProps>(
  ({ specularInteractive = false, motion = 'none', className = '', onPointerMove, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={[
        'glass-subcard',
        specularInteractive ? 'glass-specular-interactive' : '',
        MOTION_CLASS[motion],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onPointerMove={handleSpecularPointerMove(specularInteractive, onPointerMove)}
      {...rest}
    >
      {children}
    </div>
  ),
);
OgSubcard.displayName = 'OgSubcard';

export interface OgPopoverSurfaceProps extends OgSurfaceProps {
  /** Use upstream `.composer-popover` variant for upward-anchored composer menus */
  variant?: 'default' | 'composer';
}

/**
 * Elevated floating popover surface (`.glass-popover` or `.composer-popover`).
 */
export const OgPopover = React.forwardRef<HTMLDivElement, OgPopoverSurfaceProps>(
  (
    {
      variant = 'default',
      specularInteractive = false,
      motion = 'popDown',
      className = '',
      onPointerMove,
      children,
      ...rest
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={[
        variant === 'composer' ? 'composer-popover' : 'glass-popover',
        specularInteractive ? 'glass-specular-interactive' : '',
        MOTION_CLASS[motion],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onPointerMove={handleSpecularPointerMove(specularInteractive, onPointerMove)}
      {...rest}
    >
      {children}
    </div>
  ),
);
OgPopover.displayName = 'OgPopover';
