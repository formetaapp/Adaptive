'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import {
  Sparkles,
  Rocket,
  Palette,
  Keyboard,
  ArrowRight,
  X,
  type LucideIcon,
} from 'lucide-react';
import { storage } from '@/lib/persistence/storageAdapter';
import { useRouter } from 'next/navigation';

/**
 * WelcomeOverlay — UI_SPECIFICATION.md §16 (Empty Editor)
 *
 * Shows a welcome overlay ONLY on first open of a project.
 * Persists state to localStorage so it never shows again.
 * Can be reopened from the Help menu (via help.welcome command).
 *
 * Accessibility:
 * - Escape key dismisses
 * - Focus moves to close button on open
 * - Focus returns to previously focused element on close
 * - Backdrop click dismisses
 * - role=dialog, aria-modal=true
 */

const WELCOME_SEEN_KEY = 'aether:welcome-seen';
const WELCOME_PROJECT_KEY_PREFIX = 'aether:welcome-seen:';

interface WelcomeFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: readonly WelcomeFeature[] = [
  {
    icon: Rocket,
    title: 'Build Games Visually',
    description: 'Drag-and-drop editing for both 2D and 3D games.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Creation',
    description: 'Describe your game in natural language and let AI build it.',
  },
  {
    icon: Palette,
    title: 'Live Theme Switching',
    description: '3 themes, 6 accent colors, 3 density modes — switch instantly.',
  },
  {
    icon: Keyboard,
    title: 'Keyboard-First',
    description: 'Every action has a shortcut. Customize them in Settings.',
  },
] as const;

interface WelcomeOverlayProps {
  projectId: string;
}

export function WelcomeOverlay({ projectId }: WelcomeOverlayProps) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Check if welcome has been seen for this project
  useEffect(() => {
    (async () => {
      const globalSeen = await storage.get<boolean>(WELCOME_SEEN_KEY);
      const projectSeen = await storage.get<boolean>(`${WELCOME_PROJECT_KEY_PREFIX}${projectId}`);
      if (!globalSeen && !projectSeen) {
        setVisible(true);
      }
    })();
  }, [projectId]);

  // Listen for "reopen welcome" event via custom window event
  useEffect(() => {
    const handler = () => setVisible(true);
    if (typeof window !== 'undefined') {
      window.addEventListener('aether:reopen-welcome', handler);
      return () => window.removeEventListener('aether:reopen-welcome', handler);
    }
    return;
  }, []);

  // Focus management + Escape handler when visible
  useEffect(() => {
    if (!visible) return;

    // Save currently focused element
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    // Move focus to close button
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    // Escape handler
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        void handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      // Restore focus to previously focused element
      previouslyFocusedRef.current?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const handleDismiss = useCallback(async () => {
    setVisible(false);
    await storage.set(WELCOME_SEEN_KEY, true);
    await storage.set(`${WELCOME_PROJECT_KEY_PREFIX}${projectId}`, true);
  }, [projectId]);

  const handleGetStarted = useCallback(() => {
    void handleDismiss();
  }, [handleDismiss]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-command-palette flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Aether Studio"
      onClick={handleDismiss}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        style={{ animation: 'fadeIn 200ms ease-out' }}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border-subtle bg-panel shadow-xl"
        style={{ animation: 'welcomeIn 240ms ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleDismiss}
          className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
          aria-label="Close welcome"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center gap-3 bg-gradient-to-b from-accent/10 to-transparent px-6 pb-4 pt-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-surface">
            <svg
              width="36"
              height="36"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M16 4L4 28H10L16 14L22 28H28L16 4Z" fill="var(--accent)" />
              <path d="M12 22H20" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-text-primary">
            Welcome to Aether Studio
          </h1>
          <p className="max-w-sm text-sm text-text-secondary">
            The Canva of game development. Build 2D and 3D games with AI and drag-and-drop.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-2 gap-3 p-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-surface p-3"
              >
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <p className="text-xs font-semibold text-text-primary">{feature.title}</p>
                  <p className="text-2xs leading-relaxed text-text-muted">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border-subtle px-6 py-4">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="text-xs text-text-secondary transition-colors duration-fast hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
          >
            Back to Dashboard
          </button>
          <button
            type="button"
            onClick={handleGetStarted}
            className="flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-text-inverse transition-colors duration-fast hover:bg-accent-hover focus-visible:outline-none focus-visible:shadow-focus"
          >
            Get Started <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes welcomeIn {
          from { opacity: 0; transform: scale(0.95) translateY(-8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
