'use client';

import { useRouter } from 'next/navigation';
import {
  FileBox,
  FolderOpen,
  Save,
  Upload,
  Sparkles,
  Trash2,
  History,
  type LucideIcon,
} from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import type { ActivityEntry } from '@/types/project';

/**
 * ActivityFeed — UI_SPECIFICATION.md §14.7
 *
 * List of recent activity. Format: [icon] [action] · [time].
 * Max 10 items. Click → relevant context (e.g., click "exported" →
 * opens project at build workspace).
 */

const ACTIVITY_ICONS: Record<ActivityEntry['type'], { icon: LucideIcon; color: string }> = {
  created: { icon: FileBox, color: 'text-accent' },
  opened: { icon: FolderOpen, color: 'text-text-secondary' },
  saved: { icon: Save, color: 'text-text-secondary' },
  exported: { icon: Upload, color: 'text-[#4F6EF7]' },
  'ai-generated': { icon: Sparkles, color: 'text-[#FACC15]' },
  deleted: { icon: Trash2, color: 'text-destructive' },
};

interface ActivityFeedProps {
  activity: ActivityEntry[];
}

export function ActivityFeed({ activity }: ActivityFeedProps) {
  const router = useRouter();

  if (activity.length === 0) {
    return (
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-semibold text-text-primary">Activity</h2>
        <div className="flex items-center gap-2 rounded-lg border border-border-subtle bg-panel p-4 text-sm text-text-muted">
          <History className="h-4 w-4" aria-hidden="true" />
          <span>No recent activity yet.</span>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-xl font-semibold text-text-primary">Activity</h2>
      <ul className="flex flex-col divide-y divide-border-subtle overflow-hidden rounded-lg border border-border-subtle bg-panel">
        {activity.map((entry) => {
          const { icon: Icon, color } = ACTIVITY_ICONS[entry.type];
          // Deleted entries have no project to navigate to.
          const isClickable = entry.type !== 'deleted' && entry.projectId;
          return (
            <li key={entry.id}>
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => {
                  if (isClickable && entry.projectId) {
                    router.push(`/editor/${entry.projectId}`);
                  }
                }}
                className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors duration-fast hover:bg-surface-hover disabled:cursor-default disabled:hover:bg-transparent"
              >
                <Icon className={`h-4 w-4 ${color} shrink-0`} aria-hidden="true" />
                <p className="flex-1 truncate text-sm text-text-primary">{entry.description}</p>
                <span className="text-2xs font-mono text-text-muted">{formatRelativeTime(entry.timestamp)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
