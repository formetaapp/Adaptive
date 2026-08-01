/**
 * Keybinding parsing and formatting — UI_SPECIFICATION.md §21.12
 *
 * Keybindings use a normalized format: 'mod+shift+alt+key' where:
 * - 'mod' = Cmd on macOS, Ctrl on other platforms
 * - 'key' = lowercase key ('k', 'enter', 'f5', '/', etc.)
 *
 * Components never need to parse this themselves — use KeyboardManager.
 */

import type { ParsedKeybinding } from '@/types/command';

/** True on macOS (used to resolve 'mod'). */
const isMac =
  typeof navigator !== 'undefined'
    ? /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
    : false;

export function isMacOS(): boolean {
  return isMac;
}

/** Parse a keybinding string into structured form. */
export function parseKeybinding(raw: string): ParsedKeybinding | null {
  const parts = raw.toLowerCase().split('+').map((p) => p.trim());
  if (parts.length === 0) return null;

  const last = parts[parts.length - 1];
  if (!last) return null;

  return {
    mod: parts.includes('mod') || parts.includes('cmd') || parts.includes('ctrl'),
    shift: parts.includes('shift'),
    alt: parts.includes('alt') || parts.includes('option') || parts.includes('opt'),
    key: last,
    raw,
  };
}

/** Format a parsed keybinding for display. */
export function formatKeybinding(raw: string): string {
  const parsed = parseKeybinding(raw);
  if (!parsed) return raw;
  const parts: string[] = [];
  if (parsed.mod) parts.push(isMac ? '⌘' : 'Ctrl');
  if (parsed.shift) parts.push(isMac ? '⇧' : 'Shift');
  if (parsed.alt) parts.push(isMac ? '⌥' : 'Alt');
  parts.push(prettyKey(parsed.key));
  return parts.join(isMac ? '' : '+');
}

function prettyKey(key: string): string {
  const map: Record<string, string> = {
    enter: isMac ? '⏎' : 'Enter',
    escape: 'Esc',
    esc: 'Esc',
    space: 'Space',
    tab: isMac ? '⇥' : 'Tab',
    backspace: isMac ? '⌫' : 'Backspace',
    arrowup: '↑',
    arrowdown: '↓',
    arrowleft: '←',
    arrowright: '→',
    delete: isMac ? '⌦' : 'Del',
    home: 'Home',
    end: 'End',
    pageup: 'PgUp',
    pagedown: 'PgDn',
  };
  return map[key] ?? key.toUpperCase();
}

/**
 * Match a browser KeyboardEvent against a parsed keybinding.
 * Returns true if the event matches.
 */
export function matchKeyEvent(
  event: KeyboardEvent,
  parsed: ParsedKeybinding
): boolean {
  const eventMod = isMac ? event.metaKey : event.ctrlKey;
  if (eventMod !== parsed.mod) return false;
  if (event.shiftKey !== parsed.shift) return false;
  if (event.altKey !== parsed.alt) return false;

  // Normalize event key to lowercase
  const eventKey = event.key.toLowerCase();
  // Special-case: '/' requires shift on some layouts — accept either
  if (parsed.key === '/' && (eventKey === '/' || event.code === 'Slash')) {
    return true;
  }
  // Special-case: '?' = shift+'/'
  if (parsed.key === '?' && eventKey === '?') {
    return true;
  }
  // 'Enter' can be 'enter' or 'return'
  if (parsed.key === 'enter' && (eventKey === 'enter' || eventKey === 'return')) {
    return true;
  }
  // 'Escape' can be 'escape' or 'esc'
  if (parsed.key === 'escape' && (eventKey === 'escape' || eventKey === 'esc')) {
    return true;
  }
  // Arrow keys
  if (parsed.key === 'arrowup' && eventKey === 'arrowup') return true;
  if (parsed.key === 'arrowdown' && eventKey === 'arrowdown') return true;
  if (parsed.key === 'arrowleft' && eventKey === 'arrowleft') return true;
  if (parsed.key === 'arrowright' && eventKey === 'arrowright') return true;

  // F-keys (f1..f24)
  if (/^f\d{1,2}$/.test(parsed.key) && eventKey === parsed.key) return true;

  // Default: exact match
  return eventKey === parsed.key;
}

/** Detect conflicts: returns the first command ID that already uses the keybinding, or null. */
export function findKeybindingConflict(
  bindings: Record<string, string>,
  commandId: string,
  keybinding: string
): string | null {
  for (const [id, kb] of Object.entries(bindings)) {
    if (id !== commandId && kb === keybinding) {
      return id;
    }
  }
  return null;
}
