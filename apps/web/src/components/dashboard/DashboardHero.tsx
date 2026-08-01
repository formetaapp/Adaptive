'use client';

import { Gamepad2, Boxes, LayoutTemplate, Sparkles, type LucideIcon } from 'lucide-react';
import { getGreeting } from '@/lib/utils';

/**
 * DashboardHero — UI_SPECIFICATION.md §14.3
 *
 * Personalized greeting + four quick-action cards.
 */

interface DashboardHeroProps {
  onNew2D: () => void;
  onNew3D: () => void;
  onBrowseTemplates: () => void;
  onGenerateWithAI: () => void;
}

const QUICK_ACTIONS: ReadonlyArray<{
  icon: LucideIcon;
  title: string;
  subtitle: string;
  onClickKey: keyof Omit<DashboardHeroProps, 'userName'>;
  accent: 'teal' | 'blue' | 'violet' | 'amber';
}> = [
  { icon: Gamepad2, title: 'New 2D Game', subtitle: 'Start blank 2D project', onClickKey: 'onNew2D', accent: 'teal' },
  { icon: Boxes, title: 'New 3D Game', subtitle: 'Start blank 3D project', onClickKey: 'onNew3D', accent: 'blue' },
  { icon: LayoutTemplate, title: 'From Template', subtitle: 'Browse 6 templates', onClickKey: 'onBrowseTemplates', accent: 'violet' },
  { icon: Sparkles, title: 'Generate with AI', subtitle: 'Describe your game', onClickKey: 'onGenerateWithAI', accent: 'amber' },
];

const ACCENT_CLASSES: Record<string, string> = {
  teal: 'text-accent',
  blue: 'text-[#4F6EF7]',
  violet: 'text-[#9B59B6]',
  amber: 'text-[#FACC15]',
};

export function DashboardHero(props: DashboardHeroProps & { userName?: string }) {
  const { userName, ...handlers } = props;
  const greeting = getGreeting();

  return (
    <section className="flex flex-col gap-5 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-3xl font-bold text-text-primary">
          {greeting}{userName ? `, ${userName} 👋` : ''}
        </h1>
        <p className="text-md text-text-secondary">What will you create today?</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          const handler = handlers[action.onClickKey];
          return (
            <button
              key={action.title}
              type="button"
              onClick={handler}
              className="group flex flex-col gap-3 rounded-lg border border-border-subtle bg-panel p-5 text-left transition-all duration-fast hover:border-border-strong hover:bg-surface-hover hover:shadow-md focus-visible:outline-none focus-visible:shadow-focus"
            >
              <Icon
                className={`h-8 w-8 ${ACCENT_CLASSES[action.accent]} transition-transform duration-fast group-hover:scale-110`}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                <p className="font-display text-base font-semibold text-text-primary">{action.title}</p>
                <p className="text-2xs text-text-muted">{action.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
