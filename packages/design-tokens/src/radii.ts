/**
 * Corner radius tokens — UI_SPECIFICATION.md §19.4
 *
 * Design decision: Panels use 0 radius (sharp corners, like Concept 2).
 * Controls use 6px (like Concept 1 and Concept 3).
 * Hero CTAs use full radius (pill-shaped, like Concept 1).
 */

export const radii = {
  none: '0px',
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  full: '9999px',
} as const;

export type RadiusToken = keyof typeof radii;
