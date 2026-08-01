/**
 * Spacing tokens — UI_SPECIFICATION.md §19.3
 *
 * 8px base grid. All values are multiples of 4 or 8.
 */

export const spacing = {
  '0': '0px',
  px: '1px',
  '0.5': '2px',
  '1': '4px',
  '1.5': '6px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '8': '32px',
  '10': '40px',
  '12': '48px',
  '16': '64px',
} as const;

export type SpacingToken = keyof typeof spacing;

/**
 * Density variations — UI_SPECIFICATION.md §19.3.2
 *
 * Three modes:
 * - Compact (Blender-style)
 * - Comfortable (Unity-style, default)
 * - Spacious (Figma-style)
 */
export const densityVariations = {
  compact: {
    rowHeight: '24px',
    panelPadding: '8px',
    elementGap: '4px',
    iconSize: '16px',
    buttonHeight: '28px',
    fontBase: '12px',
  },
  comfortable: {
    rowHeight: '32px',
    panelPadding: '12px',
    elementGap: '8px',
    iconSize: '20px',
    buttonHeight: '32px',
    fontBase: '13px',
  },
  spacious: {
    rowHeight: '40px',
    panelPadding: '16px',
    elementGap: '12px',
    iconSize: '24px',
    buttonHeight: '40px',
    fontBase: '14px',
  },
} as const;

export type DensityName = keyof typeof densityVariations;
