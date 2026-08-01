# Changelog

All notable changes to Aether Studio are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Milestone 1 · Step 5: Empty Editor Experience** — Completed the Empty Editor per UI_SPECIFICATION.md §16:
  - Project loading via `EditorLoader` — loads real project metadata from localStorage on editor open
  - Loading state with skeleton UI matching editor layout (no layout shift on transition)
  - Error state with "Project Failed to Load" message, Retry button, and Back to Dashboard
  - Empty Editor experience: project name, type, description, scene/asset counts
  - 6 Quick Start cards dispatching commands via the command registry (Create Object, Import Assets, Open Templates, Open Documentation, AI Assistant, Keyboard Shortcuts)
  - Recent Activity panel showing project-specific activity from the existing ProjectManager
  - Tips panel with 10 rotating tips (10-second interval), dismissible, persisted to localStorage
  - Welcome overlay shown on first project open only, persisted to localStorage, reopenable via `help.welcome` command
  - Status bar updated with project context (name, type) and theme indicator (mode, accent, density)
  - Deep linking: `/editor/[projectId]` refresh loads project correctly
  - New commands: `scene.addNode`, `asset.import`, `help.welcome`

### Fixed

- Command palette showed 0 commands on empty search — `commandRegistry.search()` was called in a `useMemo` that didn't depend on registry changes. Fixed by subscribing to `commandRegistry.subscribe()` and including `registryVersion` in the `useMemo` dependency array
- Welcome overlay Escape key did nothing — added `keydown` event listener for Escape with `preventDefault` + `stopPropagation`
- Welcome overlay had no focus management — added focus to close button on open, focus restore on close
- Quick Start "Create Object" card dispatched wrong command (`editor.duplicate`) — replaced with new `scene.addNode` command
- Quick Start "Import Assets" card dispatched wrong command (`project.save`) — replaced with new `asset.import` command
- 640px horizontal overflow in empty editor — added `overflow-x-hidden`, reduced padding on small screens, hid StatusBar view state below `sm` and theme indicator below `md`
- EditorLoader had redundant `setHasScene` call — removed dead code

### Verified

- `pnpm typecheck`: PASS (2 packages, 0 errors)
- `pnpm lint`: PASS (2 packages, 0 warnings)
- `pnpm build`: PASS (4 routes generated)
- Runtime: 0 console errors, 0 page errors, 0 hydration warnings
- Memory: 0 leaks after 20 palette + 20 settings cycles + 5 route navigations
- Responsive: no overflow at 640, 768, 1024, 1280, 1440, 1920, 2560
- Milestone 1 is 100% complete (5 of 5 steps)

### Added — Previous Steps

- **Milestone 1 · Step 1: Project Foundation** — Established the monorepo foundation:
  - pnpm workspace + Turborepo build orchestration
  - Next.js 16.2.12 + React 19 + TypeScript 5.7 (strict mode)
  - Tailwind 4 with semantic CSS variables for all design tokens
  - `@aether/design-tokens` package — single source of truth for all design values, derived from `UI_SPECIFICATION.md §19`
  - Three themes (dark / light / high-contrast) × six accent colors × three density modes, all switchable live from `/settings`
  - Inter + JetBrains Mono + Sora fonts loaded via `next/font/google`
  - Six Zustand stores scaffolded per architecture §4.1 (themeStore fully implemented, five others stubbed for their respective steps)
  - Three routes: `/` (dashboard placeholder), `/editor/[projectId]` (editor placeholder), `/settings` (working theme controls)
  - ThemeProvider with localStorage persistence + OS preference sync
  - Button and Toaster UI primitives following UI spec §19.7 and §19.10.3
  - Strict ESLint flat config (no-`any`, no-unused-vars, no-`console`, consistent-type-imports, react-hooks rules)
  - Comprehensive `.gitignore` covering Node, Rust, Tauri, IDEs, OS, secrets
  - Prettier + EditorConfig for cross-editor consistency

### Verified

- `pnpm typecheck`: PASS (2 packages, 0 errors)
- `pnpm lint`: PASS (2 packages, 0 warnings)
- `pnpm build`: PASS (4 routes generated)
- Dev server smoke test: `/`, `/settings`, `/editor/demo` all return HTTP 200

## [0.1.0] — 2026-07-28

### Added

- **Initial Architecture + UI Specification baseline** (Git commit `69f175f`):
  - Approved long-term technical architecture for Aether Studio — "the Canva of game development"
  - Architecture mandates: Rust core compiled to WASM (post-MVP), TypeScript editor layer, hybrid ECS + tree scene graph, CRDT for real-time co-editing, Rapier physics, dual renderer (WebGL2 + WebGPU), WASM plugin sandbox, Tauri for native builds
  - `UI_SPECIFICATION.md` — single source of truth for all UI surfaces, synthesized from three approved design concepts (Whimsy Forge, Next Wave, Deep Void). Covers 27 screens, 6 workspaces, full design system (colors, typography, spacing, motion), responsive behavior, keyboard shortcuts, and WCAG 2.1 AA accessibility guidelines
  - Six-milestone MVP-first roadmap:
    - M1: Application Shell (in progress)
    - M2: Core Editor (pending)
    - M3: Runtime & Rendering (pending)
    - M4: Animation & Logic (pending)
    - M5: AI (pending)
    - M6: Build & Export (pending)
  - Post-MVP: progressive migration of performance-critical systems to Rust + WASM, with CI/CD, ADRs, cross-language contracts, and enterprise infrastructure

---

## Versioning Policy

Aether Studio follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html):

- **MAJOR** (e.g., 1.0.0 → 2.0.0): Breaking changes to public APIs (project file format, plugin SDK, exported game runtime)
- **MINOR** (e.g., 1.0.0 → 1.1.0): New features, backwards-compatible
- **PATCH** (e.g., 1.0.0 → 1.0.1): Bug fixes, backwards-compatible

During MVP development (versions 0.x.x), MINOR version bumps may include breaking changes.

---

## Categories

This changelog uses the following categories per [Keep a Changelog](https://keepachangelog.com/en/1.1.0/):

- **Added** — New features
- **Changed** — Changes in existing functionality
- **Deprecated** — Soon-to-be removed features
- **Removed** — Removed features
- **Fixed** — Bug fixes
- **Security** — Vulnerability fixes

---

## Cross-References

- **`UI_SPECIFICATION.md`** — Source of truth for all UI changes
- **`ARCHITECTURE.md`** — Source of truth for architectural changes
- **`DECISIONS.md`** — Decision log for major architectural choices
- **`CONTRIBUTING.md`** — How changes get into this changelog
