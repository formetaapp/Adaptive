'use client';

import { AlertTriangle, RotateCcw, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

/**
 * EditorErrorState — shown when project fails to load.
 *
 * Provides:
 * - Error message
 * - Retry button (calls onRetry)
 * - Back to Dashboard button (navigates to /)
 */

interface EditorErrorStateProps {
  error: string;
  onRetry: () => void;
}

export function EditorErrorState({ error, onRetry }: EditorErrorStateProps) {
  const router = useRouter();

  const handleBackToDashboard = useCallback(() => {
    router.push('/');
  }, [router]);

  return (
    <div
      className="flex h-screen flex-col items-center justify-center gap-5 bg-app p-6 text-center"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
        <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-xl font-bold text-text-primary">
          Project Failed to Load
        </h1>
        <p className="max-w-md text-sm text-text-secondary">
          {error}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-text-inverse transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:shadow-focus"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry
        </button>
        <button
          type="button"
          onClick={handleBackToDashboard}
          className="flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-text-secondary transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
