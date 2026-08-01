'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { CommandPalette } from '@/components/command-palette/CommandPalette';
import { SettingsDialog } from '@/components/settings/SettingsDialog';
import { commandRegistry } from '@/lib/commands/commandRegistry';
import {
  registerBuiltinCommands,
  subscribeGlobalUiEvents,
} from '@/lib/commands/builtinCommands';
import { keyboardManager } from '@/lib/keyboard/keyboardManager';
import { useCommandPaletteStore } from '@/stores/commandPaletteStore';
import { useSettingsDialogStore, type SettingsSection } from '@/stores/settingsDialogStore';
import { useProjectStore } from '@/stores/projectStore';
import { useEditorStore } from '@/stores/editorStore';
import type { CommandContext } from '@/types/command';

/**
 * ProductivityProviders — mounts once at the root layout.
 *
 * Wires:
 * - Command registry (registers all built-in commands)
 * - Keyboard manager (global keydown listener)
 * - Command palette UI (Ctrl/Cmd+K)
 * - Settings dialog UI (Ctrl/Cmd+,)
 * - Global UI event subscriptions (palette open/close, settings open)
 *
 * This provider is what makes Step 4 features available app-wide
 * without each page having to wire them up.
 */

export function ProductivityProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '/';
  const openPalette = useCommandPaletteStore((s) => s.open);
  const togglePalette = useCommandPaletteStore((s) => s.toggle);
  const closePalette = useCommandPaletteStore((s) => s.close);
  const openSettings = useSettingsDialogStore((s) => s.open);
  const closeSettings = useSettingsDialogStore((s) => s.close);
  const currentProjectId = useProjectStore((s) => s.currentProjectId);
  const isPlaying = useEditorStore((s) => s.isPlaying);

  // Register built-in commands once on mount
  useEffect(() => {
    const unregister = registerBuiltinCommands();
    return unregister;
  }, []);

  // Load keyboard manager overrides on mount
  useEffect(() => {
    void keyboardManager.load();
  }, []);

  // Subscribe to global UI events (open palette, open settings, etc.)
  useEffect(() => {
    return subscribeGlobalUiEvents((event) => {
      switch (event.type) {
        case 'openCommandPalette':
          openPalette();
          break;
        case 'toggleCommandPalette':
          togglePalette();
          break;
        case 'closeCommandPalette':
          closePalette();
          break;
        case 'openSettings':
          openSettings(event.section as SettingsSection | undefined);
          break;
        case 'closeSettings':
          closeSettings();
          break;
        case 'openNewProject':
          // If on editor route, navigate to dashboard first
          if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/')) {
            window.location.href = '/';
          }
          // Dashboard listens for the custom event and opens the wizard
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('aether:new-project'));
          }
          break;
        case 'openShortcuts':
          openSettings('keybindings');
          break;
        case 'openHelp':
          openSettings('about');
          break;
      }
    });
  }, [pathname, openPalette, togglePalette, closePalette, openSettings, closeSettings]);

  // Global keyboard listener
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const ctx: CommandContext = {
        pathname,
        hasProject: !!currentProjectId,
        isPlaying,
      };
      void keyboardManager.handleKeyDown(e, ctx);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [pathname, currentProjectId, isPlaying]);

  // Listen for legacy window CustomEvents dispatched by components that
  // don't have access to the global UI event bus (e.g., TopBar settings
  // gear, DashboardHeader user menu). These bridge to the new event bus.
  useEffect(() => {
    const handleOpenSettings = () => openSettings();
    const handleOpenKeybindings = () => openSettings('keybindings');
    const handleOpenAppearance = () => openSettings('appearance');
    window.addEventListener('aether:open-settings', handleOpenSettings);
    window.addEventListener('aether:open-keybindings', handleOpenKeybindings);
    window.addEventListener('aether:open-appearance', handleOpenAppearance);
    return () => {
      window.removeEventListener('aether:open-settings', handleOpenSettings);
      window.removeEventListener('aether:open-keybindings', handleOpenKeybindings);
      window.removeEventListener('aether:open-appearance', handleOpenAppearance);
    };
  }, [openSettings]);

  return (
    <>
      {children}
      <CommandPalette />
      <SettingsDialog />
    </>
  );
}

// Re-export for testing
export { commandRegistry };
