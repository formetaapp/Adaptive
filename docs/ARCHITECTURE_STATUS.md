# Aether Studio — Architecture Status

> **Status**: Current implementation state — NOT planned architecture
> **Version**: 1.0.0
> **Last updated**: 2026-07-31
> **Scope**: This document describes what is ACTUALLY IMPLEMENTED in the codebase today. Planned features are explicitly marked ❌ Not Started. Nothing on this page is aspirational.
> **Cross-references**: `ARCHITECTURE.md`, `FEATURE_MATRIX.md`, `UI_SPECIFICATION.md`, `DECISIONS.md`, `PROJECT_STRUCTURE.md`

---

## Table of Contents

1. [Overall Progress](#1-overall-progress)
2. [Architecture Layer Status](#2-architecture-layer-status)
3. [UI Specification Coverage](#3-ui-specification-coverage)
4. [ADR Coverage](#4-adr-coverage)
5. [Technical Debt](#5-technical-debt)
6. [Architectural Risks](#6-architectural-risks)
7. [Next Recommended Work](#7-next-recommended-work)

---

## 1. Overall Progress

| Metric | Value | Notes |
|---|---|---|
| **Current milestone** | M1 — Application Shell (complete) | First of 6 milestones |
| **Current step** | M1·S5 complete | All 5 M1 steps done |
| **Milestone 1 progress** | 100% (5 of 5 steps) | M1 is complete |
| **Overall project progress** | ~22% (~143 of ~660 features) | Relative to full approved architecture (all 6 milestones + post-MVP) |
| **Last updated** | 2026-07-31 | Updated after M1·S5 completion |

### What is implemented

- Monorepo foundation (pnpm + Turborepo + TypeScript strict)
- Design system (9 token modules, Tailwind 4, 13 UI primitives)
- Theme engine (3 themes × 6 accents × 3 densities, live switching, persistence)
- Application shell (TopBar, LeftRail, StatusBar, DockableLayout, 5 workspaces, 11 panels with empty states)
- Dashboard (project grid, templates, activity feed, new project wizard, quick switcher)
- Project management (CRUD, localStorage, context menus, ULID IDs)
- Command system (registry with fuzzy search, 30+ built-in commands, global event bus)
- Keyboard manager (global listener, conflict detection, import/export, 25+ keybindings)
- Settings (7-tab dialog, full keybindings editor, persistence)
- Accessibility (WCAG 2.2 AA, 53 aria-labels, skip link, focus management, reduced motion)
- Persistence (localStorage for 5 data types, File System Access API)
- Empty Editor (project loading, loading/error states, welcome overlay, quick-start cards, tips panel, recent activity)
- Documentation (7 docs: ARCHITECTURE, PROJECT_STRUCTURE, CODING_STANDARDS, CONTRIBUTING, CHANGELOG, DECISIONS, FEATURE_MATRIX, UI_SPECIFICATION)

### What is NOT implemented

- No renderer (no Canvas, no WebGL, no WebGPU)
- No scene graph or ECS
- No runtime (no game loop, no Play mode execution)
- No physics
- No animation system
- No visual scripting
- No AI integration
- No build pipeline or export
- No plugin system
- No networking or multiplayer
- No Rust/WASM core
- No automated tests
- No CI/CD

---

## 2. Architecture Layer Status

### Status Legend

| Icon | Meaning |
|---|---|
| ✅ | Complete — implemented, verified, production-ready |
| 🚧 | Partial — some functionality exists but incomplete |
| ❌ | Not Started — no implementation exists |

---

### Frontend

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% (of M1 scope) |
| **Implemented files** | `apps/web/src/app/layout.tsx`, `apps/web/src/app/page.tsx`, `apps/web/src/app/editor/[projectId]/page.tsx`, `apps/web/src/app/settings/page.tsx`, `apps/web/src/components/providers/ProductivityProviders.tsx` |
| **Missing work** | None for M1. M2+ will add editor functionality (scene graph, viewport, inspector) |

**Notes**: Next.js 16 App Router with 3 routes (`/`, `/editor/[projectId]`, `/settings`). React 19. Server components for layout, client components for interactive UI. `ProductivityProviders` mounts at root for global command palette + settings dialog wiring.

---

### Design Tokens

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% |
| **Implemented files** | `packages/design-tokens/src/colors.ts`, `typography.ts`, `spacing.ts`, `radii.ts`, `shadows.ts`, `motion.ts`, `breakpoints.ts`, `z-index.ts`, `index.ts` |
| **Missing work** | None |

**Notes**: 9 token modules covering all UI_SPECIFICATION.md §19 categories. Single source of truth — Tailwind config and CSS variables derive from these. ADR-023.

---

### Theme Engine

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% |
| **Implemented files** | `apps/web/src/lib/theme/themeManager.ts`, `apps/web/src/stores/themeStore.ts`, `apps/web/src/components/theme/ThemeProvider.tsx`, `apps/web/src/app/globals.css` |
| **Missing work** | None |

**Notes**: 3 themes (Dark, Light, High Contrast) × 6 accents (Teal, Blue, Violet, Magenta, Emerald, Amber) × 3 densities (Compact, Comfortable, Spacious). Live switching via CSS variables. OS preference sync. Persists to `localStorage` key `aether:theme`. 14 theme commands registered.

---

### Application Shell

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% (of M1 scope) |
| **Implemented files** | `apps/web/src/components/editor/shell/EditorShell.tsx`, `TopBar.tsx`, `LeftRail.tsx`, `StatusBar.tsx`, `PanelFrame.tsx`, `DockableLayout.tsx` |
| **Missing work** | None for M1. M2 will add functional panels (scene hierarchy, inspector, viewport) |

**Notes**: 48px TopBar (app menu, logo, breadcrumb, 5 workspace tabs, undo/redo, Play/Save/Publish, settings). 48px LeftRail (10 icon buttons, 3 groups, tooltips). 28px StatusBar (selection, transform, zoom, snap, grid, FPS, memory, draw calls). Custom DockableLayout with absolute positioning, drag-resize, double-click reset. 5 workspace layouts. Fullscreen viewport mode.

---

### Dashboard

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% |
| **Implemented files** | `apps/web/src/app/page.tsx`, `apps/web/src/components/dashboard/DashboardHeader.tsx`, `DashboardHero.tsx`, `ProjectGrid.tsx`, `ProjectCard.tsx`, `EmptyDashboardState.tsx`, `TemplateGallery.tsx`, `ActivityFeed.tsx`, `NewProjectDialog.tsx`, `DashboardWorkspaceSwitcher.tsx` |
| **Missing work** | None |

**Notes**: Full dashboard per UI_SPECIFICATION.md §14. Responsive 1→6 column grid. 6 templates. Activity feed with 6 entry types. New project wizard with 3 start modes (Blank/Template/AI Prompt). Quick switcher (Ctrl+K). User menu dropdown. Sample project seeding on first run.

---

### Project System

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% (of M1 scope) |
| **Implemented files** | `apps/web/src/lib/project/ProjectManager.ts`, `apps/web/src/lib/project/templates.ts`, `apps/web/src/lib/project/seed.ts`, `apps/web/src/stores/projectStore.ts`, `apps/web/src/stores/activityStore.ts`, `apps/web/src/types/project.ts` |
| **Missing work** | No `.aether` file format yet (projects are JSON in localStorage, not ZIP+CBOR per ADR-011). No cloud sync. No version history. |

**Notes**: CRUD operations (create, open, save, delete, duplicate, rename). localStorage persistence (one key per project: `aether:project:<id>`). Activity log (max 100 entries). ULID IDs (ADR-020). 6 built-in templates. 3 sample projects seeded on first run. The `.aether` ZIP+CBOR format (ADR-011) is planned for post-M1.

---

### Persistence

| Field | Value |
|---|---|
| **Status** | 🚧 Partial |
| **Completion** | ~60% |
| **Implemented files** | `apps/web/src/lib/persistence/storageAdapter.ts` |
| **Missing work** | No IndexedDB for blobs (thumbnails, asset cache). No `.aether` file format (ZIP+CBOR per ADR-011). No cloud sync. No project versioning. No incremental saves. |

**Notes**: localStorage for JSON (theme, settings, keybindings, command history, projects, activity). File System Access API for export/import (with download fallback). All `JSON.parse` in try/catch. IndexedDB interface is stubbed but returns null (reserved for Step 5+). The `.aether` file format is specified in ADR-011 but not implemented — projects currently serialize as plain JSON in localStorage, not as ZIP archives.

---

### State Management

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% (of M1 scope) |
| **Implemented files** | `apps/web/src/stores/themeStore.ts`, `projectStore.ts`, `workspaceStore.ts`, `editorStore.ts`, `commandPaletteStore.ts`, `settingsStore.ts`, `settingsDialogStore.ts`, `activityStore.ts` |
| **Missing work** | No engine state (CRDT scene graph) — that's M2+. No runtime state (ECS world) — that's M3. No undo/redo temporal middleware — that's M2. |

**Notes**: 8 Zustand + Immer stores for ephemeral UI state. No cross-store coupling (CODING_STANDARDS.md §6.4). Typed command bus (ADR-010). Selection-based re-renders via selectors. Per ADR-009, the architecture mandates 3 discrete state stores (UI, Engine, Runtime) — only UI state exists today; Engine and Runtime are M2+.

---

### Command System

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% |
| **Implemented files** | `apps/web/src/lib/commands/commandRegistry.ts`, `apps/web/src/lib/commands/builtinCommands.ts`, `apps/web/src/types/command.ts`, `apps/web/src/stores/commandPaletteStore.ts`, `apps/web/src/components/command-palette/CommandPalette.tsx` |
| **Missing work** | None for M1. Commands for scene operations (add node, delete, duplicate) will be added in M2. |

**Notes**: Extensible singleton registry with fuzzy search (title-exact > title-startswith > title-contains > keyword > fuzzy-subsequence). 30+ built-in commands across 8 categories. Global UI event bus (`emitGlobalUiEvent` / `subscribeGlobalUiEvents`). Context-aware enablement (`hasProject`, `isPlaying`, `pathname`). 12 unimplemented commands show `toast.info()` notifications. Command history persisted (max 8). Full ARIA support.

---

### Keyboard Manager

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% |
| **Implemented files** | `apps/web/src/lib/keyboard/keyboardManager.ts`, `apps/web/src/lib/keyboard/keybindings.ts` |
| **Missing work** | None for M1. |

**Notes**: Global keydown listener wired via `ProductivityProviders`. Per-command overrides persisted to `localStorage` (`aether:keybindings`). Conflict detection. Cross-platform (`mod` = Cmd on macOS, Ctrl elsewhere). Ignores form fields (except Escape). Import/Export JSON. Reset single/all. 25+ default keybindings. Keybinding capture mode in settings.

---

### Settings

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% |
| **Implemented files** | `apps/web/src/components/settings/SettingsDialog.tsx`, `SettingsPageContent.tsx`, `GeneralSettingsSection.tsx`, `AppearanceSettingsSection.tsx`, `KeybindingsSection.tsx`, `StorageSettingsSection.tsx`, `AiSettingsSection.tsx`, `AboutSettingsSection.tsx`, `SettingRow.tsx`, `apps/web/src/stores/settingsStore.ts`, `settingsDialogStore.ts` |
| **Missing work** | None for M1. |

**Notes**: 7-tab modal dialog (General, Appearance, Editor, Keyboard, Storage, AI, About) + standalone `/settings` route. Full keybindings editor with search, capture, conflict detection, reset, import/export. 10 general settings, 5 AI settings. Persists to `localStorage` (`aether:settings`).

---

### Docking System

| Field | Value |
|---|---|
| **Status** | 🚧 Partial |
| **Completion** | ~40% |
| **Implemented files** | `apps/web/src/components/editor/shell/DockableLayout.tsx`, `apps/web/src/types/workspace.ts`, `apps/web/src/lib/workspace/layouts.ts` |
| **Missing work** | No drag-to-redock (can't move panels between slots). No tab stacking (multiple panels in same slot). No floating panels (undock from editor). No drop zones. No layout serialization to `.aether` file. No layout reset per-workspace. |

**Notes**: Custom split-pane system with absolute positioning and percentage bounds. Supports horizontal + vertical splits, drag-resize (live), double-click reset to 50/50, min/max ratio (10%/90%). 5 predefined workspace layouts. The `LayoutNode` type mirrors the architecture's `MosaicNode` shape for future migration. However, the full docking system per UI_SPECIFICATION.md §6 (drop zones, tab stacking, floating panels, drag-to-redock) is NOT implemented — panels are locked to their predefined workspace layouts.

---

### Viewport

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | `apps/web/src/components/editor/panels/ViewportPanel.tsx` (empty state only — no renderer) |
| **Missing work** | No Canvas2D renderer. No WebGL2 renderer. No WebGPU renderer. No camera system. No gizmos. No grid rendering (CSS grid background only). No object picking. No transform tools (Move/Rotate/Scale are UI-only, no functionality). |

**Notes**: The `ViewportPanel` component exists with a toolbar (Scene/Game/Visual Script tabs, Move/Rotate/Scale buttons, Grid/Snap toggles) and a CSS grid background, but there is NO rendering code. No `<canvas>` element, no WebGL context, no WebGPU adapter. The toolbar buttons are non-functional. This is an empty-state placeholder per M1 scope — the renderer ships in M3.

---

### Scene Graph

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (the `SceneHierarchyPanel` shows an empty state, no actual tree) |
| **Missing work** | No Node type. No Component type. No Entity-Component-System. No parent-child relationships. No CRDT layer. No serialization. No prefab system. |

**Notes**: Per ADR-003, the architecture mandates a hybrid ECS + tree scene graph. Per ADR-004, it must be CRDT-based (Automerge) for real-time co-edit. None of this exists. The `SceneHierarchyPanel` displays "Your scene is empty" — there is no scene data structure behind it. This is the core of M2.

---

### Selection System

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | `apps/web/src/stores/editorStore.ts` has `selectedNodeIds: string[]` field (empty array, never populated) |
| **Missing work** | No click-to-select. No marquee select. No multi-select (Shift/Cmd modifiers). No selection-based inspector population. No selection-based gizmo display. |

**Notes**: The `editorStore` has a `selectedNodeIds` array but it is always empty — no code ever sets it. There are no nodes to select (no scene graph). Selection will be implemented in M2 when the scene graph exists.

---

### Inspector

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | `apps/web/src/components/editor/panels/InspectorPanel.tsx` (empty state only — "Nothing selected") |
| **Missing work** | No property editing. No component sections (accordion). No field types (Vector3, Color, Slider, AssetRef, etc.). No add/remove component. No multi-object editing. |

**Notes**: The `InspectorPanel` shows tabs (Inspector/Assets/Terrain) and an empty state. There is no property editing UI because there are no properties (no components, no nodes). The full inspector per UI_SPECIFICATION.md §10 ships in M2.

---

### Undo / Redo

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (commands `editor.undo` and `editor.redo` exist but show `toast.info("Undo ships with the scene graph in Milestone 2")`) |
| **Missing work** | No temporal middleware (`zundo` is listed in package.json but not used). No command history stack. No undo/redo for scene operations. |

**Notes**: The `zundo` package is installed but not wired to any store. The undo/redo commands are registered in the command registry but their `execute` functions show a toast notification. The TopBar has undo/redo buttons but they are disabled. Implementation requires the scene graph (M2) because undo/redo operates on scene mutations.

---

### Rendering

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No 2D renderer (WebGL2/Canvas2D). No 3D renderer (WebGPU/WebGL2). No render graph. No material system. No shader compilation. No lighting. No post-processing. No GPU-driven culling. No sprite batching. |

**Notes**: Per ADR-002, the architecture mandates a dual renderer (WebGL2 for 2D, WebGPU for 3D with WebGL2 fallback). Per ARCHITECTURE.md §2, this includes a data-driven render graph, node-graph materials compiling to WGSL, bind group layout caching, GPU-driven culling, and batched sprite rendering. None of this exists. The renderer is the core of M3.

---

### Asset Pipeline

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (`AssetBrowserPanel` shows empty state) |
| **Missing work** | No asset import. No format detection. No image/mesh/audio processing. No mipmap generation. No texture compression (Basis/ASTC/BC). No LOD generation. No asset manifest. No streaming. |

**Notes**: Per ARCHITECTURE.md §5, the asset pipeline has 4 stages (Ingest → Process → Store → Runtime Fetch) with source-of-truth + derived artifacts. None of this exists. The `AssetBrowserPanel` shows filter tabs and an empty state. The asset pipeline ships post-M3.

---

### Import / Export

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | `apps/web/src/lib/persistence/storageAdapter.ts` has `saveFile()` and `openFile()` methods (File System Access API + download fallback) but they are not wired to any project export/import flow |
| **Missing work** | No `.aether` file format (ZIP+CBOR per ADR-011). No project export to file. No project import from file. No asset export. |

**Notes**: The `storageAdapter` can save/open files via the File System Access API, but no code calls these methods for project import/export. The `.aether` file format (ZIP of CBOR scene + assets per ADR-011) is not implemented — projects are plain JSON in localStorage. Project export/import ships with the `.aether` format in a future step.

---

### Animation

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (`AnimationTimelinePanel` shows empty state) |
| **Missing work** | No skeletal animation. No sprite animation. No property animation. No timeline UI (tracks, clips, keyframes, playhead). No curve editor. No animation state machine. No blend trees. No IK. No retargeting. |

**Notes**: Per ARCHITECTURE.md §11, the animation system has 3 parts (skeletal, sprite, property) unified under a master timeline. None of this exists. The `AnimationTimelinePanel` shows "No animation clips". Animation ships in M4.

---

### Timeline

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (the `AnimationTimelinePanel` has a footer "Frame: 0 / 0" but no actual timeline UI) |
| **Missing work** | No track list. No time ruler. No keyframe editing. No transport controls. No curve editor. No clip placement. No markers/events. |

**Notes**: The `AnimationTimelinePanel` is an empty-state placeholder. The full timeline per UI_SPECIFICATION.md §12 ships in M4.

---

### Visual Scripting

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (`VisualScriptPanel` shows empty state) |
| **Missing work** | No node graph editor. No node types (Event, Branch, Print, Spawn, etc.). No variable system. No function system. No visual script VM. No compilation to runtime. |

**Notes**: Per ARCHITECTURE.md §11 and UI_SPECIFICATION.md §4.4, visual scripting uses a node graph canvas with typed nodes. None of this exists. The `VisualScriptPanel` shows "No visual scripts". Visual scripting ships in M4.

---

### Plugin System

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No WASM plugin host. No capability-based permissions. No plugin manifest format. No plugin SDK. No plugin marketplace. No resource quotas. No plugin UI sandbox. |

**Notes**: Per ADR-007, plugins are WASM modules with capability-based permissions. None of this exists. The plugin system is post-MVP.

---

### AI Runtime

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (`AIAssistantPanel` shows "AI ships in Milestone 5"; `AiSettingsSection` has settings but no AI logic) |
| **Missing work** | No LLM integration. No plan-execute loop. No prompt-to-game pipeline. No asset generation (text-to-texture/mesh/audio). No code generation. No local model support (ONNX). No AI tool-calling. |

**Notes**: Per ADR-006, AI uses a "plan, don't stream" architecture. Per ADR-012, there's a local/cloud split. None of this exists. The `AIAssistantPanel` has a mode selector and disabled prompt input but no AI logic. The `AiSettingsSection` stores preferences (model preference, auto-execute, context inclusion) that will be used when AI ships. AI ships in M5.

---

### Physics

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No Rapier integration. No RigidBody component. No Collider component. No Joint. No physics world. No deterministic mode. No 2D/3D toggle. |

**Notes**: Per ADR-005, physics uses Rapier (Rust, compiled to WASM). None of this exists. Physics ships in M4 (basic integration).

---

### Audio

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No audio playback. No AudioSource component. No AudioListener. No 3D audio. No audio mixer. No reverb zones. |

**Notes**: No audio system exists. Audio is not in any milestone scope — it will be added post-MVP or as part of M3/M4 if needed.

---

### Networking

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No WebSocket transport. No WebTransport. No netcode (prediction, reconciliation, interpolation). No rollback. No matchmaking. No room management. |

**Notes**: Per ARCHITECTURE.md §16, networking has two modes: project co-edit (CRDT) and in-game multiplayer. Neither exists. Networking is post-MVP.

---

### Cloud Services

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No Cloudflare Workers integration. No R2 storage. No Durable Objects. No D1. No auth. No user accounts. No cloud sync. No CDN. |

**Notes**: Per ADR-014, cloud uses Cloudflare edge stack. None of this exists. The app is local-only (localStorage). Cloud services are post-MVP.

---

### Rust Engine

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (no `crates/` directory exists) |
| **Missing work** | No Rust workspace. No `aether-core` crate. No `aether-scene` crate. No `aether-ecs` crate. No `aether-render` crate. No `aether-physics` crate. No WASM compilation. No `wasm-bindgen` shim. |

**Notes**: Per ADR-001 and ARCHITECTURE.md §10, the engine core migrates from TypeScript to Rust + WASM post-MVP. No Rust code exists. The `crates/` directory does not exist. The TypeScript implementations in M1–M6 are structured to mirror the future Rust API for mechanical migration.

---

### WASM Runtime

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None |
| **Missing work** | No WASM module compilation. No `wasm-bindgen` bindings. No WASM plugin sandbox (`wasmtime`). No WASM asset codecs. |

**Notes**: No WASM code exists. WASM is post-MVP (engine migration + plugin system).

---

### Build Pipeline

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (`BuildTargetsPanel` shows checkboxes but no build logic; `BuildOutputPanel` shows "Build pipeline ships in Milestone 6") |
| **Missing work** | No build orchestrator. No tree-shaking. No WASM bundling. No TypeScript bundling. No asset packaging. No compression. No code signing. No Tauri bundling. No cloud build. |

**Notes**: Per ARCHITECTURE.md §9, the build pipeline supports Web, Windows, macOS, Linux, Android, iOS. None of this exists. The `BuildTargetsPanel` has 6 checkboxes (Web/Win/macOS/Linux/Android/iOS) but no build logic behind them. Build pipeline ships in M6.

---

### Testing

| Field | Value |
|---|---|
| **Status** | ❌ Not Started |
| **Completion** | 0% |
| **Implemented files** | None (no test files exist) |
| **Missing work** | No unit tests. No component tests. No E2E tests. No visual regression tests. No CI test runner. No coverage reporting. |

**Notes**: No automated tests exist. Verification is via TypeScript strict mode, ESLint, and manual Playwright smoke tests (not committed to the repo). Per CONTRIBUTING.md §6, the test strategy is defined but not implemented. Testing infrastructure is post-MVP per the MVP-first strategy (ADR-016).

---

### Documentation

| Field | Value |
|---|---|
| **Status** | ✅ Complete |
| **Completion** | 100% (of M1 scope) |
| **Implemented files** | `ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`, `CODING_STANDARDS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `DECISIONS.md`, `FEATURE_MATRIX.md`, `UI_SPECIFICATION.md`, `README.md`, `docs/ARCHITECTURE_STATUS.md` |
| **Missing work** | No ADR directory (`docs/adr/`) — ADRs are consolidated in `DECISIONS.md`. No API reference (will be auto-generated from code). No user-facing documentation (docs site). |

**Notes**: 10 documentation files covering architecture, structure, standards, workflow, changelog, decisions (23 ADRs), feature matrix, UI specification, and this status document. All cross-referenced.

---

## 3. UI Specification Coverage

Audit of every major section in `UI_SPECIFICATION.md` against the actual implementation.

| UI Spec Section | Title | Status | Notes |
|---|---|---|---|
| §1 | Introduction & Design Philosophy | ✅ Implemented | 5 invariants (I1–I5) followed |
| §2 | Screen Inventory | 🚧 Partial | 27 screens specified; 15 implemented (dashboard variants, editor shell, 5 workspaces, settings dialog, command palette, new project dialog, confirm dialog, about). 12 not started (editor play mode, floating panel, multiplayer co-edit, asset import, AI plan review, keybinding editor as separate dialog, build & publish dialog, etc.) |
| §3 | Navigation Flow | ✅ Implemented | Top-level, in-editor, panel-level, breadcrumb — all implemented |
| §4 | Workspace Layouts | 🚧 Partial | 5 workspace layouts implemented (Editing, Animation, AI Composition, Visual Scripting, Build & Publish). Play Mode (§4.6) not functional — no runtime. Custom workspace (§4.7) not implemented — no layout persistence. |
| §5 | Panel System | 🚧 Partial | Panel anatomy (§5.1), states (§5.2), types (§5.3), tab stacking (§5.4 — not implemented), resize (§5.5) implemented. Tab stacking is NOT implemented — panels are locked to predefined layouts. |
| §6 | Docking Behavior | ❌ Not Started | Dock zones (§6.1), floating panels (§6.2), layout serialization (§6.3 — type exists but no persistence), layout reset (§6.4 — not wired), multi-monitor (§6.5) — none implemented. Panels are fixed to predefined workspace layouts. |
| §7 | Toolbar Design | ✅ Implemented | Top bar (§7.1), viewport toolbar (§7.2 — UI only, no functionality), sidebar rail (§7.3), status bar (§7.4) — all implemented |
| §8 | Sidebar Design | ✅ Implemented | Left rail (§8.1), left panel (§8.2), right panel (§8.3), bottom panel (§8.4) — all implemented |
| §9 | Hierarchy Panel | ❌ Not Started | Empty state only. No tree, no node icons, no selection, no drag-drop, no context menu, no search. |
| §10 | Inspector Panel | ❌ Not Started | Empty state only. No accordion sections, no field types, no component system, no multi-selection. |
| §11 | Asset Browser | ❌ Not Started | Empty state only. No grid/list modes, no folder navigation, no import, no asset picker. |
| §12 | Timeline | ❌ Not Started | Empty state only. No transport, no tracks, no time ruler, no keyframes, no curve editor. |
| §13 | AI Workspace | ❌ Not Started | Empty state only. No chat history, no input, no plan review, no quick prompt bar. Mode selector is a non-functional Radix Select. |
| §14 | Dashboard | ✅ Implemented | Header (§14.2), hero (§14.3), project grid (§14.4), empty state (§14.5), template gallery (§14.6), activity feed (§14.7) — all implemented |
| §15 | Project Manager | ✅ Implemented | New project dialog (§15.1), open project (§15.2 — via dashboard), context menu (§15.3), metadata (§15.4) — all implemented |
| §16 | Empty Editor | ✅ Implemented | Project loading via EditorLoader, loading skeleton, error state with retry, empty editor with project info + 6 quick-start cards + recent activity + tips panel, welcome overlay (first-open, persisted, reopenable via command), status bar with project context |
| §17 | Build & Publish | ❌ Not Started | Build targets panel exists (checkboxes only). No build dialog, no progress, no per-target settings, no publish. |
| §18 | Settings | ✅ Implemented | All 6 sections implemented (Appearance, Editor/General, Keybindings, Storage, AI, About). Modal dialog + standalone route. |
| §19 | Design System | ✅ Implemented | Colors (§19.1), typography (§19.2), spacing (§19.3), radii (§19.4), shadows (§19.5), icons (§19.6 — Lucide), buttons (§19.7), inputs (§19.8), menus (§19.9), dialogs (§19.10), animations (§19.11), z-index (§19.12) — all implemented |
| §20 | Responsive Behavior | ✅ Implemented | Breakpoints (§20.1), editor behavior (§20.2), dashboard behavior (§20.3), touch/pointer (§20.4), multi-monitor (§20.5 — not applicable yet) |
| §21 | Keyboard Shortcuts | ✅ Implemented | Global (§21.1), dashboard (§21.2), file (§21.3), edit (§21.4 — commands registered but non-functional), view (§21.5), tools (§21.6), playback (§21.7 — commands registered, no runtime), viewport (§21.8 — no viewport), hierarchy (§21.9 — no hierarchy), AI (§21.10), customization (§21.11), display format (§21.12) |
| §22 | Accessibility | ✅ Implemented | WCAG 2.1 AA (§22.1), color contrast (§22.2), keyboard navigation (§22.3), screen reader (§22.4), reduced motion (§22.5), color blindness (§22.6), cognitive (§22.7), motor (§22.8), seizure (§22.9), i18n (§22.10) |

### UI Spec Coverage Summary

| Status | Count | Sections |
|---|---|---|
| ✅ Implemented | 12 | §1, §3, §7, §8, §14, §15, §16, §18, §19, §20, §21, §22 |
| 🚧 Partial | 3 | §2, §4, §5 |
| ❌ Not Started | 6 | §6, §9, §10, §12, §13, §17 |

---

## 4. ADR Coverage

Audit of every Architecture Decision Record in `DECISIONS.md` against the actual implementation.

| ADR | Title | Status | Notes |
|---|---|---|---|
| ADR-001 | Rust Core Compiled to WASM | ❌ Pending | No Rust code exists. TS implementation is MVP. Migration is post-MVP per ADR-016. |
| ADR-002 | Dual Renderer — WebGL2 + WebGPU | ❌ Pending | No renderer exists. Ships in M3. |
| ADR-003 | Hybrid ECS + Tree Scene Graph | ❌ Pending | No scene graph or ECS exists. Ships in M2. |
| ADR-004 | CRDT for Scene Graph (Automerge) | ❌ Pending | No CRDT layer exists. Ships in M2 (or post-MVP for co-edit). |
| ADR-005 | Rapier Physics (2D + 3D) | ❌ Pending | No physics exists. Ships in M4. |
| ADR-006 | "Plan, Don't Stream" AI Architecture | ❌ Pending | No AI exists. Ships in M5. |
| ADR-007 | WASM Plugin Sandbox | ❌ Pending | No plugin system exists. Post-MVP. |
| ADR-008 | Tauri for Native Builds | ❌ Pending | No build pipeline exists. Ships in M6. |
| ADR-009 | Three Discrete State Stores | 🚧 Partial | UI state (Zustand) ✅ implemented. Engine state (CRDT) ❌ not started. Runtime state (ECS) ❌ not started. |
| ADR-010 | Typed Command Bus | ✅ Implemented | CommandRegistry + 30+ commands + global event bus. Commands are the unit of action. |
| ADR-011 | `.aether` File Format — ZIP + CBOR | ❌ Pending | Projects are plain JSON in localStorage. ZIP+CBOR format not implemented. |
| ADR-012 | Local + Cloud AI Split | ❌ Pending | No AI exists. Ships in M5. |
| ADR-013 | `bevy_ecs` as Library | ❌ Pending | No ECS exists. Post-MVP (Rust migration). |
| ADR-014 | Cloudflare Edge Stack | ❌ Pending | No cloud services exist. Post-MVP. |
| ADR-015 | Versioned Schema with Bidirectional Migrations | ❌ Pending | No schema versioning exists. Project types have no version field. Ships with `.aether` format. |
| ADR-016 | MVP-First Implementation Strategy | ✅ Implemented | Following the 6-milestone MVP roadmap. M1 complete (all 5 steps). |
| ADR-017 | Next.js 16 + React 19 for Editor UI | ✅ Implemented | Next.js 16.2.12, React 19.0.0, App Router. |
| ADR-018 | Tailwind 4 with Semantic CSS Variables | ✅ Implemented | Tailwind 4.0, @tailwindcss/postcss, semantic tokens via CSS variables, @config directive. |
| ADR-019 | Zustand + Immer for UI State | ✅ Implemented | 8 Zustand+Immer stores. Selectors for slice subscriptions. |
| ADR-020 | ULID for All IDs | ✅ Implemented | `ulid` package. `newProjectId()`, `newActivityId()`. |
| ADR-021 | Lucide Icons | ✅ Implemented | `lucide-react` 0.469. Consistent 1.5px stroke. |
| ADR-022 | Inter + JetBrains Mono + Sora Typography | ✅ Implemented | Loaded via `next/font/google` with CSS variables. |
| ADR-023 | Single-Source-of-Truth Design Tokens Package | ✅ Implemented | `@aether/design-tokens` workspace package. 9 token modules. |

### ADR Coverage Summary

| Status | Count | ADRs |
|---|---|---|
| ✅ Implemented | 10 | ADR-010, ADR-016, ADR-017, ADR-018, ADR-019, ADR-020, ADR-021, ADR-022, ADR-023 (and ADR-009 partially) |
| 🚧 Partial | 1 | ADR-009 (UI state only; Engine and Runtime state not started) |
| ❌ Pending | 12 | ADR-001 through ADR-008, ADR-011 through ADR-015 |

> Updated after M1·S5: ADR-016 note changed from "M1·S1–S4 complete" to "M1 complete (all 5 steps)". No new ADRs were implemented in S5 — the step added empty editor UX, not architectural systems.

---

## 5. Technical Debt

### Temporary Implementations

| Item | Location | Why It's Temporary | When to Fix |
|---|---|---|---|
| Projects stored as plain JSON in localStorage | `lib/project/ProjectManager.ts`, `lib/persistence/storageAdapter.ts` | ADR-011 specifies ZIP+CBOR `.aether` format. Current format can't hold assets, has size limits (~5MB), no versioning. | When `.aether` format ships (post-M1 or M6) |
| Command stubs show `toast.info()` for unimplemented features | `lib/commands/builtinCommands.ts` (12 commands) | Undo/Redo/Copy/Cut/Paste/Duplicate/Delete/Save/SaveAs/Export/Publish/AI are registered but non-functional | M2 (scene operations), M5 (AI), M6 (build/export) |
| `selectedNodeIds` in editorStore is always empty | `stores/editorStore.ts` | Field exists for future selection system but no code populates it | M2 (selection system) |
| `zundo` package installed but not used | `apps/web/package.json` | Listed as dependency for undo/redo temporal middleware but not wired to any store | M2 (when scene graph + undo/redo ships) |
| IndexedDB interface returns null | `lib/persistence/storageAdapter.ts` (lines 63–72) | `getBlob`, `setBlob`, `removeBlob` are stubbed — return null/no-op | When asset thumbnails/cache ship (M2 or M3) |
| `react-mosaic-component` installed but not used | `apps/web/package.json` | Original docking library; replaced by custom `DockableLayout` due to React 19 peer dep issues | Can be removed from dependencies |
| Workspace layouts are hardcoded | `lib/workspace/layouts.ts` | No layout serialization, no custom workspace creation, no per-project layout persistence | M2 or post-MVP (docking system) |

### MVP Shortcuts

| Item | What Was Shortcut | Why | Architecture-Compliant Alternative |
|---|---|---|---|
| No engine state (CRDT) | UI state and project data both in Zustand/localStorage | Engine state requires Rust+WASM (ADR-001) which is post-MVP | CRDT scene graph in Rust (ADR-004) |
| No command bus to engine | Commands mutate UI state directly via stores | Command bus to WASM engine requires the engine to exist | Typed command bus to WASM module (ADR-010) |
| No deterministic runtime | No Play mode execution | Runtime requires ECS + game loop (ADR-009) | Fork scene graph to ECS world on Play (M3) |
| No real renderer | CSS grid background in viewport | Renderer requires WebGL2/WebGPU (ADR-002) | Dual renderer in M3 |
| localStorage only | No IndexedDB, no cloud sync | MVP is local-only per ADR-016 | IndexedDB for blobs, Cloudflare R2 for cloud (ADR-014) |
| No automated tests | Verification via typecheck + lint + manual Playwright | MVP-first strategy defers testing infrastructure | Vitest + Playwright + coverage (post-MVP per ADR-016) |
| No CI/CD | No GitHub Actions | MVP-first strategy defers CI/CD | GitHub Actions with typecheck/lint/test/build gates (post-MVP) |

### Known Limitations

| Limitation | Impact | Workaround |
|---|---|---|
| localStorage 5–10MB limit | Can't store large projects or many assets | Export to `.aether` file (not yet implemented) |
| No offline support | App requires dev server running | Will be solved by PWA service worker (not yet implemented) |
| No multi-user | Single-user only | Cloud sync + CRDT co-edit is post-MVP |
| No plugin extensibility | Can't add custom components | Plugin system is post-MVP |
| No asset import | Can't bring external assets into projects | Asset pipeline ships post-M3 |
| Panels can't be rearranged | Locked to 5 predefined workspace layouts | Full docking system ships in M2 or post-MVP |
| No scene persistence to file | Projects in localStorage only | `.aether` file format not yet implemented |
| Sample projects are auto-seeded | First run creates 3 demo projects | Can be deleted via context menu |

### Future Refactors

| Item | Current State | Target State | When |
|---|---|---|---|
| Engine core TypeScript → Rust | TS modules in `lib/` | Rust crates in `crates/` compiled to WASM | Post-MVP (ADR-001, ADR-016) |
| Scene graph Zustand → CRDT | No scene graph | Automerge CRDT for co-edit | M2 (ADR-004) |
| Renderer none → WebGPU | CSS grid background | Dual renderer (WebGL2 + WebGPU) | M3 (ADR-002) |
| Physics none → Rapier | No physics | Rapier 2D/3D via WASM | M4 (ADR-005) |
| Docking fixed → full | Predefined layouts only | Drag-to-redock, tab stacking, floating panels | M2 or post-MVP |
| `react-mosaic-component` → remove | Installed but unused | Remove from dependencies | Immediate cleanup |
| `zundo` → wire or remove | Installed but unused | Wire to editorStore when scene graph ships | M2 |
| `@radix-ui/react-scroll-area` → remove | Installed but scroll-area.tsx was deleted | Remove from dependencies | Immediate cleanup |
| `@radix-ui/react-separator` → remove | Installed but separator.tsx was deleted | Remove from dependencies | Immediate cleanup |

---

## 6. Architectural Risks

### Performance Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| Zustand stores may cause re-render storms when scene graph has 10k+ nodes | High | High (when M2 ships) | Use selectors aggressively; consider React 19 `useSyncExternalStore` for fine-grained subscriptions. Post-MVP: migrate to Rust ECS (ADR-001) which has no React re-render concern. |
| localStorage synchronous I/O on main thread | Medium | Low (current data sizes are small) | Monitor with performance traces. If localStorage becomes a bottleneck, migrate to IndexedDB (async). Post-MVP: cloud sync via Cloudflare R2. |
| No virtualization in lists (hierarchy, asset grid) | Medium | High (when M2 ships with real nodes) | Use `@tanstack/react-virtual` for lists >100 items. Not needed for M1 (empty states only). |
| Command palette search is O(n) per keystroke | Low | Low (30 commands today) | Current fuzzy search is fast for <1000 commands. If plugin ecosystem adds thousands, build an inverted index. |

### Scalability Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| localStorage 5–10MB limit will block large projects | High | Certain (when real assets ship) | Implement `.aether` file format (ADR-011) with IndexedDB for blobs. Post-MVP: cloud storage. |
| No streaming for large assets | High | High (when M3 renderer ships) | Implement asset streaming from CDN/local cache per ARCHITECTURE.md §5.4. |
| Single-threaded JavaScript blocks UI during heavy computation | High | High (when physics/animation ship) | Move to Web Workers for M4 physics/animation. Post-MVP: Rust + WASM with SharedArrayBuffer. |
| No code splitting beyond Next.js defaults | Low | Low | Monitor bundle size. Lazy-load heavy dialogs (build, AI) when they ship. |

### Dependency Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| Radix UI API breaking changes | Medium | Low (Radix is stable) | Pin major versions. All Radix imports are isolated in `components/ui/` primitives. |
| Next.js 16 is new (released 2025) | Medium | Medium | Pin to 16.2.12. Monitor for patches. `typedRoutes` already caused one config migration. |
| Tailwind 4 is new (CSS-first config) | Medium | Medium | Pin to 4.x. The `@tailwindcss/postcss` plugin + `@config` directive pattern is required — if Tailwind 4 changes this, build breaks. |
| `react-mosaic-component` peer dependency conflict with React 19 | Low | Resolved | Library is installed but unused (replaced by custom `DockableLayout`). Should be removed. |
| `sonner` toast library | Low | Low | Well-maintained, MIT license. If it breaks, can be replaced with custom implementation. |

### Maintainability Risks

| Risk | Severity | Likelihood | Mitigation |
|---|---|---|---|
| No automated tests | High | Certain | Any refactor is risky without test coverage. Post-MVP: add Vitest unit tests + Playwright E2E. For now: strict TypeScript + ESLint + manual verification. |
| No CI/CD pipeline | Medium | Certain | No automated quality gates. PRs could introduce regressions. Post-MVP: GitHub Actions. |
| Single-developer knowledge silos | Medium | Medium | All code is documented (7 docs). CODING_STANDARDS.md and ARCHITECTURE.md reduce onboarding time. |
| Custom DockableLayout may be hard to extend | Medium | Medium | The `LayoutNode` type mirrors `MosaicNode` for future migration to a proper docking library. If the custom layout becomes a bottleneck, swap to `react-mosaic-component` (when it supports React 19) or `allotment`. |
| 14 command stubs show toasts instead of working | Low | Low | These are explicitly marked as "ships in Milestone X". No silent failures. Users see a clear message. (12 original stubs + 2 added in S5: `scene.addNode`, `asset.import`) |

---

## 7. Next Recommended Work

### Recommendation: Begin Milestone 2 — Core Editor

**Why**: Milestone 1 is 100% complete. All 5 steps (Foundation, Application Shell, Dashboard, Productivity Features, Empty Editor) are implemented and verified. The application shell, dashboard, command system, settings, and empty editor experience are production-ready. Milestone 2 is the next major milestone — it transitions Aether Studio from an "application shell" to a "game editor" by adding the first actual game development functionality.

### Recommended M2 Implementation Order

| Order | Feature | What It Does | Architecture Reference | UI Spec Reference |
|---|---|---|---|---|
| 1 | Scene data model | Define Node, Component, Entity types and serialization | ADR-003 (Hybrid ECS + Tree) | §9 |
| 2 | Scene graph | Implement the tree structure with parent-child relationships | ADR-003 | §9 |
| 3 | `scene.addNode` command | Wire the existing command stub to create real nodes | ADR-010 (Command Bus) | §9 |
| 4 | Hierarchy panel | Display the scene tree with expand/collapse, selection, drag-drop | ADR-003 | §9 |
| 5 | Selection system | Click-to-select, multi-select, selection-based inspector population | ADR-009 (State Stores) | §9.5 |
| 6 | Inspector | Property editing with component sections, field types (Vector3, Color, etc.) | ADR-003, ADR-010 | §10 |
| 7 | Undo / Redo | Wire `zundo` temporal middleware to editorStore for scene operations | — | §21.4 |
| 8 | Asset Browser | Import assets, organize in folders, drag to scene | ARCHITECTURE.md §5 | §11 |
| 9 | Viewport integration | Connect viewport to scene graph (render nodes, gizmos, camera) | ADR-002 (Dual Renderer) | §7.2 |

M2 is where Aether Studio transitions from an "application shell" to a "game editor" — the first milestone with actual game development functionality.

---

## Cross-References

| Document | How This Status Doc References It |
|---|---|
| `ARCHITECTURE.md` | Section references in "Architecture Section" column of each layer; §10 for Rust/WASM migration plan |
| `FEATURE_MATRIX.md` | Feature counts (134 implemented) and category breakdowns come from this document |
| `UI_SPECIFICATION.md` | §3 (UI Specification Coverage) audits every section against the implementation |
| `DECISIONS.md` | §4 (ADR Coverage) audits every ADR against the implementation |
| `PROJECT_STRUCTURE.md` | "Implemented files" in each layer reference the structure defined in this document |
