/**
 * Editor store — UI_SPECIFICATION.md §7 (toolbar), §4.6 (play mode), §16 (empty editor)
 *
 * Holds editor UI state: active tool, play state, panel visibility,
 * project context, loading/error states, etc.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { ProjectMeta, ProjectType } from '@/types/project';

export type Tool = 'select' | 'move' | 'rotate' | 'scale';

export type PanelVisibility = {
  leftSidebar: boolean;
  rightSidebar: boolean;
  bottomPanel: boolean;
  statusBar: boolean;
  fullscreenViewport: boolean;
};

export type EditorLoadState = 'idle' | 'loading' | 'loaded' | 'error';

export interface EditorProjectContext {
  id: string;
  name: string;
  type: ProjectType;
  description?: string;
  sceneCount: number;
  assetCount: number;
}

interface EditorStore {
  // Tool state
  activeTool: Tool;
  // Playback state
  isPlaying: boolean;
  isPaused: boolean;
  // Viewport state
  zoom: number;
  // Panel visibility
  panelVisibility: PanelVisibility;
  // Selection state — wired up in Milestone 2 (core editor)
  selectedNodeIds: string[];
  // Project context (loaded when editor opens)
  project: EditorProjectContext | null;
  loadState: EditorLoadState;
  loadError: string | null;
  // Whether the project has a scene (controls empty editor display)
  hasScene: boolean;
  // Status bar readout
  statusInfo: {
    selectedName: string | null;
    position: { x: number; y: number; z: number } | null;
    snap: boolean;
    gridSize: number;
    fps: number;
    memoryMb: number;
    drawCalls: number;
  };

  // Actions
  setActiveTool: (tool: Tool) => void;
  togglePlay: () => void;
  togglePause: () => void;
  stop: () => void;
  setZoom: (zoom: number) => void;
  togglePanel: (panel: keyof PanelVisibility) => void;
  setPanelVisible: (panel: keyof PanelVisibility, visible: boolean) => void;
  resetLayout: () => void;
  setStatusInfo: (info: Partial<EditorStore['statusInfo']>) => void;
  setProject: (project: EditorProjectContext | null) => void;
  setLoadState: (state: EditorLoadState, error?: string | null) => void;
  setHasScene: (hasScene: boolean) => void;
}

const DEFAULT_PANEL_VISIBILITY: PanelVisibility = {
  leftSidebar: true,
  rightSidebar: true,
  bottomPanel: true,
  statusBar: true,
  fullscreenViewport: false,
};

const DEFAULT_STATUS_INFO = {
  selectedName: null,
  position: null,
  snap: true,
  gridSize: 1,
  fps: 60,
  memoryMb: 124,
  drawCalls: 0,
};

export function projectMetaToContext(meta: ProjectMeta): EditorProjectContext {
  return {
    id: meta.id,
    name: meta.name,
    type: meta.type,
    description: meta.description,
    sceneCount: meta.sceneCount,
    assetCount: meta.assetCount,
  };
}

export const useEditorStore = create<EditorStore>()(
  immer((set) => ({
    activeTool: 'move',
    isPlaying: false,
    isPaused: false,
    zoom: 100,
    panelVisibility: { ...DEFAULT_PANEL_VISIBILITY },
    selectedNodeIds: [],
    project: null,
    loadState: 'idle',
    loadError: null,
    hasScene: false,
    statusInfo: { ...DEFAULT_STATUS_INFO },

    setActiveTool: (tool) =>
      set((state) => {
        state.activeTool = tool;
      }),

    togglePlay: () =>
      set((state) => {
        state.isPlaying = !state.isPlaying;
        state.isPaused = false;
      }),

    togglePause: () =>
      set((state) => {
        if (!state.isPlaying) return;
        state.isPaused = !state.isPaused;
      }),

    stop: () =>
      set((state) => {
        state.isPlaying = false;
        state.isPaused = false;
      }),

    setZoom: (zoom) =>
      set((state) => {
        state.zoom = Math.max(10, Math.min(1000, zoom));
      }),

    togglePanel: (panel) =>
      set((state) => {
        state.panelVisibility[panel] = !state.panelVisibility[panel];
      }),

    setPanelVisible: (panel, visible) =>
      set((state) => {
        state.panelVisibility[panel] = visible;
      }),

    resetLayout: () =>
      set((state) => {
        state.panelVisibility = { ...DEFAULT_PANEL_VISIBILITY };
      }),

    setStatusInfo: (info) =>
      set((state) => {
        Object.assign(state.statusInfo, info);
      }),

    setProject: (project) =>
      set((state) => {
        state.project = project;
      }),

    setLoadState: (loadState, error = null) =>
      set((state) => {
        state.loadState = loadState;
        state.loadError = error;
      }),

    setHasScene: (hasScene) =>
      set((state) => {
        state.hasScene = hasScene;
      }),
  }))
);
