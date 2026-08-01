/**
 * Z-index scale — UI_SPECIFICATION.md §19.12
 *
 * Strict layering system. Never use raw numbers — always these tokens.
 */

export const zIndex = {
  base: 0,
  sticky: 10,
  dropdown: 100,
  stickyNav: 200,
  popover: 300,
  modalBackdrop: 1000,
  modal: 1001,
  toast: 1100,
  /** Command palette is always the highest layer. */
  commandPalette: 1200,
} as const;

export type ZIndexToken = keyof typeof zIndex;
