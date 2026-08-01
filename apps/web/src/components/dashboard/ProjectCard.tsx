'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import {
  MoreHorizontal,
  FolderOpen,
  Calendar,
  Boxes,
  FileBox,
  Copy,
  Pencil,
  Trash2,
  Download,
  FolderSearch,
  BarChart3,
  ExternalLink,
} from 'lucide-react';
import { cn, formatRelativeTime, formatFileSize } from '@/lib/utils';
import { PROJECT_TYPE_LABELS, type ProjectMeta } from '@/types/project';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';

/**
 * ProjectCard — UI_SPECIFICATION.md §14.4, §15.3
 *
 * 220×180px card. Thumbnail (140px tall), name (600 weight),
 * type + last modified (muted). Hover lifts and shows actions.
 * Right-click shows full context menu per §15.3.
 */

interface ProjectCardProps {
  project: ProjectMeta;
  onRename: (id: string, name: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ProjectCard({ project, onRename, onDuplicate, onDelete }: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(project.name);
  const menuRef = useRef<HTMLDivElement>(null);
  const renameInputRef = useRef<HTMLInputElement>(null);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  // Focus rename input when entering rename mode
  useEffect(() => {
    if (renaming) {
      renameInputRef.current?.focus();
      renameInputRef.current?.select();
    }
  }, [renaming]);

  const handleRenameSubmit = () => {
    const trimmed = renameValue.trim();
    if (trimmed && trimmed !== project.name) {
      onRename(project.id, trimmed);
    } else {
      setRenameValue(project.name);
    }
    setRenaming(false);
  };

  const startRename = () => setRenaming(true);
  const startDuplicate = () => onDuplicate(project.id);
  const startDelete = () => setConfirmDelete(true);

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-panel transition-all duration-fast hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md focus-visible:outline-none focus-visible:shadow-focus">
            {/* Thumbnail (140px tall, 16:9 object-fit) */}
            <Link
              href={`/editor/${project.id}`}
              className="relative block h-[140px] overflow-hidden bg-surface"
              aria-label={`Open project ${project.name}`}
              onContextMenu={(e) => e.preventDefault()}
            >
              {/* Thumbnail placeholder — a tasteful gradient based on project type */}
              <div
                className={cn(
                  'absolute inset-0 transition-transform duration-slow group-hover:scale-105',
                  project.type === '2d' && 'bg-gradient-to-br from-accent/30 via-surface to-[#4F6EF7]/20',
                  project.type === '3d' && 'bg-gradient-to-br from-[#9B59B6]/30 via-surface to-accent/20',
                  project.type === 'mixed' && 'bg-gradient-to-br from-[#FACC15]/30 via-surface to-[#9B59B6]/20'
                )}
                aria-hidden="true"
              >
                {/* Icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {project.type === '2d' ? (
                    <FileBox className="h-10 w-10 text-text-muted/50" aria-hidden="true" />
                  ) : (
                    <Boxes className="h-10 w-10 text-text-muted/50" aria-hidden="true" />
                  )}
                </div>
              </div>
              {/* Type badge */}
              <span className="absolute right-2 top-2 rounded-sm bg-app/80 px-2 py-0.5 text-2xs font-semibold text-text-primary backdrop-blur-sm">
                {PROJECT_TYPE_LABELS[project.type]}
              </span>
            </Link>

            {/* Metadata */}
            <div className="flex flex-col gap-1 p-3">
              {renaming ? (
                <input
                  ref={renameInputRef}
                  type="text"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onBlur={handleRenameSubmit}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleRenameSubmit();
                    if (e.key === 'Escape') {
                      setRenameValue(project.name);
                      setRenaming(false);
                    }
                  }}
                  className="h-6 w-full rounded-sm border border-accent bg-surface px-1.5 text-sm font-semibold text-text-primary focus-visible:outline-none"
                  aria-label="Project name"
                />
              ) : (
                <Link
                  href={`/editor/${project.id}`}
                  className="truncate text-sm font-semibold text-text-primary hover:text-accent"
                >
                  {project.name}
                </Link>
              )}
              <div className="flex items-center gap-2 text-2xs text-text-muted">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                <span>{formatRelativeTime(project.updatedAt)}</span>
                <span aria-hidden="true">·</span>
                <span>{formatFileSize(project.fileSize)}</span>
              </div>
            </div>

            {/* Hover actions */}
            <div className="absolute right-2 top-[148px] flex items-center gap-0.5 opacity-0 transition-opacity duration-fast group-hover:opacity-100">
              <Link
                href={`/editor/${project.id}`}
                className="flex h-6 w-6 items-center justify-center rounded-sm bg-panel/90 text-text-secondary backdrop-blur-sm transition-colors duration-fast hover:bg-surface-active hover:text-text-primary"
                aria-label="Open project"
              >
                <FolderOpen className="h-3.5 w-3.5" />
              </Link>

              {/* More menu */}
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex h-6 w-6 items-center justify-center rounded-sm bg-panel/90 text-text-secondary backdrop-blur-sm transition-colors duration-fast hover:bg-surface-active hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
                  aria-label="Project options"
                  aria-expanded={menuOpen}
                >
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </button>
                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-7 z-dropdown w-44 overflow-hidden rounded-md border border-border-subtle bg-panel py-1 shadow-lg"
                  >
                    <MenuButton onClick={() => { setMenuOpen(false); startRename(); }}>
                      <Pencil className="h-3 w-3" /> Rename
                    </MenuButton>
                    <MenuButton onClick={() => { setMenuOpen(false); startDuplicate(); }}>
                      <Copy className="h-3 w-3" /> Duplicate
                    </MenuButton>
                    <MenuButton onClick={() => { setMenuOpen(false); /* export stub */ }}>
                      <Download className="h-3 w-3" /> Export
                    </MenuButton>
                    <div className="my-1 h-px bg-border-subtle" />
                    <MenuButton variant="destructive" onClick={() => { setMenuOpen(false); startDelete(); }}>
                      <Trash2 className="h-3 w-3" /> Delete
                    </MenuButton>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ContextMenuTrigger>

        {/* Right-click context menu per §15.3 */}
        <ContextMenuContent className="w-52">
          <ContextMenuItem asChild>
            <Link href={`/editor/${project.id}`} className="flex items-center gap-2">
              <FolderOpen className="h-3.5 w-3.5" /> Open
            </Link>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            <ExternalLink className="h-3.5 w-3.5" /> Open in New Window
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem onSelect={startRename}>
            <Pencil className="h-3.5 w-3.5" /> Rename
          </ContextMenuItem>
          <ContextMenuItem onSelect={startDuplicate}>
            <Copy className="h-3.5 w-3.5" /> Duplicate
          </ContextMenuItem>
          <ContextMenuItem disabled>
            <Download className="h-3.5 w-3.5" /> Export .aether File
          </ContextMenuItem>
          <ContextMenuItem disabled>
            <FolderSearch className="h-3.5 w-3.5" /> Reveal in File Manager
          </ContextMenuItem>
          <ContextMenuItem disabled>
            <BarChart3 className="h-3.5 w-3.5" /> Project Stats
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onSelect={startDelete}>
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      {/* Delete confirmation dialog */}
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete project?"
        description={`Are you sure you want to delete "${project.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={() => onDelete(project.id)}
      />
    </>
  );
}

function MenuButton({
  children,
  onClick,
  variant = 'default',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'destructive';
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2 px-3 py-1.5 text-xs transition-colors duration-fast',
        variant === 'destructive'
          ? 'text-destructive hover:bg-destructive hover:text-white'
          : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
      )}
    >
      {children}
    </button>
  );
}
