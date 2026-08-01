'use client';

import { Rocket, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * EmptyDashboardState — UI_SPECIFICATION.md §14.5 (first-run)
 *
 * Shown when user has no projects. Large illustration, welcome text,
 * primary CTA, secondary link to templates.
 */

interface EmptyDashboardStateProps {
  onCreateFirst: () => void;
  onBrowseTemplates: () => void;
}

export function EmptyDashboardState({ onCreateFirst, onBrowseTemplates }: EmptyDashboardStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-surface text-accent">
        <Rocket className="h-10 w-10" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1.5">
        <h2 className="font-display text-2xl font-bold text-text-primary">Welcome to Aether Studio</h2>
        <p className="text-md max-w-md text-text-secondary">
          The Canva of game development. Build 2D and 3D games with AI and drag-and-drop.
        </p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Button variant="primary" size="lg" onClick={onCreateFirst}>
          <Rocket className="h-4 w-4" /> Create Your First Project
        </Button>
        <button
          type="button"
          onClick={onBrowseTemplates}
          className="flex items-center gap-1.5 text-sm text-text-secondary transition-colors duration-fast hover:text-text-primary"
        >
          <FolderOpen className="h-3.5 w-3.5" /> Or browse templates to get started
        </button>
      </div>
    </div>
  );
}
