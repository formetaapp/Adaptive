/**
 * Project Manager — UI_SPECIFICATION.md §15
 *
 * CRUD for projects. Persists metadata to localStorage. Each project
 * gets its own key under aether:project:<id>. An index key lists all
 * project IDs in order of last-updated.
 *
 * Also maintains the recent-activity log (UI spec §14.7).
 */

import { storage } from '@/lib/persistence/storageAdapter';
import { newProjectId, newActivityId } from '@/lib/utils/id';
import {
  DEFAULT_PROJECT_SETTINGS,
  type ActivityEntry,
  type NewProjectInput,
  type Project,
  type ProjectMeta,
  STORAGE_KEYS,
} from '@/types/project';

const PROJECT_KEY = (id: string) => `${STORAGE_KEYS.projectPrefix}${id}`;

export class ProjectManager {
  /** List all projects, sorted by updatedAt descending. */
  async list(): Promise<ProjectMeta[]> {
    const ids = await storage.list(STORAGE_KEYS.projectPrefix);
    const metas: ProjectMeta[] = [];
    for (const key of ids) {
      const id = key.slice(STORAGE_KEYS.projectPrefix.length);
      const project = await this.loadProject(id);
      if (project) metas.push(this.toMeta(project));
    }
    metas.sort((a, b) => b.updatedAt - a.updatedAt);
    return metas;
  }

  /** Get one project's metadata (lightweight). */
  async getMeta(id: string): Promise<ProjectMeta | null> {
    const project = await this.loadProject(id);
    return project ? this.toMeta(project) : null;
  }

  /** Create a new project and persist it. */
  async create(input: NewProjectInput): Promise<Project> {
    const now = Date.now();
    const id = newProjectId();
    const project: Project = {
      id,
      name: input.name,
      description: input.description,
      type: input.type,
      templateId: input.templateId,
      createdAt: now,
      updatedAt: now,
      fileSize: 0,
      sceneCount: input.templateId ? 1 : 0,
      assetCount: 0,
      tags: [],
      settings: { ...DEFAULT_PROJECT_SETTINGS, ...input.settings },
      workspaces: ['editing', 'animation', 'ai-composition', 'visual-scripting', 'build-publish'],
      activeWorkspaceId: 'editing',
      scene: null,
      assets: {},
    };
    await storage.set(PROJECT_KEY(id), project);
    await this.appendActivity({
      type: 'created',
      projectId: id,
      projectName: project.name,
      description: `Created ${project.name}`,
    });
    return project;
  }

  /** Load a project (full). */
  async loadProject(id: string): Promise<Project | null> {
    return await storage.get<Project>(PROJECT_KEY(id));
  }

  /** Save a project (full). */
  async save(project: Project): Promise<void> {
    project.updatedAt = Date.now();
    await storage.set(PROJECT_KEY(project.id), project);
  }

  /** Save metadata only (lightweight, used by dashboard renames). */
  async saveMeta(meta: ProjectMeta): Promise<void> {
    const project = await this.loadProject(meta.id);
    if (!project) return;
    Object.assign(project, meta);
    project.updatedAt = Date.now();
    await storage.set(PROJECT_KEY(project.id), project);
  }

  /** Delete a project (with confirmation handled by caller). */
  async delete(id: string): Promise<void> {
    const project = await this.loadProject(id);
    await storage.remove(PROJECT_KEY(id));
    if (project) {
      await this.appendActivity({
        type: 'deleted',
        projectId: id,
        projectName: project.name,
        description: `Deleted ${project.name}`,
      });
    }
  }

  /** Duplicate a project (deep copy, new ID, name suffixed with " copy"). */
  async duplicate(id: string): Promise<Project> {
    const original = await this.loadProject(id);
    if (!original) throw new Error(`Project not found: ${id}`);
    const now = Date.now();
    const newId = newProjectId();
    const copy: Project = {
      ...original,
      id: newId,
      name: `${original.name} copy`,
      createdAt: now,
      updatedAt: now,
    };
    await storage.set(PROJECT_KEY(newId), copy);
    await this.appendActivity({
      type: 'created',
      projectId: newId,
      projectName: copy.name,
      description: `Duplicated ${original.name} as ${copy.name}`,
    });
    return copy;
  }

  /** Rename a project. */
  async rename(id: string, name: string): Promise<void> {
    const project = await this.loadProject(id);
    if (!project) return;
    project.name = name;
    project.updatedAt = Date.now();
    await storage.set(PROJECT_KEY(id), project);
  }

  // --- Activity log ---

  async listActivity(limit = 10): Promise<ActivityEntry[]> {
    const all = (await storage.get<ActivityEntry[]>(STORAGE_KEYS.activity)) ?? [];
    return all.slice(0, limit);
  }

  async appendActivity(
    entry: Omit<ActivityEntry, 'id' | 'timestamp'> & { timestamp?: number }
  ): Promise<void> {
    const all = (await storage.get<ActivityEntry[]>(STORAGE_KEYS.activity)) ?? [];
    const newEntry: ActivityEntry = {
      id: newActivityId(),
      timestamp: entry.timestamp ?? Date.now(),
      type: entry.type,
      projectId: entry.projectId,
      projectName: entry.projectName,
      description: entry.description,
    };
    all.unshift(newEntry);
    // Keep max 100 entries
    await storage.set(STORAGE_KEYS.activity, all.slice(0, 100));
  }

  // --- Helpers ---

  private toMeta(project: Project): ProjectMeta {
    // Strip project-only fields to get lightweight meta
    const { settings: _settings, workspaces: _workspaces, activeWorkspaceId: _ws, scene: _scene, assets: _assets, ...meta } = project;
    return meta;
  }
}

export const projectManager = new ProjectManager();
