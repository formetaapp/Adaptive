'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardHero } from '@/components/dashboard/DashboardHero';
import { ProjectGrid } from '@/components/dashboard/ProjectGrid';
import { TemplateGallery } from '@/components/dashboard/TemplateGallery';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { EmptyDashboardState } from '@/components/dashboard/EmptyDashboardState';
import { NewProjectDialog } from '@/components/dashboard/NewProjectDialog';
import { useProjectStore } from '@/stores/projectStore';
import { useActivityStore } from '@/stores/activityStore';
import { useCommandPaletteStore } from '@/stores/commandPaletteStore';
import { seedSampleProjects } from '@/lib/project/seed';
import type { NewProjectInput, ProjectType } from '@/types/project';
import type { TemplateMeta } from '@/lib/project/templates';

/**
 * DashboardPage — UI_SPECIFICATION.md §14
 *
 * Full dashboard: header, hero (greeting + quick actions), recent
 * projects grid, template gallery, activity feed.
 *
 * First-run: shows EmptyDashboardState instead of projects grid.
 *
 * Keyboard shortcuts (Ctrl/Cmd+K for command palette, Ctrl/Cmd+N for
 * new project) are now handled globally by ProductivityProvider.
 * The dashboard only listens for the 'aether:new-project' custom
 * event (dispatched by the 'project.new' command).
 */

type NewProjectPreset = { type: ProjectType; mode: 'blank' | 'ai' } | null;

export default function DashboardPage() {
  const router = useRouter();
  const {
    projects,
    isLoaded,
    loadProjects,
    createProject,
    deleteProject,
    duplicateProject,
    renameProject,
  } = useProjectStore();
  const { activity, loadActivity } = useActivityStore();

  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [newProjectPreset, setNewProjectPreset] = useState<NewProjectPreset>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Open command palette (clicked on dashboard search input)
  const openCommandPalette = useCommandPaletteStore((s) => s.open);

  // Load projects + activity on mount (with one-time seed for first run)
  useEffect(() => {
    (async () => {
      await seedSampleProjects();
      await loadProjects();
      await loadActivity();
    })();
  }, [loadProjects, loadActivity]);

  // Listen for global 'aether:new-project' events (dispatched by
  // ProductivityProvider when the 'project.new' command runs).
  useEffect(() => {
    const handler = () => {
      setNewProjectPreset(null);
      setNewProjectOpen(true);
    };
    window.addEventListener('aether:new-project', handler);
    return () => window.removeEventListener('aether:new-project', handler);
  }, []);

  const handleNewProject = useCallback((preset: NewProjectPreset = null) => {
    setNewProjectPreset(preset);
    setNewProjectOpen(true);
  }, []);

  const handleCreate = useCallback(
    async (input: NewProjectInput) => {
      const meta = await createProject(input);
      // Reload activity to show the new "created" entry
      void loadActivity();
      // Navigate to the editor for the new project
      router.push(`/editor/${meta.id}`);
    },
    [createProject, loadActivity, router]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      await deleteProject(id);
      void loadActivity();
    },
    [deleteProject, loadActivity]
  );

  const handleDuplicate = useCallback(
    async (id: string) => {
      await duplicateProject(id);
      void loadActivity();
    },
    [duplicateProject, loadActivity]
  );

  const handleRename = useCallback(
    async (id: string, name: string) => {
      await renameProject(id, name);
      void loadActivity();
    },
    [renameProject, loadActivity]
  );

  const handleSelectTemplate = useCallback((template: TemplateMeta) => {
    setNewProjectPreset({ type: template.type, mode: 'blank' });
    setNewProjectOpen(true);
  }, []);

  const filteredProjects = searchQuery
    ? projects.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : projects;

  const isEmpty = isLoaded && projects.length === 0 && !searchQuery;
  const showProjects = !isEmpty && filteredProjects.length > 0;

  return (
    <div className="min-h-screen bg-app text-text-primary">
      <DashboardHeader
        onNewProject={() => handleNewProject()}
        onOpenSearch={openCommandPalette}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main id="main-content" className="mx-auto w-full max-w-[1600px] px-4 pb-16">
        {isEmpty ? (
          <EmptyDashboardState
            onCreateFirst={() => handleNewProject()}
            onBrowseTemplates={() => handleNewProject({ type: '2d', mode: 'blank' })}
          />
        ) : (
          <>
            <DashboardHero
              onNew2D={() => handleNewProject({ type: '2d', mode: 'blank' })}
              onNew3D={() => handleNewProject({ type: '3d', mode: 'blank' })}
              onBrowseTemplates={() => handleNewProject({ type: '2d', mode: 'blank' })}
              onGenerateWithAI={() => handleNewProject({ type: '2d', mode: 'ai' })}
            />

            {showProjects && (
              <section className="flex flex-col gap-3 py-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-text-primary">
                    {searchQuery ? `Results (${filteredProjects.length})` : 'Recent Projects'}
                  </h2>
                  {!searchQuery && projects.length > 0 && (
                    <button
                      type="button"
                      className="text-sm text-text-secondary transition-colors duration-fast hover:text-text-primary"
                    >
                      View All →
                    </button>
                  )}
                </div>
                <ProjectGrid
                  projects={filteredProjects}
                  onRename={handleRename}
                  onDuplicate={handleDuplicate}
                  onDelete={handleDelete}
                />
              </section>
            )}

            {!searchQuery && <div className="py-6"><TemplateGallery onSelectTemplate={handleSelectTemplate} /></div>}

            {!searchQuery && <div className="py-6"><ActivityFeed activity={activity} /></div>}
          </>
        )}
      </main>

      {/* New Project dialog (Ctrl/Cmd+N opens this via ProductivityProvider) */}
      <NewProjectDialog
        open={newProjectOpen}
        onOpenChange={setNewProjectOpen}
        presetType={newProjectPreset?.type}
        presetMode={newProjectPreset?.mode}
        onCreate={handleCreate}
      />
    </div>
  );
}
