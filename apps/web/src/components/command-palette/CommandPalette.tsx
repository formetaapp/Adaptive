'use client';

import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Search, CornerDownLeft, ArrowUp, ArrowDown, History, X } from 'lucide-react';
import { commandRegistry } from '@/lib/commands/commandRegistry';
import { CATEGORY_ORDER, type Command, type CommandContext } from '@/types/command';
import { useCommandPaletteStore } from '@/stores/commandPaletteStore';
import { useProjectStore } from '@/stores/projectStore';
import { useEditorStore } from '@/stores/editorStore';
import { formatKeybinding } from '@/lib/keyboard/keybindings';
import { Kbd } from '@/components/ui/kbd';
import { cn } from '@/lib/utils';

/**
 * CommandPalette — UI_SPECIFICATION.md §13.4
 *
 * Global command palette (Ctrl/Cmd+K). Features:
 * - Fuzzy search across title + keywords
 * - Grouped by category (Project / File / Edit / View / Tools / AI / Theme / Help)
 * - Recent commands section at top
 * - Full keyboard navigation (↑/↓/Enter/Esc)
 * - Command history persisted to localStorage
 * - Fast open/close animation (160ms ease-out)
 */

export function CommandPalette() {
  const pathname = usePathname() ?? '/';
  const { isOpen, query, setQuery, close, pushHistory, history, loadHistory } =
    useCommandPaletteStore();
  const { currentProjectId } = useProjectStore();
  const { isPlaying } = useEditorStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [registryVersion, setRegistryVersion] = useState(0);

  // Subscribe to command registry changes so the palette re-renders
  // when commands are registered (which happens after first render via
  // ProductivityProviders' useEffect).
  useEffect(() => {
    return commandRegistry.subscribe(() => setRegistryVersion((v) => v + 1));
  }, []);

  // Load history once on mount
  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  // Build context for command enablement
  const ctx: CommandContext = useMemo(
    () => ({
      pathname,
      hasProject: !!currentProjectId,
      isPlaying,
    }),
    [pathname, currentProjectId, isPlaying]
  );

  // Search results — re-reads registry on each registryVersion change.
  // registryVersion bumps when commands are registered/unregistered.
  const results = useMemo(() => {
    void registryVersion; // dependency trigger — forces re-read of mutable registry
    return commandRegistry.search(query, ctx);
  }, [query, ctx, registryVersion]);

  // Recent commands (only when query is empty)
  const recentCommands = useMemo(() => {
    if (query) return [];
    return history
      .map((id) => commandRegistry.get(id))
      .filter((c): c is Command => !!c && (!c.enabled || c.enabled(ctx)));
  }, [query, history, ctx]);

  // Flat list for keyboard nav (recent + results, deduped)
  const flatList = useMemo(() => {
    if (recentCommands.length > 0) {
      const recentIds = new Set(recentCommands.map((c) => c.id));
      return [...recentCommands, ...results.filter((r) => !recentIds.has(r.id))];
    }
    return results;
  }, [recentCommands, results]);

  // Reset active index when results change
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      // Clear query when closed
      setQuery('');
    }
  }, [isOpen, setQuery]);

  // Run a command (execute + push history + close palette)
  const runCommand = useCallback(
    async (cmd: Command) => {
      await commandRegistry.execute(cmd.id, ctx);
      await pushHistory(cmd.id);
      close();
    },
    [ctx, pushHistory, close]
  );

  // Keyboard nav
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, flatList.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const cmd = flatList[activeIndex];
        if (cmd) {
          void runCommand(cmd);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    },
    [flatList, activeIndex, close, runCommand]
  );

  // Scroll active item into view
  useEffect(() => {
    if (!listRef.current) return;
    const activeEl = listRef.current.querySelector(`[data-index="${activeIndex}"]`);
    if (activeEl && 'scrollIntoView' in activeEl) {
      (activeEl as HTMLElement).scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  // Group results by category (skip recent — shown separately)
  const grouped = useMemo(() => {
    const groups: Record<string, Command[]> = {};
    for (const cmd of results) {
      const list = groups[cmd.category];
      if (list) list.push(cmd);
      else groups[cmd.category] = [cmd];
    }
    return groups;
  }, [results]);

  if (!isOpen) return null;

  // Build flat indexed list with section headers for rendering.
  // Memoized manually via useMemo above (flatList, grouped, recentCommands).
  // This build is O(n) where n = total commands — fast enough to skip memoization.
  let runningIndex = 0;
  const renderSections: Array<
    | { type: 'header'; label: string }
    | { type: 'item'; command: Command; index: number }
  > = [];

  // Precompute recent IDs for O(1) lookup instead of .some() inside the loop
  const recentIds = new Set(recentCommands.map((c) => c.id));

  if (recentCommands.length > 0) {
    renderSections.push({ type: 'header', label: 'Recent' });
    for (const cmd of recentCommands) {
      renderSections.push({ type: 'item', command: cmd, index: runningIndex++ });
    }
  }

  for (const category of CATEGORY_ORDER) {
    const cmds = grouped[category];
    if (!cmds || cmds.length === 0) continue;
    renderSections.push({ type: 'header', label: category });
    for (const cmd of cmds) {
      // Skip commands already shown in recent — O(1) Set lookup
      if (recentIds.has(cmd.id)) continue;
      renderSections.push({ type: 'item', command: cmd, index: runningIndex++ });
    }
  }

  return (
    <div
      className="fixed inset-0 z-command-palette flex items-start justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={close}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        style={{ animation: 'fadeIn 160ms ease-out' }}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="relative mt-[15vh] w-full max-w-xl overflow-hidden rounded-lg border border-border-subtle bg-panel shadow-xl"
        style={{ animation: 'paletteIn 160ms ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search commands…"
            className="flex-1 bg-transparent text-base text-text-primary placeholder:text-text-muted focus:outline-none"
            aria-label="Search commands"
            aria-controls="palette-results"
            aria-expanded="true"
            role="combobox"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="flex h-6 w-6 items-center justify-center rounded-sm text-text-muted hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
              aria-label="Clear search"
            >
              <X className="h-3 w-3" />
            </button>
          )}
          <kbd className="rounded-sm border border-border-subtle bg-surface px-1.5 py-0.5 text-2xs font-mono text-text-muted">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div
          ref={listRef}
          id="palette-results"
          role="listbox"
          aria-label="Command results"
          className="max-h-[60vh] overflow-y-auto py-1"
        >
          {renderSections.length === 0 ? (
            <div className="flex items-center justify-center gap-2 px-4 py-8 text-sm text-text-muted">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>No commands matching "{query}"</span>
            </div>
          ) : (
            renderSections.map((section, i) => {
              if (section.type === 'header') {
                return (
                  <div
                    key={`h-${section.label}-${i}`}
                    className="px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider text-text-muted"
                  >
                    {section.label === 'Recent' && (
                      <History className="mr-1 inline h-3 w-3" aria-hidden="true" />
                    )}
                    {section.label}
                  </div>
                );
              }
              const cmd = section.command;
              const idx = section.index;
              const Icon = cmd.icon;
              const kb = formatKeybinding(cmd.keybinding ?? '');
              return (
                <button
                  key={cmd.id}
                  type="button"
                  data-index={idx}
                  role="option"
                  aria-selected={idx === activeIndex}
                  onClick={() => void runCommand(cmd)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    'flex w-full items-center gap-3 px-3 py-2 text-left transition-colors duration-fast',
                    'focus-visible:outline-none',
                    idx === activeIndex ? 'bg-surface-hover' : 'hover:bg-surface-hover'
                  )}
                >
                  {Icon ? (
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        idx === activeIndex ? 'text-accent' : 'text-text-muted'
                      )}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="flex-1 truncate text-sm text-text-primary">{cmd.title}</span>
                  {kb && (
                    <span className="flex items-center gap-0.5">
                      {kb.split('+').map((part, i) => (
                        <Kbd key={i}>{part}</Kbd>
                      ))}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border-subtle px-3 py-2 text-2xs text-text-muted">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
              <ArrowDown className="h-3 w-3" aria-hidden="true" /> navigate
            </span>
            <span className="flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" aria-hidden="true" /> select
            </span>
          </div>
          <span className="text-text-muted">{flatList.length} commands</span>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes paletteIn {
          from { opacity: 0; transform: scale(0.97) translateY(-4px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
