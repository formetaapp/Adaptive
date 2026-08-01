import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Kbd — UI_SPECIFICATION.md §21.12
 *
 * Keyboard shortcut display.
 */

interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

function Kbd({ className, children, ...props }: KbdProps) {
  return (
    <kbd
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-border-subtle bg-surface px-1.5 font-mono text-2xs text-text-secondary',
        className
      )}
      {...props}
    >
      {children}
    </kbd>
  );
}

export { Kbd };
