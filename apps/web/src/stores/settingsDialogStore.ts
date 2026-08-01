/**
 * Settings dialog store — UI_SPECIFICATION.md §18
 *
 * Holds open state + active tab. Allows opening the settings dialog
 * from anywhere via the global UI event bus.
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export type SettingsSection =
  | 'general'
  | 'appearance'
  | 'editor'
  | 'keybindings'
  | 'storage'
  | 'ai'
  | 'about';

interface SettingsDialogStore {
  isOpen: boolean;
  activeSection: SettingsSection;
  open: (section?: SettingsSection) => void;
  close: () => void;
  setActiveSection: (section: SettingsSection) => void;
}

export const useSettingsDialogStore = create<SettingsDialogStore>()(
  immer((set) => ({
    isOpen: false,
    activeSection: 'appearance',
    open: (section) =>
      set((state) => {
        state.isOpen = true;
        if (section) state.activeSection = section;
      }),
    close: () =>
      set((state) => {
        state.isOpen = false;
      }),
    setActiveSection: (section) =>
      set((state) => {
        state.activeSection = section;
      }),
  }))
);
