'use client';

import { Cpu, MemoryStick, Activity, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEditorStore } from '@/stores/editorStore';
import { useThemeStore } from '@/stores/themeStore';
import type { EditorProjectContext } from '@/stores/editorStore';
import { PROJECT_TYPE_LABELS } from '@/types/project';

/**
 * StatusBar — UI_SPECIFICATION.md §7.4
 *
 * 28px tall, bottom of editor. Segments:
 * 1. Project name + type (Step 5 addition)
 * 2. Selected node name + count
 * 3. Transform readout (x/y/z)
 * 4. View state (zoom, snap, grid)
 * 5. Theme indicator (Step 5 addition)
 * 6. Performance (FPS, memory, draw calls)
 *
 * During Play mode: status bar accent turns orange.
 */

interface StatusBarProps {
  project?: EditorProjectContext;
}

export function StatusBar({ project }: StatusBarProps) {
  const { statusInfo, isPlaying, selectedNodeIds } = useEditorStore();
  const { resolvedMode, accent, density } = useThemeStore();

  // FPS color: green ≥55, yellow 30-55, red <30
  const fpsColor =
    statusInfo.fps >= 55
      ? 'text-success'
      : statusInfo.fps >= 30
        ? 'text-warning'
        : 'text-destructive';

  return (
    <footer
      role="contentinfo"
      className={cn(
        'flex h-[28px] shrink-0 items-center gap-3 border-t px-3 text-2xs',
        isPlaying
          ? 'border-action/40 bg-action-tint text-text-primary'
          : 'border-border-subtle bg-panel text-text-muted'
      )}
    >
      {/* Project info (Step 5) */}
      {project && (
        <>
          <div className="flex items-center gap-1.5">
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span className="font-semibold uppercase tracking-wide">Project:</span>
            <span className="max-w-32 truncate text-text-secondary">{project.name}</span>
            <span className="text-text-muted">·</span>
            <span>{PROJECT_TYPE_LABELS[project.type]}</span>
          </div>
          <div className="h-3 w-px bg-border-subtle" aria-hidden="true" />
        </>
      )}

      {/* Selected node */}
      <div className="flex items-center gap-1.5">
        <span className="font-semibold uppercase tracking-wide">Selected:</span>
        <span className="text-text-secondary">
          {statusInfo.selectedName ?? 'None'}
        </span>
        {selectedNodeIds.length > 0 && (
          <span className="text-text-muted">({selectedNodeIds.length})</span>
        )}
      </div>

      <div className="h-3 w-px bg-border-subtle" aria-hidden="true" />

      {/* Transform readout */}
      {statusInfo.position && (
        <>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-axis-x">x:{statusInfo.position.x.toFixed(1)}</span>
            <span className="text-axis-y">y:{statusInfo.position.y.toFixed(1)}</span>
            <span className="text-axis-z">z:{statusInfo.position.z.toFixed(1)}</span>
          </div>
          <div className="h-3 w-px bg-border-subtle" aria-hidden="true" />
        </>
      )}

      {/* View state — hidden below sm */}
      <div className="hidden items-center gap-2 font-mono sm:flex">
        <span>Zoom: {100}%</span>
        <span>Snap: {statusInfo.snap ? 'On' : 'Off'}</span>
        <span>Grid: {statusInfo.gridSize}m</span>
      </div>

      <div className="flex-1" />

      {/* Play mode indicator */}
      {isPlaying && (
        <div className="flex items-center gap-1.5 font-semibold text-action">
          <Activity className="h-3 w-3" />
          <span className="uppercase tracking-wide">Play Mode</span>
        </div>
      )}

      {/* Theme indicator (Step 5) — hidden below md */}
      <div className="hidden items-center gap-2 font-mono md:flex">
        <span>{resolvedMode}</span>
        <span className="text-text-muted">·</span>
        <span>{accent}</span>
        <span className="text-text-muted">·</span>
        <span>{density}</span>
      </div>

      <div className="h-3 w-px bg-border-subtle" aria-hidden="true" />

      {/* Performance readout */}
      <div className="flex items-center gap-3 font-mono">
        <span className={cn('flex items-center gap-1', fpsColor)}>
          <Activity className="h-3 w-3" />
          {statusInfo.fps} FPS
        </span>
        <span className="flex items-center gap-1">
          <MemoryStick className="h-3 w-3" />
          {statusInfo.memoryMb} MB
        </span>
        <span className="flex items-center gap-1">
          <Cpu className="h-3 w-3" />
          {statusInfo.drawCalls} draws
        </span>
      </div>
    </footer>
  );
}
