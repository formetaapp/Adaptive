/**
 * Motion tokens — UI_SPECIFICATION.md §19.11
 *
 * Animation principles:
 * 1. No bouncy easings — only ease, ease-in, ease-out, ease-in-out
 * 2. Motion is functional, not decorative
 * 3. Respect prefers-reduced-motion
 * 4. Animate transforms and opacity only — never layout properties
 */

export const motion = {
  instant: { duration: '0ms', easing: 'step-end' },
  fast: { duration: '100ms', easing: 'ease-out' },
  base: { duration: '160ms', easing: 'ease-out' },
  slow: { duration: '240ms', easing: 'ease-in-out' },
  slower: { duration: '320ms', easing: 'ease-in-out' },
} as const;

export type MotionToken = keyof typeof motion;

/**
 * Standard keyframe animations — UI_SPECIFICATION.md §19.11.3
 */
export const keyframes = {
  hoverLift: {
    transform: 'translateY(-1px)',
  },
  dialogIn: {
    from: { transform: 'scale(0.95)', opacity: '0' },
    to: { transform: 'scale(1)', opacity: '1' },
  },
  toastIn: {
    from: { transform: 'translateX(100%)', opacity: '0' },
    to: { transform: 'translateX(0)', opacity: '1' },
  },
  slideInLeft: {
    from: { transform: 'translateX(-100%)', opacity: '0' },
    to: { transform: 'translateX(0)', opacity: '1' },
  },
  pulseAccent: {
    '0%, 100%': { opacity: '1' },
    '50%': { opacity: '0.4' },
  },
  spin: {
    to: { transform: 'rotate(360deg)' },
  },
} as const;
