import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * PanelEmptyState — UI_SPECIFICATION.md §5 (empty states across panels)
 *
 * Reusable empty-state UI for panels with no content.
 */

interface PanelEmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function PanelEmptyState({
  icon: Icon,
  title,
  description,
  action,
  secondaryAction,
  className,
}: PanelEmptyStateProps) {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center',
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface">
        <Icon className="h-6 w-6 text-text-muted" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="font-display text-base font-semibold text-text-primary">{title}</p>
        <p className="max-w-xs text-xs leading-relaxed text-text-secondary">{description}</p>
      </div>
      {(action || secondaryAction) && (
        <div className="mt-2 flex flex-col gap-2">
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-text-inverse transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:shadow-focus"
            >
              {action.label}
            </button>
          )}
          {secondaryAction && (
            <button
              type="button"
              onClick={secondaryAction.onClick}
              className="text-xs text-text-secondary underline-offset-2 transition-colors duration-fast hover:text-text-primary hover:underline"
            >
              {secondaryAction.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
