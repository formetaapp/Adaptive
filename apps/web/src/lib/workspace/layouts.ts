/**
 * Workspace layout definitions — UI_SPECIFICATION.md §4
 *
 * One layout per built-in workspace. Each layout is a tree of split nodes
 * and leaf nodes that the DockableLayout renders.
 */

import type { LayoutNode } from '@/types/workspace';
import type { WorkspaceId } from '@/stores/workspaceStore';

/**
 * Editing workspace (default) — UI_SPECIFICATION.md §4.1
 *
 * Top bar (rendered separately) +
 * [LeftRail (separate) + Hierarchy | Viewport | Inspector] +
 * [Console / Timeline / AI Prompt] +
 * StatusBar (separate)
 */
const editingLayout: LayoutNode = {
  type: 'split',
  direction: 'vertical',
  ratio: 0.72,
  first: {
    type: 'split',
    direction: 'horizontal',
    ratio: 0.22,
    first: { type: 'leaf', panelId: 'scene-hierarchy' },
    second: {
      type: 'split',
      direction: 'horizontal',
      ratio: 0.68,
      first: { type: 'leaf', panelId: 'viewport' },
      second: { type: 'leaf', panelId: 'inspector' },
    },
  },
  second: { type: 'leaf', panelId: 'console' },
};

/**
 * Animation workspace — UI_SPECIFICATION.md §4.2
 *
 * Smaller viewport, expanded timeline below.
 */
const animationLayout: LayoutNode = {
  type: 'split',
  direction: 'vertical',
  ratio: 0.4,
  first: {
    type: 'split',
    direction: 'horizontal',
    ratio: 0.22,
    first: { type: 'leaf', panelId: 'scene-hierarchy' },
    second: {
      type: 'split',
      direction: 'horizontal',
      ratio: 0.68,
      first: { type: 'leaf', panelId: 'viewport' },
      second: { type: 'leaf', panelId: 'inspector' },
    },
  },
  second: { type: 'leaf', panelId: 'animation-timeline' },
};

/**
 * AI Composition workspace — UI_SPECIFICATION.md §4.3
 *
 * AI Assistant panel prominent on the left.
 */
const aiCompositionLayout: LayoutNode = {
  type: 'split',
  direction: 'horizontal',
  ratio: 0.28,
  first: { type: 'leaf', panelId: 'ai-assistant' },
  second: {
    type: 'split',
    direction: 'horizontal',
    ratio: 0.7,
    first: { type: 'leaf', panelId: 'viewport' },
    second: { type: 'leaf', panelId: 'inspector' },
  },
};

/**
 * Visual Scripting workspace — UI_SPECIFICATION.md §4.4
 *
 * Node graph canvas in the center.
 */
const visualScriptingLayout: LayoutNode = {
  type: 'split',
  direction: 'horizontal',
  ratio: 0.22,
  first: { type: 'leaf', panelId: 'scene-hierarchy' },
  second: {
    type: 'split',
    direction: 'horizontal',
    ratio: 0.72,
    first: { type: 'leaf', panelId: 'visual-script' },
    second: { type: 'leaf', panelId: 'inspector' },
  },
};

/**
 * Build & Publish workspace — UI_SPECIFICATION.md §4.5
 */
const buildPublishLayout: LayoutNode = {
  type: 'split',
  direction: 'horizontal',
  ratio: 0.35,
  first: { type: 'leaf', panelId: 'build-targets' },
  second: { type: 'leaf', panelId: 'build-output' },
};

export const WORKSPACE_LAYOUTS: Record<WorkspaceId, LayoutNode> = {
  editing: editingLayout,
  animation: animationLayout,
  'ai-composition': aiCompositionLayout,
  'visual-scripting': visualScriptingLayout,
  'build-publish': buildPublishLayout,
};
