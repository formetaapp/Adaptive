/**
 * Shadow tokens — UI_SPECIFICATION.md §19.5
 */

export const shadows = {
  sm: '0 1px 2px var(--shadow-color)',
  md: '0 2px 8px var(--shadow-color)',
  lg: '0 8px 24px var(--shadow-color)',
  xl: '0 16px 48px var(--shadow-color)',
  /** Focus ring — uses accent tint for accessibility. */
  focus: '0 0 0 3px var(--accent-tint)',
} as const;

export type ShadowToken = keyof typeof shadows;
