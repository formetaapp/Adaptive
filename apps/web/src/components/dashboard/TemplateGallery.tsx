'use client';

import { LayoutTemplate, ChevronRight, type LucideIcon } from 'lucide-react';
import { TEMPLATES, type TemplateMeta } from '@/lib/project/templates';

/**
 * TemplateGallery — UI_SPECIFICATION.md §14.6
 *
 * Horizontal scrollable row of template cards. 220×140px cards with
 * preview image (100px tall), template name, type badge.
 */

interface TemplateGalleryProps {
  onSelectTemplate: (template: TemplateMeta) => void;
}

export function TemplateGallery({ onSelectTemplate }: TemplateGalleryProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-text-primary">Templates</h2>
        <button
          type="button"
          className="flex items-center gap-1 text-sm text-text-secondary transition-colors duration-fast hover:text-text-primary"
        >
          View All <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
        {TEMPLATES.map((template) => {
          const Icon = template.icon;
          return (
            <button
              key={template.id}
              type="button"
              onClick={() => onSelectTemplate(template)}
              className="group flex w-[220px] shrink-0 flex-col gap-2 rounded-lg border border-border-subtle bg-panel p-3 text-left transition-all duration-fast hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md focus-visible:outline-none focus-visible:shadow-focus"
            >
              <div className="relative flex h-[100px] items-center justify-center overflow-hidden rounded-md bg-gradient-to-br from-surface-hover to-surface">
                <Icon
                  className="h-8 w-8 text-text-muted transition-transform duration-slow group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="absolute right-1.5 top-1.5 rounded-sm bg-app/80 px-1.5 py-0.5 text-2xs font-semibold text-text-primary backdrop-blur-sm">
                  {template.type.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold text-text-primary">{template.name}</p>
                <p className="text-2xs text-text-muted">{template.estimatedSize} · {template.sceneCount} scene{template.sceneCount > 1 ? 's' : ''}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// Re-export icon for use elsewhere
export { LayoutTemplate as TemplateIcon };
export type { LucideIcon };
