'use client';

import { ProjectCard } from '@/components/dashboard/ProjectCard';
import type { ProjectMeta } from '@/types/project';

/**
 * ProjectGrid — UI_SPECIFICATION.md §14.4
 *
 * Responsive grid: 2 cols at md, 3 at lg, 4 at xl, 5 at 2xl+.
 * 1 col at sm and below.
 */

interface ProjectGridProps {
  projects: ProjectMeta[];
  onRename: (id: string, name: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ProjectGrid({ projects, onRename, onDuplicate, onDelete }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onRename={onRename}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
