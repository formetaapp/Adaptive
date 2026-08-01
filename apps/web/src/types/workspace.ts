/**
 * Workspace layout types — UI_SPECIFICATION.md §4, §5, §6
 *
 * Layout is a tree of split nodes and leaf nodes.
 * Leaf nodes hold panels (with optional tabs).
 *
 * Mirrors the architecture doc's MosaicNode shape — when we migrate
 * to a more robust docking library or custom Rust layout engine,
 * the data structure stays the same.
 */

import type { PanelId } from '@/stores/workspaceStore';

export type SplitDirection = 'horizontal' | 'vertical';

export interface LeafNode {
  type: 'leaf';
  /** Active panel in this slot. */
  panelId: PanelId;
  /** Optional tabbed panels in this slot. */
  tabs?: PanelId[];
}

export interface SplitNode {
  type: 'split';
  direction: SplitDirection;
  /** 0..1 — proportion of the first child. */
  ratio: number;
  first: LayoutNode;
  second: LayoutNode;
}

export type LayoutNode = LeafNode | SplitNode;

/**
 * Get all panel IDs referenced in a layout tree.
 */
export function collectPanelIds(node: LayoutNode): PanelId[] {
  if (node.type === 'leaf') {
    return node.tabs ? [node.panelId, ...node.tabs] : [node.panelId];
  }
  return [...collectPanelIds(node.first), ...collectPanelIds(node.second)];
}

/**
 * Find the leaf node containing a given panel.
 */
export function findLeafWithPanel(node: LayoutNode, panelId: PanelId): LeafNode | null {
  if (node.type === 'leaf') {
    if (node.panelId === panelId) return node;
    if (node.tabs?.includes(panelId)) return node;
    return null;
  }
  return findLeafWithPanel(node.first, panelId) ?? findLeafWithPanel(node.second, panelId);
}
