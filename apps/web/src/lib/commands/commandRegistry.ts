/**
 * Command Registry — UI_SPECIFICATION.md §13.4, §4.4
 *
 * Singleton registry that holds all commands. Provides:
 * - register/unregister (used by plugins in future milestones)
 * - list (returns all registered commands)
 * - search (fuzzy-match by title + keywords)
 * - execute (run a command by ID)
 * - subscribe (notify on changes)
 */

import type { Command, CommandContext, CommandId } from '@/types/command';

type Listener = () => void;

class CommandRegistryImpl {
  private commands = new Map<CommandId, Command>();
  private listeners = new Set<Listener>();

  /** Register a command. Returns an unregister function. */
  register(command: Command): () => void {
    this.commands.set(command.id, command);
    this.notify();
    return () => {
      this.commands.delete(command.id);
      this.notify();
    };
  }

  /** Register many commands at once. Returns unregister function. */
  registerAll(commands: readonly Command[]): () => void {
    const unregs = commands.map((c) => this.register(c));
    return () => unregs.forEach((u) => u());
  }

  /** Unregister a single command by ID. */
  unregister(id: CommandId): void {
    if (this.commands.delete(id)) {
      this.notify();
    }
  }

  /** Get a command by ID. */
  get(id: CommandId): Command | undefined {
    return this.commands.get(id);
  }

  /** List all registered commands. */
  list(): Command[] {
    return Array.from(this.commands.values());
  }

  /** Get all commands that are enabled in the given context. */
  listEnabled(ctx: CommandContext): Command[] {
    return this.list().filter((c) => !c.enabled || c.enabled(ctx));
  }

  /**
   * Fuzzy search commands by query. Matches title and keywords.
   * Returns results sorted by relevance (title-startswith > title-contains > keyword-match).
   */
  search(query: string, ctx: CommandContext): Command[] {
    const q = query.trim().toLowerCase();
    if (!q) return this.listEnabled(ctx);

    const candidates = this.listEnabled(ctx);
    const scored: Array<{ command: Command; score: number }> = [];

    for (const cmd of candidates) {
      const title = cmd.title.toLowerCase();
      const keywords = cmd.keywords?.map((k) => k.toLowerCase()) ?? [];

      let score = 0;
      if (title === q) score = 100;
      else if (title.startsWith(q)) score = 80;
      else if (title.includes(q)) score = 60;
      else if (keywords.some((k) => k === q)) score = 50;
      else if (keywords.some((k) => k.startsWith(q))) score = 40;
      else if (keywords.some((k) => k.includes(q))) score = 30;
      // Fuzzy: every char of q appears in title in order
      else if (fuzzyMatch(title, q)) score = 20;
      else if (keywords.some((k) => fuzzyMatch(k, q))) score = 10;

      if (score > 0) {
        scored.push({ command: cmd, score });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.command.title.localeCompare(b.command.title));
    return scored.map((s) => s.command);
  }

  /** Execute a command by ID. Returns true if found + executed. */
  async execute(id: CommandId, ctx: CommandContext): Promise<boolean> {
    const cmd = this.commands.get(id);
    if (!cmd) return false;
    if (cmd.enabled && !cmd.enabled(ctx)) return false;
    await cmd.execute(ctx);
    return true;
  }

  /** Subscribe to registry changes. Returns unsubscribe function. */
  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }
}

/** Check if every character of `query` appears in `target` in order. */
function fuzzyMatch(target: string, query: string): boolean {
  let qi = 0;
  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target[ti] === query[qi]) qi++;
  }
  return qi === query.length;
}

export const commandRegistry = new CommandRegistryImpl();
