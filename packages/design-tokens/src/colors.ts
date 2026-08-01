/**
 * Color tokens — UI_SPECIFICATION.md §19.1
 *
 * Three layers:
 * 1. Primitive palette (raw colors)
 * 2. Semantic tokens (named by purpose)
 * 3. Component tokens (named by component — applied in CSS)
 *
 * Components never reference hex values directly. All colors resolve
 * via CSS variables that change based on data-theme + data-accent.
 */

// ----------------------------------------------------------------------------
// Primitive palette — UI_SPECIFICATION.md §19.1.5 (Accent options)
// ----------------------------------------------------------------------------

export const accents = {
  teal: {
    DEFAULT: '#00D2A0',
    hover: '#00E5B5',
    active: '#00B88C',
    tint: 'rgba(0, 210, 160, 0.12)',
  },
  blue: {
    DEFAULT: '#4F6EF7',
    hover: '#6A85F9',
    active: '#3F5BD6',
    tint: 'rgba(79, 110, 247, 0.12)',
  },
  violet: {
    DEFAULT: '#9B59B6',
    hover: '#AE6FC8',
    active: '#83489F',
    tint: 'rgba(155, 89, 182, 0.12)',
  },
  magenta: {
    DEFAULT: '#EC4899',
    hover: '#F05FA8',
    active: '#C93A82',
    tint: 'rgba(236, 72, 153, 0.12)',
  },
  emerald: {
    DEFAULT: '#22C55E',
    hover: '#34D372',
    active: '#1BA34C',
    tint: 'rgba(34, 197, 94, 0.12)',
  },
  amber: {
    DEFAULT: '#FACC15',
    hover: '#FBD835',
    active: '#D4AE0F',
    tint: 'rgba(250, 204, 21, 0.12)',
  },
} as const;

export type AccentName = keyof typeof accents;

// ----------------------------------------------------------------------------
// Fixed semantic colors — never change with theme/accent
// UI_SPECIFICATION.md §19.1 (axis colors, action color, status colors)
// ----------------------------------------------------------------------------

export const fixed = {
  /** Play/Record action color — always orange, regardless of accent. */
  action: {
    DEFAULT: '#FF8C42',
    hover: '#FF9D5C',
    active: '#E67530',
    tint: 'rgba(255, 140, 66, 0.12)',
  },
  /** Status colors — consistent across all themes. */
  success: '#22C55E',
  warning: '#FACC15',
  destructive: {
    DEFAULT: '#EF4444',
    hover: '#F87171',
    active: '#DC2626',
  },
  /** Axis colors — standard 3D software convention. */
  axis: {
    x: '#EF4444',
    y: '#22C55E',
    z: '#3B82F6',
  },
} as const;

// ----------------------------------------------------------------------------
// Theme palettes — UI_SPECIFICATION.md §19.1.2 / §19.1.3 / §19.1.4
// ----------------------------------------------------------------------------

export const darkTheme = {
  // Backgrounds (3-level depth system)
  '--bg-app': '#0A0A0C',
  '--bg-panel': '#111115',
  '--bg-surface': '#1A1A1E',
  '--bg-surface-hover': '#222228',
  '--bg-surface-active': '#2A2A30',

  // Borders
  '--border-subtle': '#2A2A30',
  '--border-strong': '#333338',
  '--border-focus': 'var(--accent)',

  // Text
  '--text-primary': '#F0F0F2',
  '--text-secondary': '#B4B4BC',
  '--text-muted': '#8A8A95',
  '--text-disabled': '#5A5A65',
  '--text-inverse': '#0A0A0C',

  // Shadow base
  '--shadow-color': 'rgba(0, 0, 0, 0.5)',
} as const;

export const lightTheme = {
  '--bg-app': '#F5F5F7',
  '--bg-panel': '#FFFFFF',
  '--bg-surface': '#EEEEF1',
  '--bg-surface-hover': '#E4E4E8',
  '--bg-surface-active': '#D8D8DD',

  '--border-subtle': '#E4E4E8',
  '--border-strong': '#C8C8CE',
  '--border-focus': 'var(--accent)',

  '--text-primary': '#1A1A1E',
  '--text-secondary': '#4A4A55',
  '--text-muted': '#8A8A95',
  '--text-disabled': '#B4B4BC',
  '--text-inverse': '#FFFFFF',

  '--shadow-color': 'rgba(0, 0, 0, 0.15)',
} as const;

export const highContrastTheme = {
  '--bg-app': '#000000',
  '--bg-panel': '#000000',
  '--bg-surface': '#1A1A1A',
  '--bg-surface-hover': '#262626',
  '--bg-surface-active': '#333333',

  '--border-subtle': '#666666',
  '--border-strong': '#FFFFFF',
  '--border-focus': 'var(--accent)',

  '--text-primary': '#FFFFFF',
  '--text-secondary': '#CCCCCC',
  '--text-muted': '#AAAAAA',
  '--text-disabled': '#666666',
  '--text-inverse': '#000000',

  '--shadow-color': 'rgba(0, 0, 0, 0.8)',
} as const;

export const themes = {
  dark: darkTheme,
  light: lightTheme,
  'high-contrast': highContrastTheme,
} as const;

export type ThemeName = keyof typeof themes;

// ----------------------------------------------------------------------------
// CSS variable name → value resolver
// ----------------------------------------------------------------------------

/**
 * Generates the CSS `:root[data-theme="..."][data-accent="..."]` blocks
 * for embedding in globals.css. This keeps the design-tokens package the
 * single source of truth for all color values.
 */
export function generateThemeCSS(): string {
  const accentBlocks = Object.entries(accents)
    .map(
      ([name, colors]) => `
[data-accent='${name}'] {
  --accent: ${colors.DEFAULT};
  --accent-hover: ${colors.hover};
  --accent-active: ${colors.active};
  --accent-tint: ${colors.tint};
}`
    )
    .join('\n');

  const themeBlocks = Object.entries(themes)
    .map(
      ([name, vars]) => {
        const declarations = Object.entries(vars)
          .map(([k, v]) => `  ${k}: ${v};`)
          .join('\n');
        return `[data-theme='${name}'] {\n${declarations}\n}`;
      }
    )
    .join('\n\n');

  const fixedDeclarations = `
:root {
  --action: ${fixed.action.DEFAULT};
  --action-hover: ${fixed.action.hover};
  --action-active: ${fixed.action.active};
  --action-tint: ${fixed.action.tint};
  --success: ${fixed.success};
  --warning: ${fixed.warning};
  --destructive: ${fixed.destructive.DEFAULT};
  --destructive-hover: ${fixed.destructive.hover};
  --destructive-active: ${fixed.destructive.active};
  --axis-x: ${fixed.axis.x};
  --axis-y: ${fixed.axis.y};
  --axis-z: ${fixed.axis.z};
}`;

  return `${fixedDeclarations}\n\n${themeBlocks}\n\n${accentBlocks}`;
}
