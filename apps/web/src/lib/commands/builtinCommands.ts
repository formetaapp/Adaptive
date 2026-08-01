/**
 * Built-in commands — UI_SPECIFICATION.md §13.4, §21
 *
 * Registers ~30 commands across 8 categories: Project, File, Edit,
 * View, Tools, AI, Theme, Help. Each maps to a real action that
 * either navigates, opens a dialog, or toggles UI state.
 */

import {
  Plus,
  FolderOpen,
  Save,
  Upload,
  Settings as SettingsIcon,
  Search,
  Undo2,
  Redo2,
  Copy,
  Clipboard,
  Scissors,
  Trash2,
  Grid2x2,
  PanelLeft,
  PanelRight,
  PanelBottom,
  Maximize2,
  MousePointer2,
  Move,
  RotateCw,
  Maximize,
  Sparkles,
  Sun,
  Moon,
  Contrast,
  Palette,
  HelpCircle,
  Box,
  Package,
  type LucideIcon,
} from 'lucide-react';
import type { Command, CommandCategory } from '@/types/command';
import { commandRegistry } from '@/lib/commands/commandRegistry';
import { useThemeStore } from '@/stores/themeStore';
import { useEditorStore } from '@/stores/editorStore';
import type { AccentName, DensityName } from '@/types/theme';
import { toast } from 'sonner';

/**
 * Note on side effects: commands call into Zustand stores directly.
 * For navigation, they use `window.location` (works without React
 * Router context).
 */

function navigate(path: string): void {
  if (typeof window !== 'undefined') {
    window.location.href = path;
  }
}

// We expose a global event bus for cross-cutting UI actions (open
// command palette, open settings). Components subscribe to these
// events via `globalUiEvents`.
export type GlobalUiEvent =
  | { type: 'openCommandPalette' }
  | { type: 'closeCommandPalette' }
  | { type: 'toggleCommandPalette' }
  | { type: 'openSettings'; section?: string }
  | { type: 'closeSettings' }
  | { type: 'openNewProject' }
  | { type: 'openHelp' }
  | { type: 'openShortcuts' };

type Listener = (event: GlobalUiEvent) => void;

const listeners = new Set<Listener>();

export function emitGlobalUiEvent(event: GlobalUiEvent): void {
  listeners.forEach((l) => l(event));
}

export function subscribeGlobalUiEvents(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const themeCommands: Command[] = [
  {
    id: 'theme.toggle',
    title: 'Toggle Theme',
    category: 'Theme',
    icon: Sun,
    keywords: ['dark', 'light', 'mode'],
    keybinding: undefined, // No default — users assign if they want
    execute: () => {
      const { mode, setMode } = useThemeStore.getState();
      setMode(mode === 'dark' ? 'light' : 'dark');
    },
  },
  {
    id: 'theme.dark',
    title: 'Theme: Dark',
    category: 'Theme',
    icon: Moon,
    keywords: ['theme', 'mode'],
    execute: () => useThemeStore.getState().setMode('dark'),
  },
  {
    id: 'theme.light',
    title: 'Theme: Light',
    category: 'Theme',
    icon: Sun,
    keywords: ['theme', 'mode'],
    execute: () => useThemeStore.getState().setMode('light'),
  },
  {
    id: 'theme.highContrast',
    title: 'Theme: High Contrast',
    category: 'Theme',
    icon: Contrast,
    keywords: ['accessibility', 'a11y', 'theme', 'mode'],
    execute: () => useThemeStore.getState().setMode('high-contrast'),
  },
  {
    id: 'theme.system',
    title: 'Theme: System',
    category: 'Theme',
    keywords: ['auto', 'os'],
    execute: () => useThemeStore.getState().setMode('system'),
  },
  // One command per accent color
  ...(['teal', 'blue', 'violet', 'magenta', 'emerald', 'amber'] as AccentName[]).map(
    (accent): Command => ({
      id: `theme.accent.${accent}`,
      title: `Accent: ${accent.charAt(0).toUpperCase() + accent.slice(1)}`,
      category: 'Theme',
      icon: Palette,
      keywords: ['color', 'accent'],
      execute: () => useThemeStore.getState().setAccent(accent),
    })
  ),
  // Density
  ...(['compact', 'comfortable', 'spacious'] as DensityName[]).map(
    (density): Command => ({
      id: `theme.density.${density}`,
      title: `Density: ${density.charAt(0).toUpperCase() + density.slice(1)}`,
      category: 'Theme',
      keywords: ['ui', 'spacing'],
      execute: () => useThemeStore.getState().setDensity(density),
    })
  ),
];

const viewCommands: Command[] = [
  {
    id: 'view.toggleLeftSidebar',
    title: 'Toggle Left Sidebar',
    category: 'View',
    icon: PanelLeft,
    keywords: ['panel', 'hierarchy'],
    keybinding: 'mod+b',
    execute: () => useEditorStore.getState().togglePanel('leftSidebar'),
  },
  {
    id: 'view.toggleRightSidebar',
    title: 'Toggle Right Sidebar (Inspector)',
    category: 'View',
    icon: PanelRight,
    keywords: ['panel', 'inspector'],
    keybinding: 'mod+alt+i',
    execute: () => useEditorStore.getState().togglePanel('rightSidebar'),
  },
  {
    id: 'view.toggleBottomPanel',
    title: 'Toggle Bottom Panel',
    category: 'View',
    icon: PanelBottom,
    keywords: ['panel', 'console', 'timeline'],
    keybinding: 'mod+j',
    execute: () => useEditorStore.getState().togglePanel('bottomPanel'),
  },
  {
    id: 'view.toggleStatusbar',
    title: 'Toggle Status Bar',
    category: 'View',
    keywords: ['footer'],
    execute: () => useEditorStore.getState().togglePanel('statusBar'),
  },
  {
    id: 'view.toggleFullscreenViewport',
    title: 'Toggle Fullscreen Viewport',
    category: 'View',
    icon: Maximize2,
    keywords: ['focus', 'maximize'],
    keybinding: 'mod+.',
    execute: () => useEditorStore.getState().togglePanel('fullscreenViewport'),
  },
  {
    id: 'view.resetLayout',
    title: 'Reset Layout to Defaults',
    category: 'View',
    keywords: ['layout', 'reset'],
    execute: () => useEditorStore.getState().resetLayout(),
  },
];

const editorCommands: Command[] = [
  {
    id: 'editor.undo',
    title: 'Undo',
    category: 'Edit',
    icon: Undo2,
    keybinding: 'mod+z',
    enabled: (ctx) => ctx.hasProject,
    execute: () => {
      // Undo/redo wired in Milestone 2 (when scene graph exists)
      toast.info('Undo ships with the scene graph in Milestone 2');
    },
  },
  {
    id: 'editor.redo',
    title: 'Redo',
    category: 'Edit',
    icon: Redo2,
    keybinding: 'mod+shift+z',
    enabled: (ctx) => ctx.hasProject,
    execute: () => {
      toast.info('Redo ships with the scene graph in Milestone 2');
    },
  },
  {
    id: 'editor.copy',
    title: 'Copy Selection',
    category: 'Edit',
    icon: Copy,
    keybinding: 'mod+c',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Copy ships with the scene graph in Milestone 2'); },
  },
  {
    id: 'editor.cut',
    title: 'Cut Selection',
    category: 'Edit',
    icon: Scissors,
    keybinding: 'mod+x',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Cut ships with the scene graph in Milestone 2'); },
  },
  {
    id: 'editor.paste',
    title: 'Paste',
    category: 'Edit',
    icon: Clipboard,
    keybinding: 'mod+v',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Paste ships with the scene graph in Milestone 2'); },
  },
  {
    id: 'editor.duplicate',
    title: 'Duplicate Selection',
    category: 'Edit',
    icon: Copy,
    keybinding: 'mod+d',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Duplicate ships with the scene graph in Milestone 2'); },
  },
  {
    id: 'editor.delete',
    title: 'Delete Selection',
    category: 'Edit',
    icon: Trash2,
    keybinding: 'delete',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Delete ships with the scene graph in Milestone 2'); },
  },
  {
    id: 'scene.addNode',
    title: 'Create Object',
    category: 'Tools',
    icon: Box,
    keywords: ['add', 'create', 'mesh', 'sprite', 'object'],
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Scene object creation ships with the scene graph in Milestone 2'); },
  },
  {
    id: 'asset.import',
    title: 'Import Assets',
    category: 'File',
    icon: Package,
    keywords: ['import', 'upload', 'texture', 'mesh', 'audio'],
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Asset import ships with the asset browser in Milestone 2'); },
  },
];

const toolCommands: Command[] = [
  {
    id: 'tools.select',
    title: 'Tool: Select',
    category: 'Tools',
    icon: MousePointer2,
    keybinding: 'q',
    enabled: (ctx) => ctx.hasProject,
    execute: () => useEditorStore.getState().setActiveTool('select'),
  },
  {
    id: 'tools.move',
    title: 'Tool: Move',
    category: 'Tools',
    icon: Move,
    keybinding: 'w',
    enabled: (ctx) => ctx.hasProject,
    execute: () => useEditorStore.getState().setActiveTool('move'),
  },
  {
    id: 'tools.rotate',
    title: 'Tool: Rotate',
    category: 'Tools',
    icon: RotateCw,
    keybinding: 'e',
    enabled: (ctx) => ctx.hasProject,
    execute: () => useEditorStore.getState().setActiveTool('rotate'),
  },
  {
    id: 'tools.scale',
    title: 'Tool: Scale',
    category: 'Tools',
    icon: Maximize,
    keybinding: 'r',
    enabled: (ctx) => ctx.hasProject,
    execute: () => useEditorStore.getState().setActiveTool('scale'),
  },
];

const playbackCommands: Command[] = [
  {
    id: 'playback.play',
    title: 'Play / Stop',
    category: 'View',
    icon: Grid2x2,
    keybinding: 'f5',
    enabled: (ctx) => ctx.hasProject,
    execute: () => useEditorStore.getState().togglePlay(),
  },
  {
    id: 'playback.pause',
    title: 'Pause',
    category: 'View',
    keybinding: 'f6',
    enabled: (ctx) => ctx.isPlaying,
    execute: () => useEditorStore.getState().togglePause(),
  },
];

const projectCommands: Command[] = [
  {
    id: 'project.new',
    title: 'New Project',
    category: 'Project',
    icon: Plus,
    keywords: ['create', 'start'],
    keybinding: 'mod+n',
    execute: () => emitGlobalUiEvent({ type: 'openNewProject' }),
  },
  {
    id: 'project.open',
    title: 'Open Project',
    category: 'Project',
    icon: FolderOpen,
    keywords: ['load', 'recent'],
    keybinding: 'mod+o',
    execute: () => navigate('/'),
  },
  {
    id: 'project.save',
    title: 'Save Project',
    category: 'File',
    icon: Save,
    keybinding: 'mod+s',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Save ships with the persistence layer in Step 5'); },
  },
  {
    id: 'project.saveAs',
    title: 'Save Project As…',
    category: 'File',
    keybinding: 'mod+shift+s',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Save As ships with the persistence layer in Step 5'); },
  },
  {
    id: 'project.export',
    title: 'Export / Build',
    category: 'File',
    icon: Upload,
    keybinding: 'mod+shift+e',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Build pipeline ships in Milestone 6'); },
  },
  {
    id: 'project.publish',
    title: 'Publish to Cloud',
    category: 'File',
    keybinding: 'mod+p',
    enabled: (ctx) => ctx.hasProject,
    execute: () => { toast.info('Publish ships with the build pipeline in Milestone 6'); },
  },
];

const helpCommands: Command[] = [
  {
    id: 'help.shortcuts',
    title: 'Keyboard Shortcuts',
    category: 'Help',
    icon: HelpCircle,
    keybinding: '?',
    execute: () => emitGlobalUiEvent({ type: 'openShortcuts' }),
  },
  {
    id: 'help.documentation',
    title: 'Open Documentation',
    category: 'Help',
    keywords: ['docs', 'manual'],
    execute: () => {
      if (typeof window !== 'undefined') {
        window.open('https://aether.studio/docs', '_blank', 'noopener,noreferrer');
      }
    },
  },
  {
    id: 'help.about',
    title: 'About Aether Studio',
    category: 'Help',
    execute: () => emitGlobalUiEvent({ type: 'openSettings', section: 'about' }),
  },
  {
    id: 'help.welcome',
    title: 'Show Welcome Overlay',
    category: 'Help',
    keywords: ['intro', 'onboarding', 'tutorial'],
    execute: () => {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('aether:reopen-welcome'));
      }
    },
  },
];

const paletteCommands: Command[] = [
  {
    id: 'palette.open',
    title: 'Open Command Palette',
    category: 'View',
    icon: Search,
    keywords: ['search', 'command', 'menu'],
    keybinding: 'mod+k',
    execute: () => emitGlobalUiEvent({ type: 'openCommandPalette' }),
  },
];

const settingsCommands: Command[] = [
  {
    id: 'settings.open',
    title: 'Open Settings',
    category: 'Help',
    icon: SettingsIcon,
    keybinding: 'mod+,',
    execute: () => emitGlobalUiEvent({ type: 'openSettings' }),
  },
  {
    id: 'settings.appearance',
    title: 'Settings: Appearance',
    category: 'Help',
    keywords: ['theme', 'color', 'density'],
    execute: () => emitGlobalUiEvent({ type: 'openSettings', section: 'appearance' }),
  },
];

const aiCommands: Command[] = [
  {
    id: 'ai.openAssistant',
    title: 'Open AI Assistant',
    category: 'AI',
    icon: Sparkles,
    keywords: ['prompt', 'generate', 'chat'],
    keybinding: 'mod+shift+a',
    execute: () => { toast.info('AI ships in Milestone 5'); },
  },
  {
    id: 'ai.generate',
    title: 'Generate with AI',
    category: 'AI',
    keywords: ['prompt', 'create', 'game'],
    keybinding: 'mod+shift+g',
    execute: () => emitGlobalUiEvent({ type: 'openNewProject' }),
  },
];

const allCommands: Command[] = [
  ...projectCommands,
  ...editorCommands,
  ...viewCommands,
  ...toolCommands,
  ...playbackCommands,
  ...themeCommands,
  ...aiCommands,
  ...paletteCommands,
  ...settingsCommands,
  ...helpCommands,
];

let registered = false;

/** Register all built-in commands. Idempotent. */
export function registerBuiltinCommands(): () => void {
  if (registered) return () => undefined;
  registered = true;
  return commandRegistry.registerAll(allCommands);
}

/** Get a map of category -> commands (for palette grouping). */
export function commandsByCategory(commands: Command[]): Record<CommandCategory, Command[]> {
  const result = {} as Record<CommandCategory, Command[]>;
  for (const cmd of commands) {
    if (!result[cmd.category]) result[cmd.category] = [];
    result[cmd.category].push(cmd);
  }
  return result;
}

// Re-export for convenience
export type { LucideIcon };
