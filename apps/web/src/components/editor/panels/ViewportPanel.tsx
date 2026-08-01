'use client';

import {
  Move,
  RotateCw,
  Maximize2,
  Grid3x3,
  Magnet,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react';
import { PanelFrame } from '@/components/editor/shell/PanelFrame';
import { PanelEmptyState } from '@/components/common/PanelEmptyState';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useEditorStore, type Tool } from '@/stores/editorStore';

/**
 * ViewportPanel — UI_SPECIFICATION.md §7.2 (viewport toolbar), §5.3
 *
 * The 3D/2D viewport. Empty in Step 2 (no renderer yet).
 * Scene/Game/Visual Script tabs at top. Transform tools (Move/Rotate/Scale).
 * 2D/3D toggle, Grid toggle, Snap toggle.
 */

const TOOLS: ReadonlyArray<{ id: Tool; icon: LucideIcon; label: string; shortcut: string }> = [
  { id: 'move', icon: Move, label: 'Move', shortcut: 'W' },
  { id: 'rotate', icon: RotateCw, label: 'Rotate', shortcut: 'E' },
  { id: 'scale', icon: Maximize2, label: 'Scale', shortcut: 'R' },
];

export function ViewportPanel() {
  const { activeTool, setActiveTool } = useEditorStore();

  return (
    <PanelFrame
      title="Viewport"
      hideHeader
      contentClassName="flex flex-col"
    >
      {/* Viewport toolbar */}
      <div className="flex h-[36px] shrink-0 items-center gap-2 border-b border-border-subtle bg-panel px-2">
        <Tabs defaultValue="scene">
          <TabsList className="border-b-0">
            <TabsTrigger value="scene">Scene</TabsTrigger>
            <TabsTrigger value="game">Game</TabsTrigger>
            <TabsTrigger value="vs">Visual Script</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="h-4 w-px bg-border-subtle" aria-hidden="true" />

        {/* Transform tools (segmented control) */}
        <div
          className="flex items-center gap-0.5 rounded-md bg-surface p-0.5"
          role="group"
          aria-label="Transform tools"
        >
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool.id)}
                aria-pressed={isActive}
                aria-label={`${tool.label} (${tool.shortcut})`}
                title={`${tool.label} (${tool.shortcut})`}
                className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-sm transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:shadow-focus',
                  isActive
                    ? 'bg-accent text-text-inverse'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>

        <div className="h-4 w-px bg-border-subtle" aria-hidden="true" />

        {/* View toggles */}
        <div className="flex items-center gap-0.5">
          <ViewportToggle icon={Grid3x3} label="Toggle grid" defaultActive />
          <ViewportToggle icon={Magnet} label="Toggle snap" defaultActive />
          <ViewportToggle icon={LayoutGrid} label="Layout presets" />
        </div>

        <div className="flex-1" />

        <span className="text-2xs font-mono text-text-muted">PERSPECTIVE</span>
      </div>

      {/* Viewport canvas (empty in Step 2) */}
      <div className="relative flex-1 overflow-hidden bg-app">
        {/* Subtle grid background to suggest 3D space */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(var(--border-subtle) 1px, transparent 1px),
              linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
          }}
          aria-hidden="true"
        />

        {/* Empty state overlay */}
        <div className="relative z-10 flex h-full">
          <PanelEmptyState
            icon={Move}
            title="No scene loaded"
            description="The viewport will display your scene once you add nodes. Try the AI Composition workspace to generate one."
            className="bg-transparent"
          />
        </div>
      </div>
    </PanelFrame>
  );
}

function ViewportToggle({
  icon: Icon,
  label,
  defaultActive = false,
}: {
  icon: LucideIcon;
  label: string;
  defaultActive?: boolean;
}) {
  // Local state for now — wires to real store in Step 5
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={defaultActive}
      className={cn(
        'flex h-6 w-6 items-center justify-center rounded-sm transition-colors duration-fast',
        'text-text-secondary hover:bg-surface-hover hover:text-text-primary',
        'focus-visible:outline-none focus-visible:shadow-focus',
        defaultActive && 'bg-surface-active text-accent'
      )}
    >
      <Icon className="h-3.5 w-3.5" />
    </button>
  );
}
