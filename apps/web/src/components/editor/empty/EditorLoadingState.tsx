'use client';

/**
 * EditorLoadingState — UI_SPECIFICATION.md §16 (Empty Editor)
 *
 * Skeleton UI shown while project loads. Matches the layout of the
 * loaded editor (TopBar + LeftRail + main area + StatusBar) to
 * prevent layout shift.
 */

export function EditorLoadingState() {
  return (
    <div className="flex h-screen flex-col bg-app" role="status" aria-label="Loading editor" aria-live="polite">
      {/* TopBar skeleton (48px) */}
      <div className="flex h-[48px] shrink-0 items-center gap-3 border-b border-border-subtle bg-panel px-2">
        <div className="h-6 w-6 rounded-md bg-surface animate-pulse" aria-hidden="true" />
        <div className="h-5 w-32 rounded-md bg-surface animate-pulse" aria-hidden="true" />
        <div className="flex-1" />
        <div className="h-7 w-20 rounded-md bg-surface animate-pulse" aria-hidden="true" />
        <div className="h-7 w-16 rounded-md bg-surface animate-pulse" aria-hidden="true" />
        <div className="h-7 w-20 rounded-md bg-surface animate-pulse" aria-hidden="true" />
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* LeftRail skeleton (48px) */}
        <div className="flex w-[48px] shrink-0 flex-col items-center gap-2 border-r border-border-subtle bg-panel py-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-8 w-8 rounded-md bg-surface animate-pulse" aria-hidden="true" />
          ))}
        </div>

        {/* Main area skeleton */}
        <div className="relative flex-1 overflow-hidden">
          {/* Split: left panel + viewport + right panel */}
          <div className="flex h-full">
            <div className="w-64 shrink-0 border-r border-border-subtle bg-panel p-3">
              <div className="h-4 w-24 rounded bg-surface animate-pulse" aria-hidden="true" />
              <div className="mt-3 space-y-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-8 rounded bg-surface animate-pulse" aria-hidden="true" />
                ))}
              </div>
            </div>

            <div className="flex-1 bg-app">
              {/* Viewport toolbar skeleton */}
              <div className="flex h-[36px] items-center gap-2 border-b border-border-subtle bg-panel px-2">
                <div className="h-5 w-32 rounded bg-surface animate-pulse" aria-hidden="true" />
                <div className="h-5 w-24 rounded bg-surface animate-pulse" aria-hidden="true" />
              </div>
              {/* Viewport content skeleton */}
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-surface animate-pulse" aria-hidden="true" />
                  <div className="h-4 w-48 rounded bg-surface animate-pulse" aria-hidden="true" />
                  <div className="h-3 w-64 rounded bg-surface animate-pulse" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="w-72 shrink-0 border-l border-border-subtle bg-panel p-3">
              <div className="h-4 w-24 rounded bg-surface animate-pulse" aria-hidden="true" />
              <div className="mt-3 space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-8 rounded bg-surface animate-pulse" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* StatusBar skeleton (28px) */}
      <div className="flex h-[28px] shrink-0 items-center gap-3 border-t border-border-subtle bg-panel px-3">
        <div className="h-3 w-24 rounded bg-surface animate-pulse" aria-hidden="true" />
        <div className="h-3 w-32 rounded bg-surface animate-pulse" aria-hidden="true" />
        <div className="flex-1" />
        <div className="h-3 w-16 rounded bg-surface animate-pulse" aria-hidden="true" />
      </div>

      {/* Screen reader text */}
      <span className="sr-only">Loading editor…</span>
    </div>
  );
}
