/**
 * Theme manager — applies theme state to the DOM.
 *
 * Single responsibility: translate ThemeState into data-* attributes
 * on <html>. Persisted to localStorage. Listens to OS preference changes
 * when mode === 'system'.
 *
 * UI_SPECIFICATION.md §4 (Theme application flow)
 */

import type { AccentName, DensityName, ResolvedThemeMode, ThemeMode } from '@/types/theme';

const STORAGE_KEY = 'aether:theme';
const VALID_THEMES: readonly ResolvedThemeMode[] = ['dark', 'light', 'high-contrast'];
const VALID_ACCENTS: readonly AccentName[] = [
  'teal',
  'blue',
  'violet',
  'magenta',
  'emerald',
  'amber',
];
const VALID_DENSITIES: readonly DensityName[] = ['compact', 'comfortable', 'spacious'];

export interface PersistedThemeState {
  mode: ThemeMode;
  accent: AccentName;
  density: DensityName;
  reducedMotion: boolean;
}

const DEFAULT_STATE: PersistedThemeState = {
  mode: 'dark',
  accent: 'teal',
  density: 'comfortable',
  reducedMotion: false,
};

/**
 * Resolve 'system' mode to a concrete theme based on prefers-color-scheme.
 * System preference resolves to 'dark' or 'light' (never 'high-contrast',
 * which is a user-explicit choice).
 */
export function resolveSystemTheme(): ResolvedThemeMode {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveTheme(mode: ThemeMode): ResolvedThemeMode {
  if (mode === 'system') return resolveSystemTheme();
  return mode;
}

/**
 * Apply theme state to <html> via data-* attributes.
 * Called whenever theme state changes.
 */
export function applyTheme(
  mode: ThemeMode,
  accent: AccentName,
  density: DensityName,
  reducedMotion: boolean
): void {
  if (typeof document === 'undefined') return;

  const resolved = resolveTheme(mode);
  const root = document.documentElement;

  root.setAttribute('data-theme', resolved);
  root.setAttribute('data-accent', accent);
  root.setAttribute('data-density', density);

  // Reduced motion: combine user preference with OS preference
  const osReduced = prefersReducedMotion();
  const effectiveReduced = reducedMotion || osReduced;
  root.setAttribute('data-reduced-motion', String(effectiveReduced));
}

/**
 * Check OS prefers-reduced-motion setting.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Persist theme state to localStorage.
 */
export function persistTheme(state: PersistedThemeState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage might be unavailable (private mode, etc.) — silently ignore.
  }
}

/**
 * Load persisted theme state from localStorage.
 * Falls back to defaults if missing or invalid.
 */
export function loadPersistedTheme(): PersistedThemeState {
  if (typeof window === 'undefined') return DEFAULT_STATE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;

    const parsed = JSON.parse(raw) as Partial<PersistedThemeState>;
    return {
      mode: VALID_THEMES.includes(parsed.mode as ResolvedThemeMode) ||
        parsed.mode === 'system'
        ? (parsed.mode as ThemeMode)
        : DEFAULT_STATE.mode,
      accent: VALID_ACCENTS.includes(parsed.accent as AccentName)
        ? (parsed.accent as AccentName)
        : DEFAULT_STATE.accent,
      density: VALID_DENSITIES.includes(parsed.density as DensityName)
        ? (parsed.density as DensityName)
        : DEFAULT_STATE.density,
      reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : false,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

/**
 * Subscribe to OS theme changes (only meaningful when mode === 'system').
 * Returns an unsubscribe function.
 */
export function subscribeToSystemThemeChanges(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = () => callback();
  mediaQuery.addEventListener('change', handler);
  return () => mediaQuery.removeEventListener('change', handler);
}

/**
 * Subscribe to OS reduced-motion changes.
 */
export function subscribeToReducedMotionChanges(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const handler = () => callback();
  mediaQuery.addEventListener('change', handler);
  return () => mediaQuery.removeEventListener('change', handler);
}

export const VALID_THEME_NAMES = VALID_THEMES;
export const VALID_ACCENT_NAMES = VALID_ACCENTS;
export const VALID_DENSITY_NAMES = VALID_DENSITIES;
export const THEME_STORAGE_KEY = STORAGE_KEY;
