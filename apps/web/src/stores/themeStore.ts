/**
 * Theme store — UI_SPECIFICATION.md §4 (state management), §18.2.1 (Appearance)
 *
 * Holds user's theme preferences. Persists to localStorage. Listens to OS
 * preference changes when mode === 'system'.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type {
  AccentName,
  DensityName,
  ResolvedThemeMode,
  ThemeActions,
  ThemeMode,
  ThemeState,
} from '@/types/theme';
import {
  applyTheme,
  loadPersistedTheme,
  persistTheme,
  resolveSystemTheme,
  resolveTheme,
  subscribeToReducedMotionChanges,
  subscribeToSystemThemeChanges,
} from '@/lib/theme/themeManager';

interface ThemeStore extends ThemeState, ThemeActions {
  /** True until initial hydration from localStorage completes. */
  hydrated: boolean;
  /** Initialize the store from localStorage. Call once on app mount. */
  hydrate: () => () => void;
}

const initialState: ThemeState = {
  mode: 'dark',
  resolvedMode: 'dark',
  accent: 'teal',
  density: 'comfortable',
  reducedMotion: false,
};

export const useThemeStore = create<ThemeStore>()(
  immer((set, get) => ({
    ...initialState,
    hydrated: false,

    hydrate: () => {
      if (get().hydrated) return () => undefined;

      const persisted = loadPersistedTheme();
      const resolved = resolveTheme(persisted.mode);

      set((state) => {
        state.mode = persisted.mode;
        state.resolvedMode = resolved;
        state.accent = persisted.accent;
        state.density = persisted.density;
        state.reducedMotion = persisted.reducedMotion;
        state.hydrated = true;
      });

      applyTheme(persisted.mode, persisted.accent, persisted.density, persisted.reducedMotion);

      // Subscribe to OS preference changes
      const unsubSystem = subscribeToSystemThemeChanges(() => {
        const currentMode = get().mode;
        if (currentMode === 'system') {
          get().syncWithSystem();
        }
      });

      const unsubReduced = subscribeToReducedMotionChanges(() => {
        // Re-apply theme so reduced-motion attribute updates
        const { mode, accent, density, reducedMotion } = get();
        applyTheme(mode, accent, density, reducedMotion);
      });

      return () => {
        unsubSystem();
        unsubReduced();
      };
    },

    setMode: (mode: ThemeMode) => {
      const resolved: ResolvedThemeMode = mode === 'system' ? resolveSystemTheme() : mode;
      set((state) => {
        state.mode = mode;
        state.resolvedMode = resolved;
      });
      const { accent, density, reducedMotion } = get();
      applyTheme(mode, accent, density, reducedMotion);
      persistTheme({ mode, accent, density, reducedMotion });
    },

    setAccent: (accent: AccentName) => {
      set((state) => {
        state.accent = accent;
      });
      const { mode, density, reducedMotion } = get();
      applyTheme(mode, accent, density, reducedMotion);
      persistTheme({ mode, accent, density, reducedMotion });
    },

    setDensity: (density: DensityName) => {
      set((state) => {
        state.density = density;
      });
      const { mode, accent, reducedMotion } = get();
      applyTheme(mode, accent, density, reducedMotion);
      persistTheme({ mode, accent, density, reducedMotion });
    },

    setReducedMotion: (reducedMotion: boolean) => {
      set((state) => {
        state.reducedMotion = reducedMotion;
      });
      const { mode, accent, density } = get();
      applyTheme(mode, accent, density, reducedMotion);
      persistTheme({ mode, accent, density, reducedMotion });
    },

    syncWithSystem: () => {
      const currentMode = get().mode;
      if (currentMode !== 'system') return;
      const resolved = resolveSystemTheme();
      set((state) => {
        state.resolvedMode = resolved;
      });
      const { accent, density, reducedMotion } = get();
      applyTheme(currentMode, accent, density, reducedMotion);
    },
  }))
);
