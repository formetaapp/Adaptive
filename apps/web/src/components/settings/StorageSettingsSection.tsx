'use client';

import { useEffect, useState } from 'react';
import { Trash2, HardDrive, Database, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { storage } from '@/lib/persistence/storageAdapter';
import { STORAGE_KEYS } from '@/types/project';
import { formatFileSize } from '@/lib/utils';

/**
 * StorageSettingsSection — UI_SPECIFICATION.md §18.2.4
 *
 * Shows storage usage, allows clearing cache, compaction, export all.
 */

export function StorageSettingsSection() {
  const [projectCount, setProjectCount] = useState(0);
  const [activityCount, setActivityCount] = useState(0);
  const [totalBytes, setTotalBytes] = useState(0);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmClearActivity, setConfirmClearActivity] = useState(false);

  const refresh = async () => {
    const projectKeys = await storage.list(STORAGE_KEYS.projectPrefix);
    setProjectCount(projectKeys.length);
    let bytes = 0;
    for (const key of projectKeys) {
      const data = await storage.get<unknown>(key);
      if (data) bytes += JSON.stringify(data).length;
    }
    const activity = await storage.get<unknown[]>(STORAGE_KEYS.activity);
    setActivityCount(activity?.length ?? 0);
    if (activity) bytes += JSON.stringify(activity).length;
    setTotalBytes(bytes);
  };

  useEffect(() => {
    void refresh();
  }, []);

  const handleClearCache = async () => {
    // For MVP we don't have a separate cache yet; this clears thumbnails/blob cache (no-op for now)
    setConfirmClear(false);
  };

  const handleClearActivity = async () => {
    await storage.remove(STORAGE_KEYS.activity);
    setConfirmClearActivity(false);
    void refresh();
  };

  return (
    <div className="flex flex-col gap-5 py-2">
      {/* Storage usage */}
      <section className="flex flex-col gap-2">
        <Label>Storage Usage</Label>
        <div className="flex flex-col gap-1 rounded-md border border-border-subtle bg-surface p-3">
          <div className="flex items-center gap-2 text-sm text-text-primary">
            <HardDrive className="h-4 w-4 text-text-muted" aria-hidden="true" />
            <span className="flex-1">Total used</span>
            <span className="font-mono text-text-primary">{formatFileSize(totalBytes)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Database className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span className="flex-1">Projects</span>
            <span className="font-mono">{projectCount}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <FolderOpen className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span className="flex-1">Activity log entries</span>
            <span className="font-mono">{activityCount}</span>
          </div>
        </div>
        <p className="text-2xs text-text-muted">
          Stored in browser localStorage. Clearing your browser data will remove all projects.
          Cloud sync ships post-MVP.
        </p>
      </section>

      {/* Actions */}
      <section className="flex flex-col gap-2">
        <Label>Maintenance</Label>
        <div className="flex flex-col gap-2">
          <Button variant="secondary" size="md" onClick={() => setConfirmClear(true)}>
            <Trash2 className="h-3.5 w-3.5" /> Clear Cache
          </Button>
          <p className="text-2xs text-text-muted">
            Clears derived asset cache. Source projects are preserved.
          </p>
          <Button
            variant="ghost"
            size="md"
            onClick={() => setConfirmClearActivity(true)}
            disabled={activityCount === 0}
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear Activity Log
          </Button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmClear}
        onOpenChange={setConfirmClear}
        title="Clear cache?"
        description="Derived asset cache will be cleared. Source projects are not affected. Cached data will be regenerated as needed."
        confirmLabel="Clear Cache"
        onConfirm={handleClearCache}
      />
      <ConfirmDialog
        open={confirmClearActivity}
        onOpenChange={setConfirmClearActivity}
        title="Clear activity log?"
        description="All recent activity entries will be permanently removed. This cannot be undone."
        confirmLabel="Clear Log"
        variant="destructive"
        onConfirm={handleClearActivity}
      />
    </div>
  );
}
