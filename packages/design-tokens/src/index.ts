/**
 * @aether/design-tokens
 *
 * Canonical design tokens for Aether Studio.
 * Derived from UI_SPECIFICATION.md §19 (Design System).
 *
 * This package is the single source of truth for all design values.
 * Tailwind config, CSS variables, and component styles all derive from here.
 * Components never reference raw hex values — always semantic tokens.
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './radii';
export * from './shadows';
export * from './motion';
export * from './breakpoints';
export * from './z-index';
