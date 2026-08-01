/**
 * Project store — UI_SPECIFICATION.md §14, §15
 *
 * Holds project list and currently-open project ID. Wires to the
 * ProjectManager for persistence (localStorage).
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { projectManager } from '@/lib/project/ProjectManager';
import type { NewProjectInput, ProjectMeta } from '@/types/project';

interface ProjectStore {
  projects: ProjectMeta[];
  currentProjectId: string | null;
  isLoading: boolean;
  isLoaded: boolean;
  error: string | null;

  loadProjects: () => Promise<void>;
  createProject: (input: NewProjectInput) => Promise<ProjectMeta>;
  deleteProject: (id: string) => Promise<void>;
  duplicateProject: (id: string) => Promise<ProjectMeta>;
  renameProject: (id: string, name: string) => Promise<void>;
  setCurrentProject: (id: string | null) => void;
}

export const useProjectStore = create<ProjectStore>()(
  immer((set) => ({
    projects: [],
    currentProjectId: null,
    isLoading: false,
    isLoaded: false,
    error: null,

    loadProjects: async () => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });
      try {
        const projects = await projectManager.list();
        set((state) => {
          state.projects = projects;
          state.isLoading = false;
          state.isLoaded = true;
        });
      } catch (err) {
        set((state) => {
          state.isLoading = false;
          state.isLoaded = true;
          state.error = err instanceof Error ? err.message : 'Failed to load projects';
        });
      }
    },

    createProject: async (input) => {
      const project = await projectManager.create(input);
      const meta: ProjectMeta = {
        id: project.id,
        name: project.name,
        description: project.description,
        type: project.type,
        templateId: project.templateId,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
        fileSize: project.fileSize,
        sceneCount: project.sceneCount,
        assetCount: project.assetCount,
        tags: project.tags,
        colorLabel: project.colorLabel,
      };
      set((state) => {
        state.projects.unshift(meta);
        state.currentProjectId = meta.id;
      });
      return meta;
    },

    deleteProject: async (id) => {
      await projectManager.delete(id);
      set((state) => {
        state.projects = state.projects.filter((p) => p.id !== id);
        if (state.currentProjectId === id) state.currentProjectId = null;
      });
    },

    duplicateProject: async (id) => {
      const project = await projectManager.duplicate(id);
      const meta: ProjectMeta = {
        id: project.id,
        name: project.name,
        description: project.description,
        type: project.type,
        templateId: project.templateId,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
        fileSize: project.fileSize,
        sceneCount: project.sceneCount,
        assetCount: project.assetCount,
        tags: project.tags,
        colorLabel: project.colorLabel,
      };
      set((state) => {
        state.projects.unshift(meta);
      });
      return meta;
    },

    renameProject: async (id, name) => {
      await projectManager.rename(id, name);
      set((state) => {
        const p = state.projects.find((p) => p.id === id);
        if (p) {
          p.name = name;
          p.updatedAt = Date.now();
        }
      });
    },

    setCurrentProject: (id) =>
      set((state) => {
        state.currentProjectId = id;
      }),
  }))
);
