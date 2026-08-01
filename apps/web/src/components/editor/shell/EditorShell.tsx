'use client';

import { useEffect } from 'react';
import { TopBar } from '@/components/editor/shell/TopBar';
import { LeftRail } from '@/components/editor/shell/LeftRail';
import { StatusBar } from '@/components/editor/shell/StatusBar';
import { DockableLayout } from '@/components/editor/shell/DockableLayout';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { WORKSPACE_LAYOUTS } from '@/lib/workspace/layouts';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { useEditorStore } from '@/stores/editorStore';
import type { PanelId } from '@/stores/workspaceStore';
import type { EditorProjectContext } from '@/stores/editorStore';

import { SceneHierarchyPanel } from '@/components/editor/panels/SceneHierarchyPanel';
import { InspectorPanel } from '@/components/editor/panels/InspectorPanel';
import { ViewportPanel } from '@/components/editor/panels/ViewportPanel';
import { AssetBrowserPanel } from '@/components/editor/panels/AssetBrowserPanel';
import { ConsolePanel } from '@/components/editor/panels/ConsolePanel';
import {
  AnimationTimelinePanel,
  AIAssistantPanel,
  VisualScriptPanel,
  BuildTargetsPanel,
  BuildOutputPanel,
} from '@/components/editor/panels/SecondaryPanels';

/**
 * EditorShell — UI_SPECIFICATION.md §4 (workspaces), §7 (toolbar), §16 (empty editor)
 *
 * Top-level layout container. Composes:
 * - TopBar (48px)
 * - Body: LeftRail (48px) + DockableLayout (fills)
 * - StatusBar (28px)
 *
 * When hasScene is false, the viewport panel is replaced by the
 * EmptyEditor welcome experience (UI_SPECIFICATION.md §16).
 */

interface EditorShellProps {
  projectName: string;
  project?: EditorProjectContext;
  hasScene?: boolean;
  emptyEditor?: React.ReactNode;
}

const PANEL_REGISTRY: Record<PanelId, () => React.ReactNode> = {
  'scene-hierarchy': () => <SceneHierarchyPanel />,
  inspector: () => <InspectorPanel />,
  viewport: () => <ViewportPanel />,
  'asset-browser': () => <AssetBrowserPanel />,
  'animation-timeline': () => <AnimationTimelinePanel />,
  console: () => <ConsolePanel />,
  'ai-assistant': () => <AIAssistantPanel />,
  'visual-script': () => <VisualScriptPanel />,
  'build-targets': () => <BuildTargetsPanel />,
  'build-output': () => <BuildOutputPanel />,
};

export function EditorShell({
  projectName,
  project,
  hasScene = false,
  emptyEditor,
}: EditorShellProps) {
  const { activeWorkspaceId } = useWorkspaceStore();
  const { panelVisibility, togglePanel, setStatusInfo } = useEditorStore();

  // Update status bar with project context
  useEffect(() => {
    if (project) {
      setStatusInfo({
        selectedName: null,
      });
    }
  }, [project, setStatusInfo]);

  // Apply Ctrl+B / Ctrl+J / Ctrl+. global shortcuts (Step 2 baseline)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;

      if (e.key === 'b' && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        togglePanel('leftSidebar');
      } else if (e.key === 'j' && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        togglePanel('bottomPanel');
      } else if (e.key === '.' && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        togglePanel('fullscreenViewport');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [togglePanel]);

  const layout = WORKSPACE_LAYOUTS[activeWorkspaceId];

  const renderPanel = (panelId: string): React.ReactNode => {
    // If no scene and this is the viewport, show the EmptyEditor
    if (!hasScene && panelId === 'viewport' && emptyEditor) {
      return <ErrorBoundary>{emptyEditor}</ErrorBoundary>;
    }

    const renderer = PANEL_REGISTRY[panelId as PanelId];
    if (!renderer) {
      return (
        <div className="flex h-full items-center justify-center p-4 text-xs text-text-muted">
          Unknown panel: {panelId}
        </div>
      );
    }
    return <ErrorBoundary>{renderer()}</ErrorBoundary>;
  };

  // Fullscreen viewport mode
  if (panelVisibility.fullscreenViewport) {
    return (
      <div className="flex h-screen flex-col bg-app text-text-primary">
        <TopBar projectName={projectName} />
        <div className="flex flex-1 overflow-hidden">
          <LeftRail />
          <main id="main-content" className="flex-1 overflow-hidden">
            <ErrorBoundary>
              {!hasScene && emptyEditor ? (
                emptyEditor
              ) : (
                <ViewportPanel />
              )}
            </ErrorBoundary>
          </main>
        </div>
        <StatusBar project={project} />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-app text-text-primary">
      <TopBar projectName={projectName} />

      <div className="flex flex-1 overflow-hidden">
        {/* Left rail — always visible */}
        {panelVisibility.leftSidebar && <LeftRail />}

        {/* Main editor area — relative container so DockableLayout can absolute-fill */}
        <main
          id="main-content"
          className="relative flex-1 overflow-hidden"
        >
          <ErrorBoundary>
            <DockableLayout node={layout} renderPanel={renderPanel} />
          </ErrorBoundary>
        </main>
      </div>

      {panelVisibility.statusBar && <StatusBar project={project} />}
    </div>
  );
}
