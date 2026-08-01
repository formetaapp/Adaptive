'use client';

import { useEffect, useState } from 'react';
import { History, type LucideIcon } from 'lucide-react';
import { projectManager } from '@/lib/project/ProjectManager';
import { formatRelativeTime } from '@/lib/utils';
import type { ActivityEntry } from '@/types/project';

/**
 * EditorRecentActivity — UI_SPECIFICATION.md §14.7 (adapted for editor)
 *
 * Shows recent activity for the current project (filtered by projectId).
 * Uses the existing ProjectManager to load activity — no duplicate store.
 */

const ACTIVITY_ICONS: Record<ActivityEntry['type'], { icon: LucideIcon; color: string }> = {
  created: { icon: History, color: 'text-accent' },
  opened: { icon: History, color: 'text-text-secondary' },
  saved: { icon: History, color: 'text-text-secondary' },
  exported: { icon: History, color: 'text-[#4F6EF7]' },
  'ai-generated': { icon: History, color: 'text-[#FACC15]' },
  deleted: { icon: History, color: 'text-destructive' },
};

interface EditorRecentActivityProps {
  projectId: string;
}

export function EditorRecentActivity({ projectId }: EditorRecentActivityProps) {
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const all = await projectManager.listActivity(20);
        if (cancelled) return;
        // Filter to only this project's activity
        setActivity(all.filter((a) => a.projectId === projectId));
      } catch {
        if (!cancelled) setActivity([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  return (
    <section
      className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-panel p-4"
      aria-label="Recent activity"
    >
      <div className="flex items-center gap-2">
        <History className="h-4 w-4 text-text-muted" aria-hidden="true" />
        <h2 className="font-display text-sm font-semibold text-text-primary">Recent Activity</h2>
      </div>
      {loading ? (
        <div className="flex items-center gap-2 py-4 text-xs text-text-muted">
          <div className="h-3 w-3 animate-spin rounded-full border-2 border-border-subtle border-t-accent" aria-hidden="true" />
          Loading…
        </div>
      ) : activity.length === 0 ? (
        <p className="py-4 text-xs text-text-muted">No activity yet for this project.</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {activity.slice(0, 5).map((entry) => {
            const { icon: Icon, color } = ACTIVITY_ICONS[entry.type];
            return (
              <li key={entry.id} className="flex items-center gap-2 py-1">
                <Icon className={`h-3 w-3 shrink-0 ${color}`} aria-hidden="true" />
                <p className="flex-1 truncate text-xs text-text-primary">{entry.description}</p>
                <span className="text-2xs font-mono text-text-muted">
                  {formatRelativeTime(entry.timestamp)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
