/**
 * Activity store — UI_SPECIFICATION.md §14.7
 *
 * Holds the recent activity feed for the dashboard.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { projectManager } from '@/lib/project/ProjectManager';
import type { ActivityEntry } from '@/types/project';

interface ActivityStore {
  activity: ActivityEntry[];
  isLoading: boolean;
  isLoaded: boolean;

  loadActivity: () => Promise<void>;
}

export const useActivityStore = create<ActivityStore>()(
  immer((set) => ({
    activity: [],
    isLoading: false,
    isLoaded: false,

    loadActivity: async () => {
      set((state) => {
        state.isLoading = true;
      });
      try {
        const activity = await projectManager.listActivity(10);
        set((state) => {
          state.activity = activity;
          state.isLoading = false;
          state.isLoaded = true;
        });
      } catch {
        set((state) => {
          state.isLoading = false;
          state.isLoaded = true;
        });
      }
    },
  }))
);
