'use client';

import * as React from 'react';
import { MoreHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/**
 * PanelFrame — UI_SPECIFICATION.md §5.1 (panel anatomy)
 *
 * Shared chrome around every panel: header (icon + title + actions + close),
 * optional tab bar, content area, optional footer.
 *
 * Header is the drag handle for docking (future Step).
 */

export interface PanelFrameProps {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  actions?: React.ReactNode;
  tabs?: React.ReactNode;
  footer?: React.ReactNode;
  onClose?: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  /** Hide the header entirely (e.g., for viewport). */
  hideHeader?: boolean;
}

export function PanelFrame({
  title,
  icon: Icon,
  actions,
  tabs,
  footer,
  onClose,
  onContextMenu,
  children,
  className,
  contentClassName,
  hideHeader = false,
}: PanelFrameProps) {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col bg-panel',
        'data-[state=active]:border-t-2 data-[state=active]:border-t-accent',
        className
      )}
      onContextMenu={onContextMenu}
    >
      {!hideHeader && (
        <header
          className={cn(
            'flex h-[32px] shrink-0 items-center gap-2 border-b border-border-subtle pl-3 pr-1.5',
            'cursor-grab active:cursor-grabbing',
            'select-none'
          )}
          draggable
        >
          {Icon && <Icon className="h-3.5 w-3.5 text-text-muted" />}
          <h2 className="font-panel-header flex-1 truncate">{title}</h2>
          {actions}
          {onClose && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label={`Close ${title} panel`}
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </header>
      )}

      {tabs && <div className="shrink-0">{tabs}</div>}

      <div className={cn('flex-1 overflow-hidden', contentClassName)}>{children}</div>

      {footer && (
        <footer className="flex h-6 shrink-0 items-center gap-2 border-t border-border-subtle px-3 text-2xs text-text-muted">
          {footer}
        </footer>
      )}
    </div>
  );
}

/**
 * PanelAction — small ghost button used in panel headers.
 */
export function PanelAction({
  icon: Icon,
  label,
  onClick,
  active,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'flex h-6 w-6 items-center justify-center rounded-sm transition-colors duration-fast',
        'text-text-muted hover:bg-surface-hover hover:text-text-primary',
        'focus-visible:outline-none focus-visible:shadow-focus',
        active && 'bg-surface-active text-accent'
      )}
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}

/**
 * PanelOverflowMenu — the "..." button shown in panel headers.
 * Step 4 wires this to a real DropdownMenu with panel options
 * (close, undock, reset, etc.).
 */
export function PanelOverflowMenu({ label = 'More options' }: { label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'flex h-6 w-6 items-center justify-center rounded-sm transition-colors duration-fast',
        'text-text-muted hover:bg-surface-hover hover:text-text-primary',
        'focus-visible:outline-none focus-visible:shadow-focus'
      )}
    >
      <MoreHorizontal className="h-3.5 w-3.5" />
    </button>
  );
}
