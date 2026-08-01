/**
 * Command types — UI_SPECIFICATION.md §13.4, §21
 *
 * Commands are the canonical unit of user action in Aether Studio.
 * Every keyboard shortcut, menu item, and palette entry references a
 * command from the registry.
 */

import type { LucideIcon } from 'lucide-react';

export type CommandCategory =
  | 'Project'
  | 'File'
  | 'Edit'
  | 'View'
  | 'Tools'
  | 'AI'
  | 'Theme'
  | 'Help';

export type CommandId = string;

export interface CommandContext {
  /** Current route pathname (for enabling/disabling commands). */
  pathname: string;
  /** True when a project is currently open. */
  hasProject: boolean;
  /** True when editor is in play mode. */
  isPlaying: boolean;
}

export interface Command {
  id: CommandId;
  title: string;
  /** Optional shorter label for compact displays. */
  shortTitle?: string;
  category: CommandCategory;
  icon?: LucideIcon;
  /** Search aliases (don't appear in title but match queries). */
  keywords?: string[];
  /** Default keybinding, e.g. 'mod+n', 'shift+f5'. */
  keybinding?: string;
  /** Returns true if the command can run in the current context. */
  enabled?: (ctx: CommandContext) => boolean;
  /** Executes the command. May be async. */
  execute: (ctx: CommandContext) => void | Promise<void>;
}

export interface CommandHistoryEntry {
  commandId: CommandId;
  timestamp: number;
}

/** A resolved keybinding after parsing (mod → ctrl/cmd, etc.). */
export interface ParsedKeybinding {
  /** True if Cmd (mac) or Ctrl (others) is required. */
  mod: boolean;
  shift: boolean;
  alt: boolean;
  /** Lowercased key, e.g. 'k', 'enter', 'f5', '/'. */
  key: string;
  /** Original string form, e.g. 'mod+shift+k'. */
  raw: string;
}

/** Category display order (for palette grouping). */
export const CATEGORY_ORDER: readonly CommandCategory[] = [
  'Project',
  'File',
  'Edit',
  'View',
  'Tools',
  'AI',
  'Theme',
  'Help',
] as const;
