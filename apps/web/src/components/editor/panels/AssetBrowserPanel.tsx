'use client';

import { Package, Upload, Search, FolderUp, Plus } from 'lucide-react';
import { PanelFrame, PanelAction } from '@/components/editor/shell/PanelFrame';
import { PanelEmptyState } from '@/components/common/PanelEmptyState';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * AssetBrowserPanel — UI_SPECIFICATION.md §11
 *
 * Filter tabs (All / Textures / Meshes / Audio / Anim / Scripts / Other).
 * Grid/list modes. Folder breadcrumb. Empty state in Step 2.
 */

const FILTERS = ['All', 'Textures', 'Meshes', 'Audio', 'Animations', 'Scripts', 'Other'] as const;
type Filter = (typeof FILTERS)[number];

export function AssetBrowserPanel() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  return (
    <PanelFrame
      title="Asset Browser"
      icon={Package}
      actions={
        <>
          <PanelAction icon={Upload} label="Import asset" />
          <PanelAction icon={Plus} label="New folder" />
        </>
      }
    >
      {/* Filter tabs */}
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-border-subtle px-2">
        <div
          className="flex items-center gap-0.5 overflow-x-auto"
          role="tablist"
          aria-label="Asset type filter"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors duration-fast',
                'focus-visible:outline-none focus-visible:shadow-focus',
                activeFilter === filter
                  ? 'bg-accent-tint text-accent'
                  : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        <button
          type="button"
          aria-label="Up one level"
          className="flex h-6 w-6 items-center justify-center rounded-sm text-text-muted transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
        >
          <FolderUp className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Breadcrumb + search */}
      <div className="flex h-8 shrink-0 items-center gap-2 border-b border-border-subtle px-3">
        <span className="text-2xs text-text-muted">Project /</span>
        <div className="flex-1" />
        <Search className="h-3 w-3 text-text-muted" />
        <Input
          type="search"
          placeholder="Search assets…"
          className="h-6 w-40 border-0 bg-transparent px-0 text-xs focus-visible:shadow-none"
          aria-label="Search assets"
        />
      </div>

      {/* Empty state */}
      <PanelEmptyState
        icon={Package}
        title="No assets yet"
        description="Drag files here to import, or use the Import button above. You can also ask AI to generate assets."
        action={{ label: 'Import Asset', onClick: () => undefined }}
        secondaryAction={{ label: 'Generate with AI', onClick: () => undefined }}
      />
    </PanelFrame>
  );
}
