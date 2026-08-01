'use client';

import Link from 'next/link';
import {
  Menu,
  Undo2,
  Redo2,
  Play,
  Square,
  Save,
  Upload,
  Settings as SettingsIcon,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/common/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuShortcut,
} from '@/components/ui/dropdown-menu';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { useEditorStore } from '@/stores/editorStore';
import { cn } from '@/lib/utils';

/**
 * TopBar — UI_SPECIFICATION.md §7.1
 *
 * 48px tall. Sections (left to right):
 * 1. App menu (≡) → File / Edit / View / Tools / AI / Help
 * 2. Logo (clickable → dashboard)
 * 3. Project name (editable inline, future)
 * 4. Breadcrumb
 * 5. Workspace tabs (pill-style switcher)
 * 6. Undo/Redo
 * 7. Play / Save / Publish (primary actions)
 * 8. Settings gear
 * 9. User menu (future)
 */

const MENU_STRUCTURE = {
  File: [
    { label: 'New Project', shortcut: 'Ctrl+N' },
    { label: 'Open Project…', shortcut: 'Ctrl+O' },
    { label: 'Open Recent', shortcut: '' },
    { separator: true },
    { label: 'Save', shortcut: 'Ctrl+S' },
    { label: 'Save As…', shortcut: 'Ctrl+Shift+S' },
    { separator: true },
    { label: 'Export…', shortcut: 'Ctrl+Shift+E' },
    { label: 'Publish…', shortcut: 'Ctrl+P' },
  ],
  Edit: [
    { label: 'Undo', shortcut: 'Ctrl+Z' },
    { label: 'Redo', shortcut: 'Ctrl+Shift+Z' },
    { separator: true },
    { label: 'Cut', shortcut: 'Ctrl+X' },
    { label: 'Copy', shortcut: 'Ctrl+C' },
    { label: 'Paste', shortcut: 'Ctrl+V' },
    { label: 'Duplicate', shortcut: 'Ctrl+D' },
  ],
  View: [
    { label: 'Toggle Left Sidebar', shortcut: 'Ctrl+B' },
    { label: 'Toggle Right Sidebar', shortcut: 'Ctrl+Alt+I' },
    { label: 'Toggle Bottom Panel', shortcut: 'Ctrl+J' },
    { separator: true },
    { label: 'Fullscreen Viewport', shortcut: 'Ctrl+.' },
    { label: 'Reset Layout', shortcut: '' },
  ],
  Help: [
    { label: 'Keyboard Shortcuts', shortcut: '?' },
    { label: 'Documentation', shortcut: '' },
    { label: 'Community', shortcut: '' },
    { separator: true },
    { label: 'About Aether Studio', shortcut: '' },
  ],
} as const;

interface TopBarProps {
  projectName: string;
  onToggleSidebar?: () => void;
}

export function TopBar({ projectName, onToggleSidebar }: TopBarProps) {
  const { workspaces, activeWorkspaceId, setActiveWorkspace } = useWorkspaceStore();
  const { isPlaying, togglePlay } = useEditorStore();

  return (
    <header
      className="flex h-[48px] shrink-0 items-center gap-3 border-b border-border-subtle bg-panel px-2"
      role="banner"
    >
      {/* App menu (≡) */}
      <AppMenu />

      {/* Logo (clickable → dashboard) */}
      <Link
        href="/"
        className="flex items-center rounded-md p-1 transition-colors duration-fast hover:bg-surface-hover focus-visible:outline-none focus-visible:shadow-focus"
        aria-label="Back to dashboard"
      >
        <Logo size="sm" showWordmark={false} />
      </Link>

      {/* Breadcrumb: ProjectName › Workspace › Scene */}
      <nav
        aria-label="Breadcrumb"
        className="hidden items-center gap-1.5 text-sm text-text-muted md:flex"
      >
        <span className="font-medium text-text-primary">{projectName}</span>
        <ChevronRight className="h-3 w-3" />
        <span>
          {workspaces.find((w) => w.id === activeWorkspaceId)?.name ?? 'Editing'}
        </span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-text-muted">Scene: Main</span>
      </nav>

      {/* Workspace switcher (center-left, pills) — horizontally scrollable on narrow screens */}
      <nav
        className="ml-1 flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto rounded-md bg-surface p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Workspace switcher"
      >
        {workspaces.map((ws) => (
          <button
            key={ws.id}
            type="button"
            onClick={() => setActiveWorkspace(ws.id)}
            aria-pressed={activeWorkspaceId === ws.id}
            className={cn(
              'flex h-7 shrink-0 items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium transition-colors duration-fast',
              'focus-visible:outline-none focus-visible:shadow-focus',
              activeWorkspaceId === ws.id
                ? 'bg-accent text-text-inverse'
                : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
            )}
          >
            {ws.name}
          </button>
        ))}
      </nav>

      {/* Spacer — hidden on narrow screens since workspace switcher is flex-1 */}
      <div className="hidden lg:block flex-1" />

      {/* Undo / Redo — hidden on narrow screens */}
      <div className="hidden items-center gap-0.5 sm:flex">
        <Button
          variant="ghost"
          size="icon-sm"
          disabled
          aria-label="Undo (Ctrl+Z)"
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          disabled
          aria-label="Redo (Ctrl+Shift+Z)"
          title="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="hidden h-4 w-px bg-border-subtle sm:block" aria-hidden="true" />

      {/* Play / Save / Publish */}
      <Button
        variant={isPlaying ? 'action' : 'hero'}
        size="md"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Stop (F5)' : 'Play (F5)'}
        title={isPlaying ? 'Stop (F5)' : 'Play (F5)'}
      >
        {isPlaying ? (
          <>
            <Square className="h-3.5 w-3.5 fill-current" /> Stop
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5 fill-current" /> Play
          </>
        )}
      </Button>

      <Button
        variant="secondary"
        size="md"
        className="hidden md:inline-flex"
        aria-label="Save (Ctrl+S)"
        title="Save (Ctrl+S)"
      >
        <Save className="h-3.5 w-3.5" /> Save
      </Button>

      <Button
        variant="ghost"
        size="md"
        className="hidden md:inline-flex"
        aria-label="Publish (Ctrl+P)"
        title="Publish (Ctrl+P)"
      >
        <Upload className="h-3.5 w-3.5" /> Publish
      </Button>

      <div className="hidden h-4 w-px bg-border-subtle sm:block" aria-hidden="true" />

      {/* Settings — opens dialog (handled by ProductivityProvider) */}
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent('aether:open-settings'))}
        className="flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
        aria-label="Settings (Ctrl+,)"
        title="Settings (Ctrl+,)"
      >
        <SettingsIcon className="h-4 w-4" />
      </button>

      {/* Mobile sidebar toggle (below md) */}
      <button
        type="button"
        onClick={onToggleSidebar}
        className="ml-1 flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary md:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-4 w-4" />
      </button>
    </header>
  );
}

/**
 * AppMenu — the hamburger menu in the top-left.
 * UI_SPECIFICATION.md §7.1 (app menu ≡ → File / Edit / View / Tools / AI / Help).
 */
function AppMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
          aria-label="Application menu"
        >
          <Menu className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {(Object.keys(MENU_STRUCTURE) as ReadonlyArray<keyof typeof MENU_STRUCTURE>).map(
          (menuName) => (
            <DropdownMenuItem key={menuName} className="flex-col items-start gap-0 px-2 py-0">
              <div className="flex w-full items-center justify-between py-1 text-xs font-semibold uppercase tracking-wide text-text-muted">
                {menuName}
              </div>
            </DropdownMenuItem>
          )
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <span>Keyboard Shortcuts</span>
          <DropdownMenuShortcut>?</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span>About Aether Studio</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
