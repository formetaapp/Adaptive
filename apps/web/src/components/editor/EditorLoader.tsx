'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { EditorShell } from '@/components/editor/shell/EditorShell';
import { EditorLoadingState } from '@/components/editor/empty/EditorLoadingState';
import { EditorErrorState } from '@/components/editor/empty/EditorErrorState';
import { WelcomeOverlay } from '@/components/editor/empty/WelcomeOverlay';
import { EmptyEditor } from '@/components/editor/empty/EmptyEditor';
import { useEditorStore, projectMetaToContext } from '@/stores/editorStore';
import { projectManager } from '@/lib/project/ProjectManager';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

/**
 * EditorLoader — handles the project loading lifecycle.
 *
 * States:
 * 1. loading → EditorLoadingState (skeleton UI)
 * 2. error → EditorErrorState (retry + back to dashboard)
 * 3. loaded (no scene) → EditorShell with EmptyEditor in viewport + WelcomeOverlay
 * 4. loaded (has scene) → EditorShell (standard editor — M2+)
 *
 * Per UI_SPECIFICATION.md §16, when a project has no scene, the viewport
 * is replaced by the EmptyEditor welcome experience.
 */

interface EditorLoaderProps {
  projectId: string;
}

export function EditorLoader({ projectId }: EditorLoaderProps) {
  const router = useRouter();
  const { loadState, loadError, project, hasScene, setProject, setLoadState, setHasScene } =
    useEditorStore();
  const mountedRef = useRef(true);

  const loadProject = useCallback(async () => {
    setLoadState('loading');
    try {
      const meta = await projectManager.getMeta(projectId);
      if (!mountedRef.current) return;
      if (!meta) {
        setLoadState('error', 'Project not found. It may have been deleted.');
        return;
      }
      const ctx = projectMetaToContext(meta);
      setProject(ctx);
      // For M1·S5, all projects show the empty editor because the scene
      // data structure doesn't exist yet (scene graph ships in M2).
      // Even projects with sceneCount > 0 have no actual scene data.
      setHasScene(false);
      setLoadState('loaded');
    } catch (err) {
      if (!mountedRef.current) return;
      setLoadState('error', err instanceof Error ? err.message : 'Unknown error loading project');
    }
  }, [projectId, setProject, setLoadState, setHasScene]);

  // Load on mount
  useEffect(() => {
    mountedRef.current = true;
    void loadProject();
    return () => {
      mountedRef.current = false;
    };
  }, [loadProject]);

  // Loading state
  if (loadState === 'loading' || loadState === 'idle') {
    return <EditorLoadingState />;
  }

  // Error state
  if (loadState === 'error') {
    return (
      <EditorErrorState
        error={loadError ?? 'Unknown error'}
        onRetry={() => void loadProject()}
      />
    );
  }

  // Loaded — no project context (shouldn't happen, but guard)
  if (!project) {
    return (
      <EditorErrorState
        error="Project context is missing."
        onRetry={() => router.push('/')}
      />
    );
  }

  // Loaded — show editor shell
  return (
    <ErrorBoundary>
      <EditorShell
        projectName={project.name}
        project={project}
        hasScene={hasScene}
        emptyEditor={<EmptyEditor project={project} />}
      />
      <WelcomeOverlay projectId={project.id} />
    </ErrorBoundary>
  );
}
