'use client';

import { useEffect, useState, useCallback } from 'react';
import { Lightbulb, X, ChevronRight } from 'lucide-react';
import { storage } from '@/lib/persistence/storageAdapter';

/**
 * TipsPanel — UI_SPECIFICATION.md §16 (Empty Editor)
 *
 * Rotating editor tips. Dismissible. Persists dismissal to localStorage.
 * Tips rotate every 10 seconds. User can also click next/prev.
 */

const TIPS: readonly string[] = [
  'Press Ctrl/Cmd+K to open the command palette and search any action.',
  'Press W, E, or R to switch between Move, Rotate, and Scale tools.',
  'Press Ctrl/Cmd+B to toggle the left sidebar. Ctrl/Cmd+J toggles the bottom panel.',
  'Press Ctrl/Cmd+, to open Settings. Customize any keyboard shortcut.',
  'Switch workspaces from the top bar: Editing, Animation, AI Composition, Visual Scripting, Build & Publish.',
  'Press Ctrl/Cmd+. to toggle fullscreen viewport mode.',
  'Press F5 to play/stop your game. Press F6 to pause.',
  'Right-click on any project card in the dashboard for a context menu.',
  'Press ? anywhere to open the keyboard shortcuts reference.',
  'Use the AI Composition workspace to describe your game in natural language.',
] as const;

const DISMISSAL_KEY = 'aether:tips-dismissed';
const ROTATION_INTERVAL = 10000; // 10 seconds

export function TipsPanel() {
  const [dismissed, setDismissed] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  // Load dismissal state
  useEffect(() => {
    (async () => {
      const isDismissed = await storage.get<boolean>(DISMISSAL_KEY);
      if (isDismissed) setDismissed(true);
    })();
  }, []);

  // Rotate tips
  useEffect(() => {
    if (dismissed) return;
    const interval = setInterval(() => {
      setTipIndex((i) => (i + 1) % TIPS.length);
    }, ROTATION_INTERVAL);
    return () => clearInterval(interval);
  }, [dismissed]);

  const handleDismiss = useCallback(async () => {
    setDismissed(true);
    await storage.set(DISMISSAL_KEY, true);
  }, []);

  const handleNext = useCallback(() => {
    setTipIndex((i) => (i + 1) % TIPS.length);
  }, []);

  if (dismissed) return null;

  return (
    <section
      className="relative flex flex-col gap-3 rounded-lg border border-border-subtle bg-panel p-4"
      aria-label="Editor tips"
      role="complementary"
    >
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-sm text-text-muted transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
        aria-label="Dismiss tips"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <div className="flex items-center gap-2">
        <Lightbulb className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
        <h2 className="font-display text-sm font-semibold text-text-primary">Tip</h2>
      </div>

      <p className="pr-6 text-xs leading-relaxed text-text-secondary" aria-live="polite">
        {TIPS[tipIndex]}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex gap-1" role="tablist" aria-label="Tip indicators">
          {TIPS.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-fast ${
                i === tipIndex ? 'w-4 bg-accent' : 'w-1 bg-border-strong'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-1 text-2xs text-text-secondary transition-colors duration-fast hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
          aria-label="Next tip"
        >
          Next <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
