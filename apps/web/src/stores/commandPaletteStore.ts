/**
 * Command palette store — UI_SPECIFICATION.md §13.4, §3.3
 *
 * Holds palette open state, current query, recent commands (history).
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { storage } from '@/lib/persistence/storageAdapter';
import type { CommandId } from '@/types/command';

const HISTORY_KEY = 'aether:command-history';
const MAX_HISTORY = 8;

interface CommandPaletteStore {
  isOpen: boolean;
  query: string;
  history: CommandId[];
  historyLoaded: boolean;

  open: () => void;
  close: () => void;
  toggle: () => void;
  setQuery: (query: string) => void;
  pushHistory: (commandId: CommandId) => Promise<void>;
  loadHistory: () => Promise<void>;
  clearHistory: () => Promise<void>;
}

export const useCommandPaletteStore = create<CommandPaletteStore>()(
  immer((set, get) => ({
    isOpen: false,
    query: '',
    history: [],
    historyLoaded: false,

    open: () =>
      set((state) => {
        state.isOpen = true;
        state.query = '';
      }),

    close: () =>
      set((state) => {
        state.isOpen = false;
        state.query = '';
      }),

    toggle: () =>
      set((state) => {
        state.isOpen = !state.isOpen;
        state.query = '';
      }),

    setQuery: (query) =>
      set((state) => {
        state.query = query;
      }),

    pushHistory: async (commandId) => {
      set((state) => {
        state.history = [commandId, ...state.history.filter((id) => id !== commandId)].slice(
          0,
          MAX_HISTORY
        );
      });
      await storage.set(HISTORY_KEY, get().history);
    },

    loadHistory: async () => {
      if (get().historyLoaded) return;
      const stored = (await storage.get<CommandId[]>(HISTORY_KEY)) ?? [];
      set((state) => {
        state.history = stored.slice(0, MAX_HISTORY);
        state.historyLoaded = true;
      });
    },

    clearHistory: async () => {
      set((state) => {
        state.history = [];
      });
      await storage.remove(HISTORY_KEY);
    },
  }))
);
