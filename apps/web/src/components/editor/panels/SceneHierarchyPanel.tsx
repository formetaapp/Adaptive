'use client';

import { Boxes, Plus, Search } from 'lucide-react';
import { PanelFrame, PanelAction } from '@/components/editor/shell/PanelFrame';
import { PanelEmptyState } from '@/components/common/PanelEmptyState';

/**
 * SceneHierarchyPanel — UI_SPECIFICATION.md §9
 *
 * Tree of nodes in the current scene. Empty state in Step 2.
 * Full tree implementation in Milestone 2.
 */

export function SceneHierarchyPanel() {
  return (
    <PanelFrame
      title="Scene Hierarchy"
      icon={Boxes}
      actions={
        <>
          <PanelAction icon={Search} label="Search hierarchy" />
          <PanelAction icon={Plus} label="Add node" />
        </>
      }
      footer="0 nodes"
    >
      <PanelEmptyState
        icon={Boxes}
        title="Your scene is empty"
        description="Add your first node to get started, or ask AI to build a scene."
        action={{ label: 'Add Node', onClick: () => undefined }}
        secondaryAction={{ label: 'Ask AI to build a scene', onClick: () => undefined }}
      />
    </PanelFrame>
  );
}
