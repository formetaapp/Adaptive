'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, RotateCcw, Download, Upload, AlertTriangle, X } from 'lucide-react';
import { commandRegistry } from '@/lib/commands/commandRegistry';
import { keyboardManager } from '@/lib/keyboard/keyboardManager';
import { formatKeybinding, parseKeybinding } from '@/lib/keyboard/keybindings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Kbd } from '@/components/ui/kbd';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import type { Command, CommandCategory } from '@/types/command';
import { CATEGORY_ORDER } from '@/types/command';

/**
 * KeybindingsSection — UI_SPECIFICATION.md §18.2.3, §21
 *
 * Edit any keyboard shortcut. Features:
 * - Search by command title
 * - Group by category
 * - Click to capture new keybinding
 * - Conflict detection (warns if shortcut is already used)
 * - Reset single shortcut to default
 * - Reset all to defaults
 * - Export / Import JSON
 */

export function KeybindingsSection() {
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [conflict, setConflict] = useState<string | null>(null);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importedMessage, setImportedMessage] = useState<string | null>(null);
  const [version, setVersion] = useState(0); // force re-render after kb changes
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Force keyboard manager to load on mount
  useEffect(() => {
    void keyboardManager.load();
  }, []);

  // Subscribe to kb changes
  useEffect(() => {
    return keyboardManager.subscribe(() => setVersion((v) => v + 1));
  }, []);

  // All commands grouped by category, filtered by search
  const filteredByCategory = useMemo(() => {
    const all = commandRegistry.list();
    const q = search.trim().toLowerCase();
    const filtered = q
      ? all.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.id.toLowerCase().includes(q) ||
            c.keywords?.some((k) => k.includes(q))
        )
      : all;
    const groups: Record<CommandCategory, Command[]> = {} as Record<CommandCategory, Command[]>;
    for (const cmd of filtered) {
      if (!groups[cmd.category]) groups[cmd.category] = [];
      groups[cmd.category].push(cmd);
    }
    return groups;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, version]);

  // Total override count
  const overrideCount = useMemo(() => {
    return Object.keys(keyboardManager.getOverrides()).length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);

  // Capture key for editing
  useEffect(() => {
    if (!editingId) return;
    const handler = async (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      // Escape cancels
      if (e.key === 'Escape') {
        setEditingId(null);
        setConflict(null);
        return;
      }
      // Skip pure modifier presses
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      // Build keybinding string
      const parts: string[] = [];
      if (e.metaKey || e.ctrlKey) parts.push('mod');
      if (e.shiftKey) parts.push('shift');
      if (e.altKey) parts.push('alt');
      // Normalize key
      let key = e.key.toLowerCase();
      if (key === ' ') key = 'space';
      parts.push(key);
      const kb = parts.join('+');
      const result = await keyboardManager.setKeybinding(editingId, kb);
      if (result.conflict) {
        const conflictingCmd = commandRegistry.get(result.conflict);
        setConflict(conflictingCmd?.title ?? result.conflict);
      } else {
        setConflict(null);
        setEditingId(null);
      }
    };
    window.addEventListener('keydown', handler, true);
    return () => window.removeEventListener('keydown', handler, true);
  }, [editingId]);

  const handleReset = async (commandId: string) => {
    await keyboardManager.resetKeybinding(commandId);
    setEditingId(null);
    setConflict(null);
  };

  const handleResetAll = async () => {
    await keyboardManager.resetAll();
    setConfirmResetAll(false);
  };

  const handleExport = () => {
    const json = keyboardManager.exportKeybindings();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aether-keybindings.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    setImportedMessage(null);
    try {
      const text = await file.text();
      const result = await keyboardManager.importKeybindings(text);
      setImportedMessage(`Imported ${result.imported} keybindings (${result.skipped} skipped)`);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Import failed');
    } finally {
      // Reset input so same file can be re-imported
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-3 py-2">
      {/* Search + actions */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search
            className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search shortcuts…"
            className="pl-8"
            aria-label="Search keyboard shortcuts"
          />
        </div>
        <Button variant="ghost" size="icon-md" onClick={handleExport} aria-label="Export keybindings">
          <Download className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon-md"
          onClick={handleImportClick}
          aria-label="Import keybindings"
        >
          <Upload className="h-3.5 w-3.5" />
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImportFile}
          className="hidden"
          aria-hidden="true"
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setConfirmResetAll(true)}
          disabled={overrideCount === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset All
        </Button>
      </div>

      {/* Import result banner */}
      {importedMessage && (
        <div className="rounded-md border border-accent/40 bg-accent-tint px-3 py-2 text-xs text-text-primary">
          {importedMessage}
        </div>
      )}
      {importError && (
        <div className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          <AlertTriangle className="h-3.5 w-3.5" />
          {importError}
        </div>
      )}

      {/* Conflict banner */}
      {conflict && (
        <div className="flex items-center gap-2 rounded-md border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-warning">
          <AlertTriangle className="h-3.5 w-3.5" />
          <span className="flex-1">
            Conflict: that shortcut is already used by <strong>{conflict}</strong>. Choose another.
          </span>
          <button
            type="button"
            onClick={() => setConflict(null)}
            className="rounded-sm p-0.5 hover:bg-warning/20"
            aria-label="Dismiss conflict warning"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Override count */}
      {overrideCount > 0 && (
        <p className="text-2xs text-text-muted">
          {overrideCount} customized shortcut{overrideCount > 1 ? 's' : ''}
        </p>
      )}

      {/* Keybinding list */}
      <div className="max-h-[50vh] overflow-y-auto rounded-md border border-border-subtle">
        {CATEGORY_ORDER.map((category) => {
          const cmds = filteredByCategory[category];
          if (!cmds || cmds.length === 0) return null;
          return (
            <div key={category} className="border-b border-border-subtle last:border-b-0">
              <div className="bg-surface px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider text-text-muted">
                {category}
              </div>
              {cmds.map((cmd) => {
                const kb = keyboardManager.getKeybinding(cmd.id);
                const isEditing = editingId === cmd.id;
                const isOverridden = cmd.id in keyboardManager.getOverrides();
                return (
                  <div
                    key={cmd.id}
                    className="flex items-center justify-between gap-3 px-3 py-2 odd:bg-panel even:bg-surface/30"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="truncate text-sm text-text-primary">{cmd.title}</span>
                      {isOverridden && (
                        <span className="text-2xs text-accent">Customized</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isEditing ? (
                        <span className="flex items-center gap-1 rounded-md border border-accent bg-accent-tint px-2 py-1 text-2xs text-text-primary">
                          Press keys…
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setConflict(null);
                            }}
                            className="ml-1 rounded-sm p-0.5 hover:bg-surface-hover"
                            aria-label="Cancel keybinding capture"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ) : kb ? (
                        <button
                          type="button"
                          onClick={() => setEditingId(cmd.id)}
                          className="flex items-center gap-0.5 rounded-md border border-border-subtle bg-surface px-2 py-1 transition-colors duration-fast hover:border-accent hover:bg-surface-hover focus-visible:outline-none focus-visible:shadow-focus"
                          aria-label={`Edit keybinding for ${cmd.title}`}
                        >
                          {formatKeybinding(kb)
                            .split('+')
                            .map((part, i) => (
                              <Kbd key={i}>{part}</Kbd>
                            ))}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditingId(cmd.id)}
                          className="rounded-md border border-dashed border-border-subtle bg-transparent px-2 py-1 text-2xs text-text-muted transition-colors duration-fast hover:border-accent hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
                          aria-label={`Add keybinding for ${cmd.title}`}
                        >
                          + Add
                        </button>
                      )}
                      {isOverridden && (
                        <button
                          type="button"
                          onClick={() => void handleReset(cmd.id)}
                          className="flex h-6 w-6 items-center justify-center rounded-sm text-text-muted transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
                          aria-label={`Reset ${cmd.title} keybinding to default`}
                          title="Reset to default"
                        >
                          <RotateCcw className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
        {Object.keys(filteredByCategory).length === 0 && (
          <div className="px-3 py-6 text-center text-sm text-text-muted">
            No commands match "{search}"
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirmResetAll}
        onOpenChange={setConfirmResetAll}
        title="Reset all keybindings?"
        description="All your custom shortcuts will be discarded and defaults restored. This cannot be undone."
        confirmLabel="Reset All"
        variant="destructive"
        onConfirm={handleResetAll}
      />
    </div>
  );
}

// Suppress unused import (parseKeybinding is used internally by keyboardManager
// but we keep the import here for type-completeness of the API surface).
void parseKeybinding;
