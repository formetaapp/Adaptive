import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Input — UI_SPECIFICATION.md §19.8.1
 *
 * Dark surface fill, 6px radius, accent focus ring.
 */

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'flex h-[var(--density-button-height)] w-full rounded-md border border-border-subtle bg-surface px-3 text-base text-text-primary transition-colors duration-fast',
          'placeholder:text-text-muted',
          'focus-visible:outline-none focus-visible:border-accent focus-visible:shadow-focus',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'file:border-0 file:bg-transparent file:text-text-secondary file:text-sm',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
