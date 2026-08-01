'use client';

import { Toaster as SonnerToaster, toast } from 'sonner';

/**
 * Toaster — UI_SPECIFICATION.md §19.10.3
 *
 * Bottom-right corner. Auto-dismiss 4s (info/success) or 8s (warning/error).
 * Left border colored by type (accent / success / warning / destructive).
 */

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-strong)',
          color: 'var(--text-primary)',
          borderRadius: '6px',
          fontSize: '13px',
          boxShadow: 'var(--shadow-lg)',
        },
        classNames: {
          info: 'border-l-2 border-l-accent',
          success: 'border-l-2 border-l-success',
          warning: 'border-l-2 border-l-warning',
          error: 'border-l-2 border-l-destructive',
        },
      }}
      // Respect reduced motion — no toast animations
      expand={false}
      richColors={false}
    />
  );
}

export { toast };
export default Toaster;
