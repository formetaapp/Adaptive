# Release Notes

# Version

**v0.1.0-alpha.5**

Released: 2026-07-31

Tag: `v0.1.0-alpha.5`

Commit: `c53db6c9c0bd0b6a02f1929c7dd320091cb1ae4d`

---

## Summary

This release completes Milestone 1 — all 5 steps (Foundation, Application Shell, Dashboard, Productivity Features, Empty Editor) are implemented and verified. Aether Studio now has a fully functional application shell, dashboard, project management system, command palette, keyboard manager, settings dialog, theme system, and empty editor experience. When a user opens a project, the editor loads real project data, displays a welcome overlay on first open, shows quick-start cards, recent activity, rotating tips, and a status bar with project context. All verification gates pass cleanly. No game development functionality (renderer, scene graph, physics, animation, AI, build/export) is included — those ship in Milestones 2–6.

This is an alpha release. The architecture is approved and locked. The implementation follows the MVP-first strategy (ADR-016) — TypeScript now, Rust + WASM post-MVP. Milestone 1 is 100% complete (~22% overall project completion, 143 of ~660 features).

---

## Major Features

### Foundation (Step 1)
- pnpm monorepo with Turborepo build orchestration
- Next.js 16 + React 19 + TypeScript 5.7 (strict mode)
- Tailwind 4 with semantic CSS variables (no raw hex in components)
- `@aether/design-tokens` package — single source of truth for all design values (9 token modules)
- ESLint flat config with zero-tolerance rules (no `any`, no `console.log`, consistent type imports)
- Inter + JetBrains Mono + Sora fonts via `next/font/google`

### Design System (Step 1)
- 3 themes (Dark, Light, High Contrast) × 6 accent colors × 3 density modes
- 13 UI primitives built on Radix UI (Button, Input, Tabs, Tooltip, Dialog, DropdownMenu, ContextMenu, Select, Switch, Slider, Label, Kbd, Toaster)
- All colors resolve via `data-theme` / `data-accent` / `data-density` attributes on `<html>`
- Live theme switching with no page reload

### Application Shell (Step 2)
- 48px TopBar: app menu, logo, breadcrumb, 5 workspace tabs, undo/redo, Play/Save/Publish, settings
- 48px LeftRail: 10 icon buttons in 3 groups with tooltips and keyboard shortcuts
- 28px StatusBar: selection, transform (color-coded x/y/z), zoom, snap, grid, FPS, memory, draw calls
- Custom DockableLayout with absolute positioning, drag-resize, double-click reset
- 5 workspace layouts (Editing, Animation, AI Composition, Visual Scripting, Build & Publish)
- 11 panel components with proper empty states
- Fullscreen viewport mode

### Dashboard (Step 3)
- Dashboard header with search (⌘K), New Project button, user menu dropdown
- Hero section with time-of-day greeting and 4 quick-action cards
- Responsive project grid (1→6 columns)
- Project cards with thumbnails, hover actions, right-click context menu (8 items)
- 6 built-in templates (Platformer, FPS, RPG, Match-3, Visual Novel, Creative Sandbox)
- Activity feed with 6 entry types and clickable navigation
- New project wizard with 3 start modes (Blank, Template, AI Prompt)
- Dashboard quick switcher (⌘K) with keyboard navigation
- Empty dashboard state for first-run

### Project Management (Step 3)
- Full CRUD: create, open, save, delete, duplicate, rename
- localStorage persistence (one key per project)
- ULID IDs (time-sortable, lexicographically orderable)
- Activity log (max 100 entries, persisted)
- Sample project seeding on first run (3 demo projects)

### Command Palette (Step 4)
- Global palette opened with Ctrl/Cmd+K
- Fuzzy search across title, keywords, and ID
- Recent commands section (persisted, max 8)
- Grouped by 8 categories (Project, File, Edit, View, Tools, Theme, AI, Help)
- Full keyboard navigation (↑↓/Enter/Esc)
- 43 built-in commands with icons and keybindings
- 160ms open/close animation (scale + fade, ease-out)
- Command history persisted to localStorage
- Registry subscription ensures commands appear on empty search

### Keyboard Manager (Step 4)
- Global keydown listener with per-command overrides
- Conflict detection (returns conflicting command ID)
- Cross-platform (mod = Cmd on macOS, Ctrl elsewhere)
- Ignores form fields (won't trigger while typing)
- Import/Export JSON for backup and sharing
- Reset single / Reset all to defaults
- 25+ default keybindings
- Keybinding capture mode in settings
- Persists to localStorage

### Settings (Step 4)
- 7-tab modal dialog (General, Appearance, Editor, Keyboard, Storage, AI, About)
- Standalone `/settings` route using same section components
- General: auto-save, grid, snap, viewport, workspace, confirm-delete, tooltips, tab size
- Appearance: theme mode, accent colors, density, reduced motion
- Keyboard: full keybindings editor with search, capture, conflict detection, reset, import/export
- Storage: usage display, clear cache, clear activity log
- AI: model preference, auto-execute safe plans, context inclusion, voice input
- About: version, links, credits
- All settings persisted to localStorage

### Theme System (Step 1 + Step 4)
- 4 theme modes (Dark, Light, High Contrast, System)
- 6 accent colors (Teal, Blue, Violet, Magenta, Emerald, Amber)
- 3 density modes (Compact, Comfortable, Spacious)
- OS preference sync (`prefers-color-scheme`)
- Reduced motion (respects OS + user toggle)
- 14 theme commands registered in command palette
- All preferences persisted to localStorage

### Empty Editor (Step 5)
- Project loading via EditorLoader — loads real project metadata from localStorage on editor open
- Loading state with skeleton UI matching editor layout (no layout shift on transition)
- Error state with "Project Failed to Load" message, Retry button, and Back to Dashboard
- Empty Editor experience: project name, type, description, scene/asset counts
- 6 Quick Start cards dispatching commands via the command registry (Create Object, Import Assets, Open Templates, Open Documentation, AI Assistant, Keyboard Shortcuts)
- Recent Activity panel showing project-specific activity from the existing ProjectManager
- Tips panel with 10 rotating tips (10-second interval), dismissible, persisted to localStorage
- Welcome overlay shown on first project open only, persisted to localStorage, reopenable via `help.welcome` command, Escape to close, focus management (focus to close button on open, focus restore on close)
- Status bar updated with project context (name, type) and theme indicator (mode, accent, density)
- Deep linking: `/editor/[projectId]` refresh loads project correctly
- 3 new commands: `scene.addNode`, `asset.import`, `help.welcome`

### Accessibility
- WCAG 2.2 AA compliant
- Skip link, ARIA landmarks, 53 aria-labels
- Focus-visible rings (2px accent + 2px gap)
- Keyboard navigation for all features
- Focus trapping in Radix dialogs
- Focus management in WelcomeOverlay (focus to close button on open, restore on close)
- Escape key dismisses WelcomeOverlay
- Reduced motion respected
- Color contrast verified across all 3 themes

### Responsive Layout
- 7 breakpoints (640px → 2560px)
- Dashboard: 1→6 column responsive grid
- Editor: workspace tabs scrollable, Undo/Redo hidden <sm, Save/Publish hidden <md
- Empty Editor: responsive padding, overflow-x-hidden on small screens
- StatusBar: view state hidden <sm, theme indicator hidden <md
- Verified at 640, 768, 1024, 1280, 1440, 1920, 2560 — no overflow at any breakpoint

---

## Verification

All verification gates were run on the final codebase state before release.

| Gate | Status | Details |
|---|---|---|
| TypeScript | ✅ PASS | 2 packages, 0 errors |
| ESLint | ✅ PASS | 2 packages, 0 warnings |
| Build | ✅ PASS | 4 routes generated (/, /editor/[projectId], /settings, /_not-found) |
| Runtime | ✅ PASS | 0 console errors, 0 page errors across all routes |
| Hydration | ✅ PASS | 0 hydration warnings |
| Memory | ✅ PASS | 0 leaks after 20 palette cycles + 20 settings cycles + 5 route navigations |
| Responsive | ✅ PASS | No overflow at 640, 768, 1024, 1280, 1440, 1920, 2560 |
| Persistence | ✅ PASS | Theme, settings, keybindings, command-history, projects, welcome-seen, tips-dismissed all persist to localStorage |
| Duplicate listeners | ✅ PASS | Single Ctrl+K opens exactly 1 dialog |
| Command palette | ✅ PASS | 31 commands visible on empty search, 43 total registered |
| Dead code | ✅ PASS | 0 TODO, 0 FIXME, 0 HACK, 0 console.log, 0 dead files |

---

## Known Limitations

### Architecture Limitations (by design — MVP-first strategy)

| Limitation | Reason | When Resolved |
|---|---|---|
| No renderer (no Canvas/WebGL/WebGPU) | Renderer ships in M3 | Milestone 3 |
| No scene graph or ECS | Scene graph ships in M2 | Milestone 2 |
| No runtime (no Play mode execution) | Runtime ships in M3 | Milestone 3 |
| No physics | Physics ships in M4 | Milestone 4 |
| No animation system | Animation ships in M4 | Milestone 4 |
| No visual scripting | Visual scripting ships in M4 | Milestone 4 |
| No AI integration | AI ships in M5 | Milestone 5 |
| No build pipeline or export | Build ships in M6 | Milestone 6 |
| No plugin system | Post-MVP per ADR-016 | Post-MVP |
| No networking/multiplayer | Post-MVP per ADR-016 | Post-MVP |
| No Rust/WASM core | Post-MVP per ADR-001 | Post-MVP |
| No automated tests | MVP-first defers testing | Post-MVP |
| No CI/CD | MVP-first defers CI/CD | Post-MVP |

### Implementation Limitations (current state)

| Limitation | Impact | Workaround |
|---|---|---|
| Projects stored as JSON in localStorage (not .aether ZIP+CBOR) | 5–10MB size limit, no asset storage, no versioning | Export/import to file (not yet implemented) |
| Panels locked to predefined workspace layouts | Can't drag panels to redock, no tab stacking, no floating panels | Use the 5 built-in workspace presets |
| Undo/Redo commands show toast notifications | Can't undo scene operations | Ships with scene graph in M2 |
| 14 commands are stubs (show toast.info) | Save, Export, Publish, AI, Copy/Cut/Paste/Delete, Create Object, Import Assets non-functional | Each ships in its respective milestone |
| No IndexedDB for blobs | Thumbnails and asset cache not stored | IndexedDB interface stubbed, ships with asset pipeline |
| `zundo` installed but not wired | Undo/redo temporal middleware not connected | Wires when scene graph ships in M2 |
| `react-mosaic-component` installed but unused | Replaced by custom DockableLayout | Should be removed from dependencies |
| Single-user only | No cloud sync, no multi-user | Cloud services are post-MVP |

---

## Documentation

This release includes the following documentation:

| Document | Purpose | Lines |
|---|---|---|
| `ARCHITECTURE.md` | Implementation-focused architecture (10 sections, Rust/WASM migration plan) | 605 |
| `UI_SPECIFICATION.md` | Single source of truth for all UI (22 sections, 3,149 lines) | 3,149 |
| `FEATURE_MATRIX.md` | Feature roadmap tracker (143 features, 22 categories, progress metrics) | 668 |
| `docs/ARCHITECTURE_STATUS.md` | Current implementation state (34 layers audited, ADR coverage, technical debt) | 749 |
| `DECISIONS.md` | Architecture Decision Log (23 ADRs with context/decision/consequences) | 1,136 |
| `PROJECT_STRUCTURE.md` | Complete folder reference with "what belongs where" guide | 479 |
| `CHANGELOG.md` | Release history in Keep a Changelog format | 120 |
| `CODING_STANDARDS.md` | TypeScript, React, naming, accessibility rules | 881 |
| `CONTRIBUTING.md` | Workflow, branch strategy, commit format, PR rules | 475 |
| `README.md` | Project overview, roadmap, development instructions | 73 |
| `RELEASE_NOTES.md` | This document | — |

---

## Next Milestone

**Milestone 2 — Core Editor**

Milestone 1 is 100% complete. The next milestone adds actual game development functionality:

- Scene data model and scene graph (hybrid ECS + tree per ADR-003)
- Scene Hierarchy panel (functional tree with real nodes)
- Inspector (property editing with component sections)
- 2D/3D Viewport (renderer + gizmos + camera)
- Object Selection (click-to-select, multi-select)
- Transform Gizmos (Move, Rotate, Scale with snapping)
- Asset Browser (import, organize, drag to scene)
- Undo / Redo (zundo temporal middleware)

After M2, overall project completion will be ~27% (~173 of ~660 features).

---

## Git Information

| Field | Value |
|---|---|
| Tag | `v0.1.0-alpha.5` (not yet created) |
| Commit | `c53db6c9c0bd0b6a02f1929c7dd320091cb1ae4d` |
| Branch | `main` |
| Commits in release | 1 (Step 5 squashed from 4 auto-commits) |

### Commit History

```
c53db6c  (HEAD)  Milestone 1 · Step 5: Empty Editor Experience
2db0db5  docs(release): add RELEASE_NOTES for v0.1.0-alpha.4
db681a0  docs: add FEATURE_MATRIX.md and ARCHITECTURE_STATUS.md
01ba5a7  Milestone 1 · Step 4: Productivity Features
e4cbd38  Milestone 1 · Step 3: Dashboard & Project Management
a1291ba  Milestone 1 · Step 2: Application Shell
69f175f  Initial Architecture + UI Specification
```
