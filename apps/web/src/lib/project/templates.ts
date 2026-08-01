/**
 * Template definitions — UI_SPECIFICATION.md §14.6
 *
 * Built-in starter templates for the New Project wizard.
 * Per architecture, templates are .aether files stored under
 * templates/. For MVP, they're virtual — selecting one creates
 * a new project with sensible defaults.
 */

import type { LucideIcon } from 'lucide-react';
import { Gamepad2, Crosshair, Sword, Grid3x3, Palette, BookOpen } from 'lucide-react';
import type { ProjectType } from '@/types/project';

export interface TemplateMeta {
  id: string;
  name: string;
  type: ProjectType;
  icon: LucideIcon;
  description: string;
  sceneCount: number;
  estimatedSize: string;
}

export const TEMPLATES: readonly TemplateMeta[] = [
  {
    id: '2d-platformer',
    name: 'Platformer',
    type: '2d',
    icon: Gamepad2,
    description: 'A 2D platformer with a controllable character, collectibles, and hazards.',
    sceneCount: 1,
    estimatedSize: '4 MB',
  },
  {
    id: '3d-fps',
    name: 'FPS',
    type: '3d',
    icon: Crosshair,
    description: 'A first-person shooter with movement, shooting, and basic enemies.',
    sceneCount: 1,
    estimatedSize: '12 MB',
  },
  {
    id: 'top-down-rpg',
    name: 'RPG',
    type: '3d',
    icon: Sword,
    description: 'A top-down RPG with character stats, dialogue, and turn-based combat.',
    sceneCount: 3,
    estimatedSize: '18 MB',
  },
  {
    id: 'match-3',
    name: 'Match-3',
    type: '2d',
    icon: Grid3x3,
    description: 'A grid-based match-3 puzzle game with combos and score tracking.',
    sceneCount: 1,
    estimatedSize: '6 MB',
  },
  {
    id: 'visual-novel',
    name: 'Visual Novel',
    type: '2d',
    icon: BookOpen,
    description: 'A story-driven visual novel with branching dialogue and character art.',
    sceneCount: 1,
    estimatedSize: '8 MB',
  },
  {
    id: 'creative-sandbox',
    name: 'Creative Sandbox',
    type: '3d',
    icon: Palette,
    description: 'An open 3D sandbox with no goals — perfect for experiments and AI art.',
    sceneCount: 1,
    estimatedSize: '10 MB',
  },
] as const;

export function getTemplate(id: string): TemplateMeta | null {
  return TEMPLATES.find((t) => t.id === id) ?? null;
}
