/**
 * Theme system types — UI_SPECIFICATION.md §19.1, §19.3.2
 */

import type { AccentName } from '@aether/design-tokens/colors';
import type { DensityName } from '@aether/design-tokens/spacing';
import type { ThemeName } from '@aether/design-tokens/colors';

export type { AccentName, DensityName, ThemeName };

export type ResolvedThemeMode = 'dark' | 'light' | 'high-contrast';

export interface ThemeState {
  /** User-selected mode. 'system' follows OS preference. */
  mode: ThemeMode;
  /** Resolved mode after system preference applied. */
  resolvedMode: ResolvedThemeMode;
  /** Selected accent color. */
  accent: AccentName;
  /** Selected density. */
  density: DensityName;
  /** Whether to reduce motion (also respects OS setting). */
  reducedMotion: boolean;
}

export type ThemeMode = ThemeName | 'system';

export interface ThemeActions {
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: AccentName) => void;
  setDensity: (density: DensityName) => void;
  setReducedMotion: (reduced: boolean) => void;
  /** Re-resolves system theme (called by matchMedia listener). */
  syncWithSystem: () => void;
}
