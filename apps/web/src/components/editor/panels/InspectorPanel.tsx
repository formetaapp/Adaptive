'use client';

import { SlidersHorizontal, Plus } from 'lucide-react';
import { PanelFrame, PanelAction } from '@/components/editor/shell/PanelFrame';
import { PanelEmptyState } from '@/components/common/PanelEmptyState';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

/**
 * InspectorPanel — UI_SPECIFICATION.md §10
 *
 * Properties of selected node(s). Tabs: Inspector / Assets / Terrain.
 * Empty state when nothing is selected.
 */

export function InspectorPanel() {
  return (
    <PanelFrame
      title="Inspector"
      icon={SlidersHorizontal}
      actions={
        <>
          <PanelAction icon={Plus} label="Add component" />
        </>
      }
      tabs={
        <Tabs defaultValue="inspector">
          <TabsList className="border-b-0">
            <TabsTrigger value="inspector">Inspector</TabsTrigger>
            <TabsTrigger value="assets">Assets</TabsTrigger>
            <TabsTrigger value="terrain">Terrain</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    >
      <PanelEmptyState
        icon={SlidersHorizontal}
        title="Nothing selected"
        description="Select a node in the hierarchy or viewport to edit its properties."
        secondaryAction={{ label: 'Browse Assets Instead', onClick: () => undefined }}
      />
    </PanelFrame>
  );
}
