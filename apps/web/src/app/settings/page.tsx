/**
 * Settings route — UI_SPECIFICATION.md §18
 *
 * Standalone settings page (also reachable via modal dialog from
 * the editor). Uses the same section components as SettingsDialog
 * for consistency.
 */

import { SettingsPageContent } from '@/components/settings/SettingsPageContent';

export default function SettingsPage() {
  return <SettingsPageContent />;
}
