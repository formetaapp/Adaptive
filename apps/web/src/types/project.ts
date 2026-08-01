/**
 * Project types — UI_SPECIFICATION.md §15.4
 */

export type ProjectType = '2d' | '3d' | 'mixed';

export type ProjectTag = string;

export interface ProjectMeta {
  id: string; // ULID
  name: string;
  description?: string;
  type: ProjectType;
  templateId?: string;
  createdAt: number; // epoch ms
  updatedAt: number; // epoch ms
  thumbnailBlobKey?: string; // IndexedDB key
  fileSize: number; // bytes
  sceneCount: number;
  assetCount: number;
  tags: ProjectTag[];
  colorLabel?: string; // user-defined color label
}

export interface ProjectSettings {
  targetResolution: { width: number; height: number };
  backgroundColor: string;
  gravity: { x: number; y: number; z: number };
}

export interface Project extends ProjectMeta {
  settings: ProjectSettings;
  workspaces: string[];
  activeWorkspaceId: string;
  scene: null; // until Milestone 2
  assets: Record<string, unknown>; // until Milestone 3
}

export interface NewProjectInput {
  name: string;
  description?: string;
  type: ProjectType;
  templateId?: string;
  aiPrompt?: string;
  settings?: Partial<ProjectSettings>;
}

export interface ActivityEntry {
  id: string;
  type: 'created' | 'opened' | 'saved' | 'exported' | 'ai-generated' | 'deleted';
  projectId?: string;
  projectName?: string;
  description: string;
  timestamp: number;
}

// Storage keys
export const STORAGE_KEYS = {
  projects: 'aether:projects',
  projectPrefix: 'aether:project:',
  activity: 'aether:activity',
} as const;

export const DEFAULT_PROJECT_SETTINGS: ProjectSettings = {
  targetResolution: { width: 1920, height: 1080 },
  backgroundColor: '#0a0a0c',
  gravity: { x: 0, y: -9.81, z: 0 },
};

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  '2d': '2D',
  '3d': '3D',
  mixed: 'Mixed',
};
