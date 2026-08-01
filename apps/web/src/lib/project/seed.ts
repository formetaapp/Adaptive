/**
 * Sample project seeds — UI_SPECIFICATION.md §14 (dashboard demo)
 *
 * Seeds 3 demo projects on first run (if the project store is empty)
 * so the dashboard isn't blank. These are realistic examples used
 * to verify the dashboard UI end-to-end.
 */

import { projectManager } from '@/lib/project/ProjectManager';
import { storage } from '@/lib/persistence/storageAdapter';
import type { NewProjectInput } from '@/types/project';

const SEED_FLAG_KEY = 'aether:seeded';

const SAMPLE_PROJECTS: ReadonlyArray<Omit<NewProjectInput, 'settings'> & { daysAgo: number }> = [
  {
    name: 'Whimsy Forge',
    description: 'A 3D adventure game with procedural terrain and dynamic lighting.',
    type: '3d',
    daysAgo: 0,
  },
  {
    name: 'Next Wave',
    description: 'A 2D side-scrolling shooter with ship upgrades.',
    type: '2d',
    daysAgo: 1,
  },
  {
    name: 'Pixel Dungeon',
    description: 'Roguelike dungeon crawler with pixel-art aesthetic.',
    type: '2d',
    daysAgo: 4,
  },
];

/**
 * Seeds demo projects once, on first run.
 * Idempotent: if seeded flag is set, does nothing.
 */
export async function seedSampleProjects(): Promise<void> {
  const alreadySeeded = await storage.get<boolean>(SEED_FLAG_KEY);
  if (alreadySeeded) return;

  const existing = await projectManager.list();
  if (existing.length > 0) {
    await storage.set(SEED_FLAG_KEY, true);
    return;
  }

  // Create the seed projects
  for (const sample of SAMPLE_PROJECTS) {
    const created = await projectManager.create({
      name: sample.name,
      description: sample.description,
      type: sample.type,
    });
    // Backdate the timestamps so they appear older in the activity feed
    const oldTime = Date.now() - sample.daysAgo * 24 * 60 * 60 * 1000;
    created.createdAt = oldTime;
    created.updatedAt = oldTime;
    created.fileSize = sample.type === '3d' ? 12_400_000 : 4_200_000;
    created.sceneCount = 1;
    created.assetCount = sample.type === '3d' ? 24 : 12;
    await projectManager.save(created);
  }

  await storage.set(SEED_FLAG_KEY, true);
}
