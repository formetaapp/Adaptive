'use client';

import { QuickStartCards } from '@/components/editor/empty/QuickStartCards';
import { EditorRecentActivity } from '@/components/editor/empty/EditorRecentActivity';
import { TipsPanel } from '@/components/editor/empty/TipsPanel';
import type { EditorProjectContext } from '@/stores/editorStore';
import { PROJECT_TYPE_LABELS } from '@/types/project';

/**
 * EmptyEditor — UI_SPECIFICATION.md §16 (Empty Editor)
 *
 * The experience shown when a project is opened for the first time
 * (no scene yet). Replaces the viewport with a welcome experience:
 *
 * - Project name, type, description
 * - Quick Start cards (6 actions)
 * - Recent activity panel
 * - Tips panel (rotating, dismissible)
 *
 * After the user takes any action, the empty state disappears and
 * the standard editor loads.
 */

interface EmptyEditorProps {
  project: EditorProjectContext;
}

export function EmptyEditor({ project }: EmptyEditorProps) {
  return (
    <div
      className="relative h-full w-full overflow-y-auto overflow-x-hidden bg-app"
      role="region"
      aria-label="Empty editor — welcome"
    >
      {/* Subtle grid background to suggest 3D space */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(var(--border-subtle) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-10">
        {/* Hero — project info */}
        <header className="flex flex-col items-center gap-3 text-center">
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
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-3xl font-bold text-text-primary">
              {project.name}
            </h1>
            <div className="flex items-center justify-center gap-2 text-sm text-text-secondary">
              <span className="rounded-sm bg-surface px-2 py-0.5 text-2xs font-semibold text-text-secondary">
                {PROJECT_TYPE_LABELS[project.type]}
              </span>
              <span className="text-text-muted">·</span>
              <span>{project.sceneCount} scene{project.sceneCount !== 1 ? 's' : ''}</span>
              <span className="text-text-muted">·</span>
              <span>{project.assetCount} asset{project.assetCount !== 1 ? 's' : ''}</span>
            </div>
          </div>
          {project.description && (
            <p className="max-w-md text-sm text-text-secondary">{project.description}</p>
          )}
          <p className="text-sm text-text-muted">
            Welcome to your new project. What would you like to do?
          </p>
        </header>

        {/* Quick Start cards */}
        <QuickStartCards />

        {/* Two-column: Recent Activity + Tips */}
        <div className="grid gap-4 md:grid-cols-2">
          <EditorRecentActivity projectId={project.id} />
          <TipsPanel />
        </div>
      </div>
    </div>
  );
}
