'use client';

import { Terminal, Trash2, ChevronsDownUp, AlignJustify } from 'lucide-react';
import { PanelFrame, PanelAction } from '@/components/editor/shell/PanelFrame';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

/**
 * ConsolePanel — UI_SPECIFICATION.md §5 (bottom panel)
 *
 * Tabbed bottom panel: Console / Animation Timeline / AI Prompt / Build Output.
 * Console shows monospace log output with timestamps.
 * Empty in Step 2 (no engine output yet).
 */

export function ConsolePanel() {
  return (
    <PanelFrame
      title="Console"
      icon={Terminal}
      actions={
        <>
          <PanelAction icon={AlignJustify} label="Collapse duplicates" />
          <PanelAction icon={ChevronsDownUp} label="Clear on play" />
          <PanelAction icon={Trash2} label="Clear console" />
        </>
      }
      tabs={
        <Tabs defaultValue="console">
          <TabsList className="border-b-0">
            <TabsTrigger value="console">&gt; Console</TabsTrigger>
            <TabsTrigger value="timeline">Animation Timeline</TabsTrigger>
            <TabsTrigger value="ai-prompt">AI Prompt</TabsTrigger>
            <TabsTrigger value="build">Build Output</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    >
      <div className="flex h-full flex-col">
        {/* Empty console state */}
        <div className="flex flex-1 items-center justify-center p-6">
          <p className="font-mono text-xs text-text-muted">
            No log output yet. Console will show engine messages when you press Play.
          </p>
        </div>
      </div>
    </PanelFrame>
  );
}
