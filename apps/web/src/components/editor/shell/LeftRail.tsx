'use client';

import {
  Home,
  FolderOpen,
  Boxes,
  Package,
  Sparkles,
  Film,
  Workflow,
  Rocket,
  Settings as SettingsIcon,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Kbd } from '@/components/ui/kbd';
import { useWorkspaceStore, type WorkspaceId } from '@/stores/workspaceStore';

/**
 * LeftRail — UI_SPECIFICATION.md §7.3 (sidebar toolbar), §8.1 (left rail)
 *
 * 48px wide vertical strip of icon buttons for primary navigation.
 * Always visible (cannot be hidden). Tooltips on hover (500ms delay).
 *
 * Section dividers between functional groups:
 * - Group 1: Navigation (Home, Files)
 * - Group 2: Editing tools (Hierarchy, Assets, AI, Animation, VS, Build)
 * - Group 3: System (Settings, Help, Account)
 */

interface RailItem {
  icon: LucideIcon;
  label: string;
  shortcut?: string;
  workspaceId?: WorkspaceId;
  href?: string;
  isExternal?: boolean;
}

const NAV_GROUP: RailItem[] = [
  { icon: Home, label: 'Dashboard', href: '/', isExternal: true },
  { icon: FolderOpen, label: 'Project Files', shortcut: 'Ctrl+Shift+F' },
];

const EDITING_GROUP: RailItem[] = [
  { icon: Boxes, label: 'Scene Hierarchy', shortcut: 'Ctrl+Alt+H', workspaceId: 'editing' },
  { icon: Package, label: 'Asset Browser', shortcut: 'Ctrl+Alt+A', workspaceId: 'editing' },
  { icon: Sparkles, label: 'AI Assistant', shortcut: 'Ctrl+Shift+A', workspaceId: 'ai-composition' },
  { icon: Film, label: 'Animation', shortcut: 'Ctrl+2', workspaceId: 'animation' },
  { icon: Workflow, label: 'Visual Scripting', shortcut: 'Ctrl+4', workspaceId: 'visual-scripting' },
  { icon: Rocket, label: 'Build & Publish', shortcut: 'Ctrl+5', workspaceId: 'build-publish' },
];

const SYSTEM_GROUP: RailItem[] = [
  { icon: SettingsIcon, label: 'Settings', shortcut: 'Ctrl+,', href: '/settings', isExternal: true },
  { icon: HelpCircle, label: 'Help' },
];

export function LeftRail() {
  const { activeWorkspaceId, setActiveWorkspace } = useWorkspaceStore();

  return (
    <TooltipProvider delayDuration={500} skipDelayDuration={300}>
      <nav
        className="flex w-[48px] shrink-0 flex-col items-center gap-1 border-r border-border-subtle bg-panel py-2"
        aria-label="Primary navigation"
      >
        {/* Group 1: Navigation */}
        <RailGroup>
          {NAV_GROUP.map((item) => (
            <RailButton
              key={item.label}
              item={item}
              onClick={() => {
                if (item.workspaceId) setActiveWorkspace(item.workspaceId);
              }}
            />
          ))}
        </RailGroup>

        <RailDivider />

        {/* Group 2: Editing tools (active workspace highlighted) */}
        <RailGroup>
          {EDITING_GROUP.map((item) => {
            const isActive = item.workspaceId === activeWorkspaceId;
            return (
              <RailButton
                key={item.label}
                item={item}
                active={isActive}
                onClick={() => {
                  if (item.workspaceId) setActiveWorkspace(item.workspaceId);
                }}
              />
            );
          })}
        </RailGroup>

        <div className="flex-1" />

        {/* Group 3: System */}
        <RailGroup>
          {SYSTEM_GROUP.map((item) => (
            <RailButton key={item.label} item={item} />
          ))}
        </RailGroup>

        {/* User avatar — links to account/settings */}
        <RailDivider />
        <Link
          href="/settings"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-2xs font-bold text-text-inverse transition-transform duration-fast hover:scale-105 focus-visible:outline-none focus-visible:shadow-focus"
          aria-label="Account: open settings"
          title="Account"
        >
          AS
        </Link>
      </nav>
    </TooltipProvider>
  );
}

function RailGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col items-center gap-1">{children}</div>;
}

function RailDivider() {
  return <div className="my-1 h-px w-6 bg-border-subtle" aria-hidden="true" />;
}

interface RailButtonProps {
  item: RailItem;
  active?: boolean;
  onClick?: () => void;
}

function RailButton({ item, active = false, onClick }: RailButtonProps) {
  const Icon = item.icon;

  const content = (
    <button
      type="button"
      onClick={onClick}
      aria-label={item.shortcut ? `${item.label} (${item.shortcut})` : item.label}
      aria-pressed={active}
      className={cn(
        'relative flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-fast',
        'focus-visible:outline-none focus-visible:shadow-focus',
        active
          ? 'bg-accent-tint text-accent'
          : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
      )}
    >
      {/* Active indicator: 2px accent left border */}
      {active && (
        <span
          className="absolute left-[-6px] top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-accent"
          aria-hidden="true"
        />
      )}
      <Icon className="h-[var(--density-icon-size)] w-[var(--density-icon-size)]" />
    </button>
  );

  // External links (dashboard, settings) — wrap in <Link>
  if (item.href && item.isExternal) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Link href={item.href}>{content}</Link>
        </TooltipTrigger>
        <TooltipContent side="right">
          <RailTooltipContent item={item} />
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{content}</TooltipTrigger>
      <TooltipContent side="right">
        <RailTooltipContent item={item} />
      </TooltipContent>
    </Tooltip>
  );
}

function RailTooltipContent({ item }: { item: RailItem }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-medium">{item.label}</span>
      {item.shortcut && (
        <span className="flex items-center gap-1 text-2xs text-text-muted">
          <Kbd>{item.shortcut}</Kbd>
        </span>
      )}
    </div>
  );
}
