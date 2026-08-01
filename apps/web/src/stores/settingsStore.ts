/**
 * Settings store — UI_SPECIFICATION.md §18 (settings), §18.2.2 (editor)
 *
 * Holds all user preferences EXCEPT theme (which has its own store).
 * Persists to localStorage.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { storage } from '@/lib/persistence/storageAdapter';

const SETTINGS_KEY = 'aether:settings';

export type AutoSaveInterval = 'off' | '30s' | '1m' | '5m';
export type DefaultViewportMode = '2d' | '3d';
export type DefaultWorkspaceId =
  | 'editing'
  | 'animation'
  | 'ai-composition'
  | 'visual-scripting'
  | 'build-publish';

export interface EditorSettings {
  autoSaveInterval: AutoSaveInterval;
  showGrid: boolean;
  gridSize: number; // meters
  snapToGrid: boolean;
  snapRotation: number; // degrees
  defaultViewportMode: DefaultViewportMode;
  defaultWorkspace: DefaultWorkspaceId;
  confirmBeforeDelete: boolean;
  showTooltips: boolean;
  tabSize: 2 | 4;
}

export interface AiSettings {
  modelPreference: 'auto' | 'best' | 'fastest' | 'local';
  autoExecuteSafePlans: boolean;
  includeSelectionInContext: boolean;
  includeRecentEditsInContext: boolean;
  voiceInput: boolean;
}

interface SettingsStore extends EditorSettings, AiSettings {
  loaded: boolean;
  load: () => Promise<void>;
  updateEditor: (patch: Partial<EditorSettings>) => void;
  updateAi: (patch: Partial<AiSettings>) => void;
  resetToDefaults: () => Promise<void>;
}

const DEFAULT_EDITOR: EditorSettings = {
  autoSaveInterval: '1m',
  showGrid: true,
  gridSize: 1,
  snapToGrid: true,
  snapRotation: 15,
  defaultViewportMode: '3d',
  defaultWorkspace: 'editing',
  confirmBeforeDelete: true,
  showTooltips: true,
  tabSize: 2,
};

const DEFAULT_AI: AiSettings = {
  modelPreference: 'auto',
  autoExecuteSafePlans: false,
  includeSelectionInContext: true,
  includeRecentEditsInContext: true,
  voiceInput: false,
};

export const useSettingsStore = create<SettingsStore>()(
  immer((set, get) => ({
    ...DEFAULT_EDITOR,
    ...DEFAULT_AI,
    loaded: false,

    load: async () => {
      if (get().loaded) return;
      const stored = await storage.get<Partial<EditorSettings & AiSettings>>(SETTINGS_KEY);
      set((state) => {
        if (stored) {
          Object.assign(state, {
            ...DEFAULT_EDITOR,
            ...DEFAULT_AI,
            ...stored,
          });
        }
        state.loaded = true;
      });
    },

    updateEditor: (patch) => {
      set((state) => {
        Object.assign(state, patch);
      });
      void persistSettings(get());
    },

    updateAi: (patch) => {
      set((state) => {
        Object.assign(state, patch);
      });
      void persistSettings(get());
    },

    resetToDefaults: async () => {
      set((state) => {
        Object.assign(state, DEFAULT_EDITOR, DEFAULT_AI);
      });
      await persistSettings(get());
    },
  }))
);

async function persistSettings(state: EditorSettings & AiSettings): Promise<void> {
  await storage.set(SETTINGS_KEY, {
    autoSaveInterval: state.autoSaveInterval,
    showGrid: state.showGrid,
    gridSize: state.gridSize,
    snapToGrid: state.snapToGrid,
    snapRotation: state.snapRotation,
    defaultViewportMode: state.defaultViewportMode,
    defaultWorkspace: state.defaultWorkspace,
    confirmBeforeDelete: state.confirmBeforeDelete,
    showTooltips: state.showTooltips,
    tabSize: state.tabSize,
    modelPreference: state.modelPreference,
    autoExecuteSafePlans: state.autoExecuteSafePlans,
    includeSelectionInContext: state.includeSelectionInContext,
    includeRecentEditsInContext: state.includeRecentEditsInContext,
    voiceInput: state.voiceInput,
  });
}
