/**
 * SettingRow — shared layout for settings entries.
 *
 * Used by General, Appearance, AI sections to keep the layout
 * consistent: label + hint on left, control on right.
 */

import { Label } from '@/components/ui/label';

export function SettingRow({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-1">
      <div className="flex flex-col gap-0.5">
        <Label>{label}</Label>
        {hint && <p className="text-2xs text-text-muted">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
