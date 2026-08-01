'use client';

import { Film, Sparkles, Workflow, Rocket, Terminal } from 'lucide-react';
import { PanelFrame, PanelAction } from '@/components/editor/shell/PanelFrame';
import { PanelEmptyState } from '@/components/common/PanelEmptyState';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Send, Paperclip, Target } from 'lucide-react';

/**
 * AnimationTimelinePanel — UI_SPECIFICATION.md §12
 *
 * Transport bar, track list, time ruler, curve editor.
 * Empty in Step 2 (no animation system yet).
 */

export function AnimationTimelinePanel() {
  return (
    <PanelFrame
      title="Animation Timeline"
      icon={Film}
      actions={<PanelAction icon={Film} label="New clip" />}
      footer="Frame: 0 / 0"
    >
      <PanelEmptyState
        icon={Film}
        title="No animation clips"
        description="Select a node and click Record, or create a new animation clip."
        action={{ label: 'New Clip', onClick: () => undefined }}
        secondaryAction={{ label: 'Generate with AI', onClick: () => undefined }}
      />
    </PanelFrame>
  );
}

/**
 * AIAssistantPanel — UI_SPECIFICATION.md §13
 *
 * Chat history + prompt input + mode selector.
 * Empty in Step 2 (no AI integration yet — Milestone 5).
 */

const AI_MODES = ['Full Orchestration', 'Sculptor', 'Illustrator', 'Maestro', 'Architect'] as const;

export function AIAssistantPanel() {
  return (
    <PanelFrame
      title="AI Assistant"
      icon={Sparkles}
      actions={<PanelAction icon={Target} label="Context settings" />}
      footer="AI ships in Milestone 5"
    >
      <div className="flex h-full flex-col">
        {/* Mode selector */}
        <div className="flex h-9 shrink-0 items-center gap-2 border-b border-border-subtle px-3">
          <span className="text-2xs font-semibold uppercase tracking-wide text-text-muted">
            Mode
          </span>
          <Select defaultValue="Full Orchestration">
            <SelectTrigger className="h-6 w-44 text-xs" aria-label="AI mode">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {AI_MODES.map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {mode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Chat history (empty) */}
        <div className="flex-1 overflow-auto p-4">
          <PanelEmptyState
            icon={Sparkles}
            title="AI ships in Milestone 5"
            description="In the meantime, your scene editing happens through the Hierarchy and Inspector panels."
            className="bg-transparent"
          />
        </div>

        {/* Prompt input (disabled in Step 2) */}
        <div className="shrink-0 border-t border-border-subtle p-3">
          <div className="flex items-end gap-2 rounded-md border border-border-subtle bg-surface p-2 opacity-60">
            <button
              type="button"
              disabled
              aria-label="Attach file"
              className="flex h-7 w-7 items-center justify-center rounded-sm text-text-muted"
            >
              <Paperclip className="h-3.5 w-3.5" />
            </button>
            <textarea
              disabled
              placeholder="AI ships in Milestone 5…"
              rows={2}
              className="flex-1 resize-none bg-transparent text-xs text-text-primary placeholder:text-text-muted focus:outline-none"
              aria-label="AI prompt input"
            />
            <Button variant="primary" size="icon-sm" disabled aria-label="Send prompt">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

/**
 * VisualScriptPanel — UI_SPECIFICATION.md §4.4 (visual scripting workspace)
 *
 * Node graph canvas. Empty in Step 2 (no visual scripting yet — Milestone 4).
 */

export function VisualScriptPanel() {
  return (
    <PanelFrame
      title="Visual Script"
      icon={Workflow}
      actions={<PanelAction icon={Workflow} label="Add node" />}
    >
      <PanelEmptyState
        icon={Workflow}
        title="No visual scripts"
        description="Visual scripting ships in Milestone 4. Select a node and create a script to get started."
        action={{ label: 'New Script', onClick: () => undefined }}
      />
    </PanelFrame>
  );
}

/**
 * BuildTargetsPanel — UI_SPECIFICATION.md §4.5 (build & publish workspace)
 *
 * List of build targets (Web, Windows, macOS, Linux, Android, iOS).
 * Empty in Step 2 (no build pipeline yet — Milestone 6).
 */

const BUILD_TARGETS = ['Web (HTML5)', 'Windows (.exe)', 'macOS (.app)', 'Linux (.AppImage)', 'Android (.apk)', 'iOS (.ipa)'] as const;

export function BuildTargetsPanel() {
  return (
    <PanelFrame
      title="Build Targets"
      icon={Rocket}
      actions={<PanelAction icon={Rocket} label="Build selected" />}
    >
      <div className="flex flex-col gap-2 p-3">
        <p className="text-xs text-text-muted">
          Build pipeline ships in Milestone 6. Configure your targets below — they will be ready when the build system launches.
        </p>
        {BUILD_TARGETS.map((target) => (
          <label
            key={target}
            className="flex items-center gap-3 rounded-md border border-border-subtle bg-surface px-3 py-2 text-sm text-text-primary"
          >
            <input
              type="checkbox"
              defaultChecked={target.startsWith('Web') || target.startsWith('Windows')}
              className="h-3.5 w-3.5 rounded-sm border-border-strong accent-accent"
            />
            <span className="flex-1">{target}</span>
            <span className="text-2xs text-text-muted">~12 MB</span>
          </label>
        ))}
      </div>
    </PanelFrame>
  );
}

/**
 * BuildOutputPanel — UI_SPECIFICATION.md §4.5
 *
 * Console showing build progress. Empty in Step 2.
 */

export function BuildOutputPanel() {
  return (
    <PanelFrame
      title="Build Output"
      icon={Terminal}
    >
      <div className="flex flex-1 items-center justify-center p-6">
        <p className="font-mono text-xs text-text-muted">
          Build pipeline ships in Milestone 6. Output will appear here when you trigger a build.
        </p>
      </div>
    </PanelFrame>
  );
}
