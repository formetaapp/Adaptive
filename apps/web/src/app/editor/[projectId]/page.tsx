/**
 * Editor route — UI_SPECIFICATION.md §4 (workspaces), §7 (toolbar), §16 (empty editor)
 *
 * Dynamic route: /editor/[projectId]
 *
 * Step 5: Loads the actual project by ID via EditorLoader, which handles:
 * - Loading state (skeleton UI)
 * - Error state (retry + back to dashboard)
 * - Empty editor (no scene → welcome experience)
 * - Standard editor (has scene → M2+)
 */

import { EditorLoader } from '@/components/editor/EditorLoader';

interface EditorPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function EditorPage({ params }: EditorPageProps) {
  const { projectId } = await params;
  return <EditorLoader projectId={projectId} />;
}
