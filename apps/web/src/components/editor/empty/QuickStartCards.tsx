'use client';

import {
  Box,
  Package,
  LayoutTemplate,
  BookOpen,
  Sparkles,
  Keyboard,
  type LucideIcon,
} from 'lucide-react';
import { commandRegistry } from '@/lib/commands/commandRegistry';
import type { CommandContext } from '@/types/command';
import { usePathname } from 'next/navigation';
import { useProjectStore } from '@/stores/projectStore';
import { useEditorStore } from '@/stores/editorStore';
import { useMemo } from 'react';

/**
 * QuickStartCards — UI_SPECIFICATION.md §16 (Empty Editor)
 *
 * Six cards that dispatch commands via the command registry.
 * No duplicate logic — each card executes an existing command.
 *
 * Cards:
 * 1. Create Object → (M2 — shows toast)
 * 2. Import Assets → (M2 — shows toast)
 * 3. Open Templates → project.new (opens new project dialog)
 * 4. Open Documentation → help.documentation
 * 5. AI Assistant → ai.openAssistant (M5 — shows toast)
 * 6. Keyboard Shortcuts → help.shortcuts (opens settings → keyboard)
 */

interface QuickStartCard {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  commandId: string;
  accent: 'teal' | 'blue' | 'violet' | 'amber' | 'emerald' | 'magenta';
}

const CARDS: readonly QuickStartCard[] = [
  {
    id: 'create-object',
    icon: Box,
    title: 'Create Object',
    description: 'Add your first 3D object or 2D sprite to the scene.',
    commandId: 'scene.addNode',
    accent: 'teal',
  },
  {
    id: 'import-assets',
    icon: Package,
    title: 'Import Assets',
    description: 'Drag in textures, meshes, audio, and other game assets.',
    commandId: 'asset.import',
    accent: 'blue',
  },
  {
    id: 'open-templates',
    icon: LayoutTemplate,
    title: 'Open Templates',
    description: 'Start from a pre-made scene template.',
    commandId: 'project.new',
    accent: 'violet',
  },
  {
    id: 'open-docs',
    icon: BookOpen,
    title: 'Open Documentation',
    description: 'Learn the basics of Aether Studio in 5 minutes.',
    commandId: 'help.documentation',
    accent: 'emerald',
  },
  {
    id: 'ai-assistant',
    icon: Sparkles,
    title: 'AI Assistant',
    description: 'Describe your game and let AI build it for you.',
    commandId: 'ai.openAssistant',
    accent: 'amber',
  },
  {
    id: 'keyboard-shortcuts',
    icon: Keyboard,
    title: 'Keyboard Shortcuts',
    description: 'Master the editor with keyboard-first workflows.',
    commandId: 'help.shortcuts',
    accent: 'magenta',
  },
] as const;

const ACCENT_CLASSES: Record<string, string> = {
  teal: 'text-accent',
  blue: 'text-[#4F6EF7]',
  violet: 'text-[#9B59B6]',
  amber: 'text-[#FACC15]',
  emerald: 'text-[#22C55E]',
  magenta: 'text-[#EC4899]',
};

export function QuickStartCards() {
  const pathname = usePathname() ?? '/';
  const { currentProjectId } = useProjectStore();
  const { isPlaying } = useEditorStore();

  const ctx: CommandContext = useMemo(
    () => ({
      pathname,
      hasProject: !!currentProjectId,
      isPlaying,
    }),
    [pathname, currentProjectId, isPlaying]
  );

  const handleCardClick = (commandId: string) => {
    void commandRegistry.execute(commandId, ctx);
  };

  return (
    <section aria-label="Quick start">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card.commandId)}
              className="group flex flex-col gap-3 rounded-lg border border-border-subtle bg-panel p-5 text-left transition-all duration-fast hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md focus-visible:outline-none focus-visible:shadow-focus"
              aria-label={`${card.title}: ${card.description}`}
            >
              <Icon
                className={`h-7 w-7 ${ACCENT_CLASSES[card.accent]} transition-transform duration-fast group-hover:scale-110`}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="font-display text-sm font-semibold text-text-primary">{card.title}</p>
                <p className="text-2xs leading-relaxed text-text-muted">{card.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
