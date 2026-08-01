/**
 * Workspace store — UI_SPECIFICATION.md §4 (workspaces), §5 (panel system)
 *
 * Holds the active workspace and the per-project layout state.
 * Built-in workspaces: Editing, Animation, AI Composition, Visual Scripting, Build & Publish.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export type WorkspaceId =
  | 'editing'
  | 'animation'
  | 'ai-composition'
  | 'visual-scripting'
  | 'build-publish';

export type PanelId =
  | 'scene-hierarchy'
  | 'inspector'
  | 'viewport'
  | 'asset-browser'
  | 'animation-timeline'
  | 'console'
  | 'ai-assistant'
  | 'visual-script'
  | 'build-targets'
  | 'build-output';

export interface Workspace {
  id: WorkspaceId;
  name: string;
  icon: string; // lucide icon name
  description: string;
  isBuiltIn: boolean;
}

export const BUILT_IN_WORKSPACES: readonly Workspace[] = [
  {
    id: 'editing',
    name: 'Editing',
    icon: 'box',
    description: 'Build scenes, place objects',
    isBuiltIn: true,
  },
  {
    id: 'animation',
    name: 'Animation',
    icon: 'film',
    description: 'Author animations',
    isBuiltIn: true,
  },
  {
    id: 'ai-composition',
    name: 'AI Composition',
    icon: 'sparkles',
    description: 'Prompt-driven scene building',
    isBuiltIn: true,
  },
  {
    id: 'visual-scripting',
    name: 'Visual Scripting',
    icon: 'workflow',
    description: 'Author visual scripts',
    isBuiltIn: true,
  },
  {
    id: 'build-publish',
    name: 'Build & Publish',
    icon: 'rocket',
    description: 'Export configuration',
    isBuiltIn: true,
  },
] as const;

interface WorkspaceStore {
  activeWorkspaceId: WorkspaceId;
  workspaces: Workspace[];
  // Future: per-project custom layouts keyed by projectId

  setActiveWorkspace: (workspaceId: WorkspaceId) => void;
  getActiveWorkspace: () => Workspace;
}

export const useWorkspaceStore = create<WorkspaceStore>()(
  immer((set, get) => ({
    activeWorkspaceId: 'editing',
    workspaces: [...BUILT_IN_WORKSPACES],

    setActiveWorkspace: (workspaceId) =>
      set((state) => {
        state.activeWorkspaceId = workspaceId;
      }),

    getActiveWorkspace: () => {
      const { workspaces, activeWorkspaceId } = get();
      return workspaces.find((w) => w.id === activeWorkspaceId) ?? workspaces[0]!;
    },
  }))
);
