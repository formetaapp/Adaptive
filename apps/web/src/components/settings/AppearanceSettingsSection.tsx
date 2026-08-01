'use client';

import { useThemeStore } from '@/stores/themeStore';
import { VALID_ACCENT_NAMES, VALID_DENSITY_NAMES, VALID_THEME_NAMES } from '@/lib/theme/themeManager';
import type { AccentName, DensityName, ThemeMode } from '@/types/theme';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Check, Monitor, Moon, Sun, Contrast } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * AppearanceSettingsSection — UI_SPECIFICATION.md §18.2.1
 *
 * Theme mode (dark/light/high-contrast/system), accent color (6 options),
 * density (compact/comfortable/spacious), reduced motion toggle.
 */

const ACCENT_PREVIEW: Record<AccentName, string> = {
  teal: '#00D2A0',
  blue: '#4F6EF7',
  violet: '#9B59B6',
  magenta: '#EC4899',
  emerald: '#22C55E',
  amber: '#FACC15',
};

const THEME_OPTIONS: ReadonlyArray<{
  value: ThemeMode;
  label: string;
  icon: typeof Sun;
}> = [
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'high-contrast', label: 'High Contrast', icon: Contrast },
  { value: 'system', label: 'System', icon: Monitor },
];

export function AppearanceSettingsSection() {
  const { mode, accent, density, reducedMotion, setMode, setAccent, setDensity, setReducedMotion } =
    useThemeStore();

  return (
    <div className="flex flex-col gap-6 py-2">
      {/* Theme mode */}
      <section className="flex flex-col gap-2">
        <Label>Theme</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {THEME_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isActive = mode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setMode(opt.value)}
                aria-pressed={isActive}
                className={cn(
                  'flex h-16 flex-col items-center justify-center gap-1.5 rounded-md border text-xs font-medium transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:shadow-focus',
                  isActive
                    ? 'border-accent bg-accent-tint text-text-primary'
                    : 'border-border-subtle bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Accent color */}
      <section className="flex flex-col gap-2">
        <Label>Accent Color</Label>
        <div className="flex flex-wrap gap-2">
          {VALID_ACCENT_NAMES.map((accentName) => {
            const isActive = accent === accentName;
            return (
              <button
                key={accentName}
                type="button"
                onClick={() => setAccent(accentName as AccentName)}
                aria-label={`${accentName} accent`}
                aria-pressed={isActive}
                title={accentName.charAt(0).toUpperCase() + accentName.slice(1)}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-fast hover:scale-110',
                  'focus-visible:outline-none focus-visible:shadow-focus',
                  isActive ? 'border-text-primary' : 'border-transparent'
                )}
                style={{ backgroundColor: ACCENT_PREVIEW[accentName as AccentName] }}
              >
                {isActive && (
                  <Check
                    className="h-4 w-4 text-white drop-shadow"
                    aria-hidden="true"
                    style={{ mixBlendMode: 'difference' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Density */}
      <section className="flex flex-col gap-2">
        <Label>Density</Label>
        <div className="grid grid-cols-3 gap-2">
          {VALID_DENSITY_NAMES.map((densityName) => {
            const isActive = density === densityName;
            return (
              <button
                key={densityName}
                type="button"
                onClick={() => setDensity(densityName as DensityName)}
                aria-pressed={isActive}
                className={cn(
                  'flex h-12 items-center justify-center rounded-md border text-xs font-medium capitalize transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:shadow-focus',
                  isActive
                    ? 'border-accent bg-accent-tint text-text-primary'
                    : 'border-border-subtle bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                )}
              >
                {densityName}
              </button>
            );
          })}
        </div>
        <p className="text-2xs text-text-muted">
          Compact = Blender-style, Comfortable = Unity-style (default), Spacious = Figma-style.
        </p>
      </section>

      {/* Reduced motion */}
      <section className="flex items-start justify-between gap-4 py-1">
        <div className="flex flex-col gap-0.5">
          <Label>Reduce motion</Label>
          <p className="text-2xs text-text-muted">
            Disables non-essential animations. Also respects your OS setting.
          </p>
        </div>
        <Switch
          checked={reducedMotion}
          onCheckedChange={setReducedMotion}
          aria-label="Reduce motion"
        />
      </section>
    </div>
  );
}

// Reference to silence unused import warnings (constants are used implicitly via the cast above)
void VALID_THEME_NAMES;
