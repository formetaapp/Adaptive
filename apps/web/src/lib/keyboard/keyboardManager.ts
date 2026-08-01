/**
 * Keyboard Manager — UI_SPECIFICATION.md §21, §4.4
 *
 * Global shortcut manager. Listens to window keydown events and
 * dispatches to registered commands. Supports:
 * - Per-command keybinding overrides (persisted to localStorage)
 * - Conflict detection
 * - Search/reset
 * - Ignores key events from input/textarea unless globally bound
 */

import { commandRegistry } from '@/lib/commands/commandRegistry';
import { matchKeyEvent, parseKeybinding } from '@/lib/keyboard/keybindings';
import type { CommandContext } from '@/types/command';
import { storage } from '@/lib/persistence/storageAdapter';

const KEYBINDINGS_STORAGE_KEY = 'aether:keybindings';

/** Default keybindings derived from command definitions. */
function getDefaultKeybindings(): Record<string, string> {
  const result: Record<string, string> = {};
  for (const cmd of commandRegistry.list()) {
    if (cmd.keybinding) {
      result[cmd.id] = cmd.keybinding;
    }
  }
  return result;
}

class KeyboardManagerImpl {
  private overrides: Record<string, string> = {};
  private loaded = false;
  private listeners = new Set<() => void>();

  /** Initialize from localStorage. Call once on app mount. */
  async load(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    const stored = await storage.get<Record<string, string>>(KEYBINDINGS_STORAGE_KEY);
    if (stored && typeof stored === 'object') {
      this.overrides = stored;
    }
    this.notify();
  }

  /** Get the active keybinding for a command (override or default). */
  getKeybinding(commandId: string): string | undefined {
    if (commandId in this.overrides) return this.overrides[commandId];
    return commandRegistry.get(commandId)?.keybinding;
  }

  /** Get all active keybindings (defaults + overrides). */
  getAllKeybindings(): Record<string, string> {
    return { ...getDefaultKeybindings(), ...this.overrides };
  }

  /** Get only user overrides (for display in settings). */
  getOverrides(): Record<string, string> {
    return { ...this.overrides };
  }

  /** Set a keybinding override. Persists immediately. Returns conflict info or null. */
  async setKeybinding(commandId: string, keybinding: string): Promise<{ conflict: string | null }> {
    const trimmed = keybinding.trim().toLowerCase();
    if (!trimmed) {
      // Clear override → fall back to default
      delete this.overrides[commandId];
    } else {
      // Validate parseable
      const parsed = parseKeybinding(trimmed);
      if (!parsed) {
        throw new Error(`Invalid keybinding: ${keybinding}`);
      }
      // Conflict check
      const all = this.getAllKeybindings();
      for (const [id, kb] of Object.entries(all)) {
        if (id !== commandId && kb === trimmed) {
          return { conflict: id };
        }
      }
      this.overrides[commandId] = trimmed;
    }
    await storage.set(KEYBINDINGS_STORAGE_KEY, this.overrides);
    this.notify();
    return { conflict: null };
  }

  /** Reset a single command's keybinding to its default. */
  async resetKeybinding(commandId: string): Promise<void> {
    delete this.overrides[commandId];
    await storage.set(KEYBINDINGS_STORAGE_KEY, this.overrides);
    this.notify();
  }

  /** Reset all overrides to defaults. */
  async resetAll(): Promise<void> {
    this.overrides = {};
    await storage.remove(KEYBINDINGS_STORAGE_KEY);
    this.notify();
  }

  /** Export all keybindings as JSON (for backup/sharing). */
  exportKeybindings(): string {
    return JSON.stringify(this.getAllKeybindings(), null, 2);
  }

  /** Import keybindings from JSON. Validates + persists. */
  async importKeybindings(json: string): Promise<{ imported: number; skipped: number }> {
    let parsed: unknown;
    try {
      parsed = JSON.parse(json);
    } catch {
      throw new Error('Invalid JSON');
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Expected a JSON object of {commandId: keybinding}');
    }
    const obj = parsed as Record<string, unknown>;
    let imported = 0;
    let skipped = 0;
    for (const [id, kb] of Object.entries(obj)) {
      if (typeof kb !== 'string') {
        skipped++;
        continue;
      }
      const parsedKb = parseKeybinding(kb);
      if (!parsedKb) {
        skipped++;
        continue;
      }
      // Only import if command exists
      if (!commandRegistry.get(id)) {
        skipped++;
        continue;
      }
      this.overrides[id] = kb.toLowerCase();
      imported++;
    }
    await storage.set(KEYBINDINGS_STORAGE_KEY, this.overrides);
    this.notify();
    return { imported, skipped };
  }

  /** Subscribe to changes. Returns unsubscribe. */
  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Handle a keydown event. Returns true if a command was matched and executed.
   * Called by the global window listener.
   */
  async handleKeyDown(event: KeyboardEvent, ctx: CommandContext): Promise<boolean> {
    // Ignore key events from input/textarea/contenteditable unless the key
    // is a global-only one (Escape). This prevents shortcuts from firing
    // while the user is typing.
    const target = event.target as HTMLElement | null;
    if (target) {
      const tag = target.tagName;
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target.isContentEditable;
      if (isEditable && event.key !== 'Escape') {
        return false;
      }
    }

    // Iterate commands and find one whose keybinding matches
    const bindings = this.getAllKeybindings();
    for (const [commandId, kb] of Object.entries(bindings)) {
      const parsed = parseKeybinding(kb);
      if (!parsed) continue;
      if (matchKeyEvent(event, parsed)) {
        const cmd = commandRegistry.get(commandId);
        if (!cmd) continue;
        if (cmd.enabled && !cmd.enabled(ctx)) continue;
        event.preventDefault();
        event.stopPropagation();
        try {
          await cmd.execute(ctx);
        } catch (err) {
          console.error(`Command "${commandId}" failed:`, err);
        }
        return true;
      }
    }
    return false;
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }
}

export const keyboardManager = new KeyboardManagerImpl();
