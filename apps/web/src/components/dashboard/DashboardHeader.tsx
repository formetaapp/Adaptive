'use client';

import Link from 'next/link';
import { Search, Plus, ChevronDown, User, Settings as SettingsIcon, LogOut, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/common/Logo';
import { Kbd } from '@/components/ui/kbd';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

/**
 * DashboardHeader — UI_SPECIFICATION.md §14.2
 *
 * Top of dashboard: Logo (→ root), search input, New Project button,
 * user menu (avatar + dropdown: Profile, Settings, Sign out).
 */

interface DashboardHeaderProps {
  onNewProject: () => void;
  onOpenSearch: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function DashboardHeader({
  onNewProject,
  onOpenSearch,
  searchQuery,
  onSearchChange,
}: DashboardHeaderProps) {
  return (
    <header
      className="sticky top-0 z-sticky-nav flex h-[48px] items-center gap-3 border-b border-border-subtle bg-panel/95 px-4 backdrop-blur-md"
      role="banner"
    >
      {/* Logo (clickable → root) */}
      <Link
        href="/"
        className="flex items-center rounded-md p-1 transition-colors duration-fast hover:bg-surface-hover focus-visible:outline-none focus-visible:shadow-focus"
        aria-label="Aether Studio home"
      >
        <Logo size="sm" />
      </Link>

      {/* Search input */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
        <input
          type="search"
          placeholder="Search projects, templates, docs…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={onOpenSearch}
          aria-label="Search"
          className="h-8 w-full rounded-md border border-border-subtle bg-surface pl-9 pr-12 text-sm text-text-primary placeholder:text-text-muted transition-colors duration-fast focus-visible:border-accent focus-visible:outline-none focus-visible:shadow-focus"
        />
        <kbd
          className="absolute right-2 top-1/2 -translate-y-1/2 hidden items-center gap-0.5 sm:flex"
          aria-hidden="true"
        >
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </kbd>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* New Project button */}
      <Button variant="primary" size="md" onClick={onNewProject}>
        <Plus className="h-4 w-4" /> New Project
      </Button>

      {/* User menu — avatar + dropdown per §14.2 */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex h-8 items-center gap-2 rounded-md p-1 pr-2 transition-colors duration-fast hover:bg-surface-hover focus-visible:outline-none focus-visible:shadow-focus"
            aria-label="User menu"
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-2xs font-bold text-text-inverse"
              aria-hidden="true"
            >
              AS
            </span>
            <ChevronDown className="h-3 w-3 text-text-muted" aria-hidden="true" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem disabled>
            <User className="h-3.5 w-3.5" /> Profile
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => window.dispatchEvent(new CustomEvent('aether:open-settings'))}>
            <SettingsIcon className="h-3.5 w-3.5" /> Settings
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            <FileText className="h-3.5 w-3.5" /> Documentation
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
