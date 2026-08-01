/**
 * Responsive breakpoints — UI_SPECIFICATION.md §20.1
 *
 * Note: Editor is NOT supported below md (768px). Dashboard is.
 */

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1920px',
  '4xl': '2560px',
} as const;

export type BreakpointName = keyof typeof breakpoints;

/**
 * Editor behavior by breakpoint — UI_SPECIFICATION.md §20.2
 */
export const editorBreakpointBehavior = {
  '2xl+': {
    leftPanel: '280px',
    rightPanel: '320px',
    bottomPanel: '180px',
    showAllPanels: true,
  },
  xl: {
    leftPanel: '240px',
    rightPanel: '280px',
    bottomPanel: '160px',
    showAllPanels: true,
  },
  lg: {
    leftPanel: '220px',
    rightPanel: '260px',
    bottomPanel: null, // hidden by default, toggle to overlay
    showAllPanels: false,
  },
  md: {
    leftPanel: null, // drawer (slide-in)
    rightPanel: '240px',
    bottomPanel: null, // overlay
    showAllPanels: false,
    touchMode: true,
  },
  sm: {
    unsupported: true,
  },
} as const;
