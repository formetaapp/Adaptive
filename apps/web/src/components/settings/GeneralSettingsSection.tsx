'use client';

import { useSettingsStore } from '@/stores/settingsStore';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { SettingRow } from '@/components/settings/SettingRow';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type { AutoSaveInterval, DefaultViewportMode, DefaultWorkspaceId } from '@/stores/settingsStore';

/**
 * GeneralSettingsSection — UI_SPECIFICATION.md §18.2.2
 *
 * Editor preferences: auto-save, grid, snap, default viewport/workspace,
 * confirmations, tooltips, tab size.
 */

const AUTO_SAVE_OPTIONS: ReadonlyArray<{ value: AutoSaveInterval; label: string }> = [
  { value: 'off', label: 'Off' },
  { value: '30s', label: '30 seconds' },
  { value: '1m', label: '1 minute' },
  { value: '5m', label: '5 minutes' },
];

const VIEWPORT_OPTIONS: ReadonlyArray<{ value: DefaultViewportMode; label: string }> = [
  { value: '2d', label: '2D' },
  { value: '3d', label: '3D' },
];

const WORKSPACE_OPTIONS: ReadonlyArray<{ value: DefaultWorkspaceId; label: string }> = [
  { value: 'editing', label: 'Editing' },
  { value: 'animation', label: 'Animation' },
  { value: 'ai-composition', label: 'AI Composition' },
  { value: 'visual-scripting', label: 'Visual Scripting' },
  { value: 'build-publish', label: 'Build & Publish' },
];

export function GeneralSettingsSection() {
  const {
    autoSaveInterval,
    showGrid,
    gridSize,
    snapToGrid,
    snapRotation,
    defaultViewportMode,
    defaultWorkspace,
    confirmBeforeDelete,
    showTooltips,
    tabSize,
    updateEditor,
  } = useSettingsStore();

  return (
    <div className="flex flex-col gap-5 py-2">
      {/* Auto-save */}
      <SettingRow label="Auto-save" hint="Automatically save project changes at this interval.">
        <Select
          value={autoSaveInterval}
          onValueChange={(v) => updateEditor({ autoSaveInterval: v as AutoSaveInterval })}
        >
          <SelectTrigger className="w-40" aria-label="Auto-save interval">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AUTO_SAVE_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>

      {/* Show grid */}
      <SettingRow label="Show grid" hint="Display the infinite grid in the 3D viewport.">
        <Switch
          checked={showGrid}
          onCheckedChange={(v) => updateEditor({ showGrid: v })}
          aria-label="Show grid"
        />
      </SettingRow>

      {/* Grid size */}
      <SettingRow label="Grid size" hint="Size of each grid cell in meters.">
        <div className="flex w-40 items-center gap-2">
          <Slider
            value={[gridSize]}
            min={0.25}
            max={4}
            step={0.25}
            onValueChange={(v) => updateEditor({ gridSize: v[0] ?? gridSize })}
            className="flex-1"
            aria-label="Grid size"
          />
          <span className="w-12 text-right font-mono text-xs text-text-secondary">
            {gridSize}m
          </span>
        </div>
      </SettingRow>

      {/* Snap to grid */}
      <SettingRow label="Snap to grid" hint="Snap object positions to the grid.">
        <Switch
          checked={snapToGrid}
          onCheckedChange={(v) => updateEditor({ snapToGrid: v })}
          aria-label="Snap to grid"
        />
      </SettingRow>

      {/* Snap rotation */}
      <SettingRow label="Snap rotation" hint="Rotation increment when holding Shift.">
        <Select
          value={String(snapRotation)}
          onValueChange={(v) => updateEditor({ snapRotation: Number(v) })}
        >
          <SelectTrigger className="w-40" aria-label="Snap rotation">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="15">15°</SelectItem>
            <SelectItem value="45">45°</SelectItem>
            <SelectItem value="90">90°</SelectItem>
          </SelectContent>
        </Select>
      </SettingRow>

      {/* Default viewport mode */}
      <SettingRow label="Default viewport" hint="Initial viewport mode for new projects.">
        <SegmentedOptions
          options={VIEWPORT_OPTIONS}
          value={defaultViewportMode}
          onChange={(v) => updateEditor({ defaultViewportMode: v })}
        />
      </SettingRow>

      {/* Default workspace */}
      <SettingRow label="Default workspace" hint="Workspace shown when opening a project.">
        <Select
          value={defaultWorkspace}
          onValueChange={(v) => updateEditor({ defaultWorkspace: v as DefaultWorkspaceId })}
        >
          <SelectTrigger className="w-48" aria-label="Default workspace">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {WORKSPACE_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>

      {/* Confirm before delete */}
      <SettingRow label="Confirm before delete" hint="Show confirmation dialog when deleting nodes.">
        <Switch
          checked={confirmBeforeDelete}
          onCheckedChange={(v) => updateEditor({ confirmBeforeDelete: v })}
          aria-label="Confirm before delete"
        />
      </SettingRow>

      {/* Show tooltips */}
      <SettingRow label="Show tooltips" hint="Display tooltips on hover after 500ms.">
        <Switch
          checked={showTooltips}
          onCheckedChange={(v) => updateEditor({ showTooltips: v })}
          aria-label="Show tooltips"
        />
      </SettingRow>

      {/* Tab size */}
      <SettingRow label="Tab size" hint="Indentation width in code editor.">
        <SegmentedOptions
          options={[
            { value: 2 as const, label: '2 spaces' },
            { value: 4 as const, label: '4 spaces' },
          ]}
          value={tabSize}
          onChange={(v) => updateEditor({ tabSize: v })}
        />
      </SettingRow>
    </div>
  );
}

function SegmentedOptions<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-0.5 rounded-md bg-surface p-0.5">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={cn(
            'h-7 rounded-sm px-3 text-xs font-medium transition-colors duration-fast',
            'focus-visible:outline-none focus-visible:shadow-focus',
            value === o.value
              ? 'bg-accent text-text-inverse'
              : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
