/**
 * Typography tokens — UI_SPECIFICATION.md §19.2
 */

export const fonts = {
  /** All UI body text, labels, buttons, inputs. */
  ui: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  /** Page titles, dashboard hero, dialog titles. */
  display: "'Sora', 'Inter', sans-serif",
  /** Code, numeric values, axis labels, console output. */
  mono: "'JetBrains Mono', 'Fira Code', 'Menlo', monospace",
} as const;

/**
 * 12-step type scale based on 1.25 ratio (Major Third).
 * UI_SPECIFICATION.md §19.2.2
 */
export const fontSizes = {
  '2xs': { size: '10px', lineHeight: '14px', weight: 500 },
  xs: { size: '11px', lineHeight: '16px', weight: 500 },
  sm: { size: '12px', lineHeight: '18px', weight: 400 },
  base: { size: '13px', lineHeight: '20px', weight: 400 },
  md: { size: '14px', lineHeight: '22px', weight: 400 },
  lg: { size: '16px', lineHeight: '24px', weight: 500 },
  xl: { size: '18px', lineHeight: '26px', weight: 600 },
  '2xl': { size: '20px', lineHeight: '28px', weight: 600 },
  '3xl': { size: '24px', lineHeight: '32px', weight: 700 },
  '4xl': { size: '32px', lineHeight: '40px', weight: 700 },
  '5xl': { size: '48px', lineHeight: '56px', weight: 700 },
  '6xl': { size: '64px', lineHeight: '72px', weight: 800 },
} as const;

export type FontSizeToken = keyof typeof fontSizes;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

/**
 * Special typographic treatments — UI_SPECIFICATION.md §19.2.4
 */
export const typographyTreatments = {
  /** Uppercase panel headers (synthesized from all three concepts). */
  panelHeader: {
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
    color: 'var(--text-muted)',
  },
  /** Monospace numeric values for inputs. */
  valueMono: {
    fontFamily: fonts.mono,
    fontVariantNumeric: 'tabular-nums',
  },
  /** Axis labels (X/Y/Z). */
  axisLabel: {
    fontFamily: fonts.mono,
    fontWeight: 600,
  },
} as const;
