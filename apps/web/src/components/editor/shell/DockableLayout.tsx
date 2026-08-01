'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { LayoutNode, SplitDirection } from '@/types/workspace';

/**
 * DockableLayout — UI_SPECIFICATION.md §5 (panel system), §6 (docking)
 *
 * Recursive split-pane layout. Renders a tree of split nodes and leaf nodes.
 * Each leaf renders a panel via the provided `renderPanel` callback.
 *
 * Implementation: ALL panes and resize handles are positioned absolutely
 * within a SINGLE relative container. No nested positioning contexts.
 * Each pane receives explicit percentage bounds (x, y, w, h) that are
 * relative to the outer container, not to any intermediate parent.
 *
 * Features implemented in Step 2:
 * - Recursive split rendering (horizontal + vertical)
 * - Drag-resize between splits (live, no preview)
 * - Min size enforcement (10% / 90%)
 * - Double-click resize handle = reset to 50/50
 *
 * Features deferred to later steps:
 * - Drag panel headers to redock (Step 4)
 * - Tab stacking (Step 4)
 * - Float panels (Step 4)
 * - Drop zones (Step 4)
 */

const MIN_RATIO = 0.1;
const MAX_RATIO = 0.9;
const DEFAULT_RATIO = 0.5;
const RESIZE_HANDLE_PX = 8; // 8px hit area, 1px visual line

interface DockableLayoutProps {
  node: LayoutNode;
  renderPanel: (panelId: string) => ReactNode;
}

/** Bounds in percentage units (0-100), relative to the outer container. */
interface Bounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function DockableLayout({ node, renderPanel }: DockableLayoutProps) {
  return (
    <div
      className="overflow-hidden bg-app"
      style={{ position: 'absolute', inset: 0 }}
    >
      <NodeRenderer node={node} renderPanel={renderPanel} bounds={{ x: 0, y: 0, w: 100, h: 100 }} />
    </div>
  );
}

interface NodeRendererProps {
  node: LayoutNode;
  renderPanel: (panelId: string) => ReactNode;
  bounds: Bounds;
}

function NodeRenderer({ node, renderPanel, bounds }: NodeRendererProps) {
  if (node.type === 'leaf') {
    return (
      <Pane bounds={bounds}>
        <div className="h-full w-full overflow-hidden">{renderPanel(node.panelId)}</div>
      </Pane>
    );
  }

  return (
    <SplitRenderer
      direction={node.direction}
      ratio={node.ratio}
      bounds={bounds}
      node={node}
      renderPanel={renderPanel}
    />
  );
}

interface SplitRendererProps {
  direction: SplitDirection;
  ratio: number;
  bounds: Bounds;
  node: Extract<LayoutNode, { type: 'split' }>;
  renderPanel: (panelId: string) => ReactNode;
}

function SplitRenderer({ direction, ratio, bounds, node, renderPanel }: SplitRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentRatio, setCurrentRatio] = useState(ratio);

  // Sync state when prop changes (workspace switch)
  useEffect(() => {
    setCurrentRatio(ratio);
  }, [ratio]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (!(e.buttons & 1)) return; // only when left mouse is held
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let newRatio: number;
      if (direction === 'horizontal') {
        newRatio = (e.clientX - rect.left) / rect.width;
      } else {
        newRatio = (e.clientY - rect.top) / rect.height;
      }
      setCurrentRatio(Math.max(MIN_RATIO, Math.min(MAX_RATIO, newRatio)));
    },
    [direction]
  );

  const handleDoubleClick = useCallback(() => {
    setCurrentRatio(DEFAULT_RATIO);
  }, []);

  const isHorizontal = direction === 'horizontal';

  // Compute child bounds — ABSOLUTE percentages relative to outer container
  const firstBounds: Bounds = isHorizontal
    ? { x: bounds.x, y: bounds.y, w: bounds.w * currentRatio, h: bounds.h }
    : { x: bounds.x, y: bounds.y, w: bounds.w, h: bounds.h * currentRatio };

  const secondBounds: Bounds = isHorizontal
    ? {
        x: bounds.x + bounds.w * currentRatio,
        y: bounds.y,
        w: bounds.w * (1 - currentRatio),
        h: bounds.h,
      }
    : {
        x: bounds.x,
        y: bounds.y + bounds.h * currentRatio,
        w: bounds.w,
        h: bounds.h * (1 - currentRatio),
      };

  // Handle position — centered on the split line
  const handleStyle: React.CSSProperties = isHorizontal
    ? {
        position: 'absolute',
        left: `${bounds.x + bounds.w * currentRatio}%`,
        top: `${bounds.y}%`,
        width: `${RESIZE_HANDLE_PX}px`,
        height: `${bounds.h}%`,
        marginLeft: `-${RESIZE_HANDLE_PX / 2}px`,
        cursor: 'col-resize',
        zIndex: 10,
      }
    : {
        position: 'absolute',
        left: `${bounds.x}%`,
        top: `${bounds.y + bounds.h * currentRatio}%`,
        width: `${bounds.w}%`,
        height: `${RESIZE_HANDLE_PX}px`,
        marginTop: `-${RESIZE_HANDLE_PX / 2}px`,
        cursor: 'row-resize',
        zIndex: 10,
      };

  return (
    <>
      {/* Invisible tracking container — gives us a rect to compute pointer ratio */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          left: `${bounds.x}%`,
          top: `${bounds.y}%`,
          width: `${bounds.w}%`,
          height: `${bounds.h}%`,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      {/* First pane */}
      <NodeRenderer node={node.first} renderPanel={renderPanel} bounds={firstBounds} />

      {/* Second pane */}
      <NodeRenderer node={node.second} renderPanel={renderPanel} bounds={secondBounds} />

      {/* Resize handle — on top, interactive */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onDoubleClick={handleDoubleClick}
        aria-label={`Resize ${isHorizontal ? 'horizontal' : 'vertical'} split`}
        aria-orientation={isHorizontal ? 'vertical' : 'horizontal'}
        role="separator"
        className="flex items-center justify-center bg-transparent transition-colors duration-fast hover:bg-accent/20 focus-visible:bg-accent/40"
        style={handleStyle}
      >
        <span
          className={cn(
            'bg-border-subtle transition-colors duration-fast',
            isHorizontal ? 'h-full w-px' : 'h-px w-full'
          )}
        />
      </button>
    </>
  );
}

/** A single absolutely-positioned pane. */
function Pane({ bounds, children }: { bounds: Bounds; children: ReactNode }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        position: 'absolute',
        left: `${bounds.x}%`,
        top: `${bounds.y}%`,
        width: `${bounds.w}%`,
        height: `${bounds.h}%`,
      }}
    >
      {children}
    </div>
  );
}
