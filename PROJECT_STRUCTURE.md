# Aether Studio — Project Structure

> **Status**: Living document — updated as the codebase grows
> **Last updated**: 2026-07-28
> **Scope**: Reference for every folder, package, and module in the repository

This document explains the **complete folder structure** of Aether Studio: every directory, every package, every module, and the responsibility of each.

---

## Table of Contents

1. [Repository Layout (Overview)](#1-repository-layout-overview)
2. [Root Configuration](#2-root-configuration)
3. [`apps/web/` — Next.js Application](#3-appsweb--nextjs-application)
4. [`packages/design-tokens/` — Design Tokens Package](#4-packagesdesign-tokens--design-tokens-package)
5. [Future Directories](#5-future-directories)
6. [What Belongs Where — Decision Guide](#6-what-belongs-where--decision-guide)

---

## 1. Repository Layout (Overview)

```
aether-studio/
├── .editorconfig                       # Editor behavior consistency
├── .gitignore                          # Comprehensive ignore rules
├── .prettierignore                     # Prettier skip list
├── .prettierrc                         # Prettier formatting rules
├── ARCHITECTURE.md                     # Implementation-focused architecture
├── CHANGELOG.md                        # Release history (Keep a Changelog)
├── CODING_STANDARDS.md                 # Code rules
├── CONTRIBUTING.md                     # Contribution workflow
├── DECISIONS.md                        # Architecture Decision Log
├── PROJECT_STRUCTURE.md                # This document
├── README.md                           # Project overview + roadmap
├── UI_SPECIFICATION.md                 # Single source of truth for UI
├── package.json                        # pnpm workspace root
├── pnpm-lock.yaml                      # Lockfile
├── pnpm-workspace.yaml                 # Workspace members
├── tsconfig.base.json                  # Shared strict TS config
├── turbo.json                          # Turborepo build orchestration
│
├── apps/                               # Deployable applications
│   └── web/                            # Next.js 16 app
│
├── packages/                           # Shared libraries
│   └── design-tokens/                  # Canonical design tokens
│
├── docs/                               # (future) Internal docs: ADRs, RFCs
├── crates/                             # (future) Rust workspace — Tier 2 engine
├── plugins/                            # (future) First-party plugins
├── templates/                          # (future) Starter game templates
└── tests/                              # (future) Cross-language contract tests
```

**Principle**: Monorepo. Single repository, multiple workspaces, one CI pipeline (when CI is added post-MVP). Every package can depend on every other package via `workspace:*`.

---

## 2. Root Configuration

| File | Purpose |
|---|---|
| `package.json` | Workspace root. Defines `dev`, `build`, `typecheck`, `lint`, `test`, `clean`, `format` scripts that delegate to Turborepo. Holds shared dev dependencies (`prettier`, `turbo`, `typescript`). |
| `pnpm-workspace.yaml` | Tells pnpm which directories are workspace members: `apps/*` and `packages/*`. |
| `turbo.json` | Turborepo task definitions. Caches `build`, `typecheck`, `lint`. Runs `dev` persistently (no cache). Defines task dependencies (`build` depends on `^build` — upstream packages build first). |
| `tsconfig.base.json` | Shared TypeScript config. Strict mode enforced: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `verbatimModuleSyntax`. All workspace TS configs extend this. |
| `.gitignore` | Comprehensive rules for Node.js, Rust, Tauri, IDEs, OS files, secrets, and project-specific artifacts. |
| `.editorconfig` | Cross-editor consistency: 2-space indent, LF line endings, UTF-8, trim trailing whitespace. |
| `.prettierrc` / `.prettierignore` | Prettier formatting rules. 100 char width, single quotes, trailing commas, LF endings. |

---

## 3. `apps/web/` — Next.js Application

The Tier 1 editor UI. Next.js 16 + React 19 + Tailwind 4. This is the only deployable app today.

```
apps/web/
├── .env.example                        # Template for local env vars
├── eslint.config.mjs                   # ESLint flat config (ESLint 9)
├── next-env.d.ts                       # Next.js TypeScript ambient declarations (auto-gen)
├── next.config.ts                      # Next.js config (typedRoutes, transpilePackages)
├── package.json                        # App-specific dependencies
├── postcss.config.mjs                  # PostCSS config (autoprefixer)
├── tailwind.config.ts                  # Tailwind 4 config — semantic tokens
├── tsconfig.json                       # App TS config, extends base
│
└── src/
    ├── app/                            # Next.js App Router
    │   ├── layout.tsx                  # Root layout: fonts, ThemeProvider, Toaster
    │   ├── page.tsx                    # / — Dashboard route
    │   ├── globals.css                 # Global CSS + all theme variables
    │   ├── editor/
    │   │   └── [projectId]/
    │   │       └── page.tsx            # /editor/[projectId] — Editor route
    │   └── settings/
    │       └── page.tsx                # /settings — Settings route
    │
    ├── components/                     # React components
    │   ├── ui/                         # Primitive UI components (shadcn-style)
    │   ├── theme/                      # Theme system components
    │   ├── settings/                   # Settings UI components
    │   ├── dashboard/                  # (Step 3) Dashboard components
    │   ├── editor/                     # (Step 2) Editor shell components
    │   ├── command-palette/            # (Step 4) Command palette components
    │   ├── navigation/                 # (Step 2) Nav components
    │   └── common/                     # (future) Logo, ErrorBoundary, etc.
    │
    ├── stores/                         # Zustand stores
    │   ├── themeStore.ts               # ✅ Theme state (fully implemented)
    │   ├── projectStore.ts             # Project list + current project
    │   ├── workspaceStore.ts           # Active workspace + layouts
    │   ├── editorStore.ts              # Editor UI state (tool, play, fullscreen)
    │   ├── commandPaletteStore.ts      # Palette open state + query
    │   └── settingsStore.ts            # Non-theme user preferences
    │
    ├── lib/                            # Business logic (non-React)
    │   ├── theme/
    │   │   └── themeManager.ts         # DOM application, persistence, OS sync
    │   ├── utils/
    │   │   ├── cn.ts                   # Tailwind class merge
    │   │   └── index.ts                # Re-exports
    │   ├── project/                    # (Step 3) Project CRUD + file I/O
    │   ├── workspace/                  # (Step 2) Workspace manager
    │   ├── commands/                   # (Step 4) Command registry
    │   ├── keyboard/                   # (Step 4) Keyboard manager
    │   └── persistence/                # (Step 3) Storage adapter
    │
    ├── hooks/                          # React hooks
    │   ├── useTheme.ts                 # (future) Theme hook
    │   ├── useProject.ts               # (future) Current project hook
    │   └── ...
    │
    └── types/                          # TypeScript type definitions
        └── theme.ts                    # Theme system types
```

### 3.1 Directory Responsibilities

#### `src/app/` — Next.js App Router

**Responsibility**: Routing and page composition only. No business logic. Pages compose components from `src/components/` and pull state from `src/stores/`.

- `layout.tsx` is the **only** root layout. It loads fonts, mounts `ThemeProvider` and `Toaster`, sets default `data-theme`/`data-accent`/`data-density` attributes (to prevent FOUC).
- Each `page.tsx` is a route entry point. Server components by default; add `'use client'` only when needed (state, effects, browser APIs).
- `globals.css` is imported in `layout.tsx` and is the **only** global stylesheet.

#### `src/components/` — React Components

**Responsibility**: Pure presentation + local UI state. No business logic; pull from stores.

Subdirectories:

| Subdir | Purpose | Population |
|---|---|---|
| `ui/` | Primitive components (Button, Input, Dialog, etc.) — shadcn/ui pattern, built on Radix | Step 1: Button + Toaster. Grows in Steps 2–4. |
| `theme/` | ThemeProvider (applies theme to `<html>`) | Step 1 |
| `settings/` | Settings UI sections | Step 1: SettingsContent (appearance). Step 4: full tabbed settings. |
| `dashboard/` | Dashboard components (header, project grid, new project dialog, etc.) | Step 3 |
| `editor/` | Editor shell (TopBar, LeftRail, DockableLayout, panels, etc.) | Step 2 |
| `command-palette/` | Command palette UI | Step 4 |
| `navigation/` | Top nav, breadcrumbs, menus | Step 2 |
| `common/` | Shared utilities (Logo, ErrorBoundary, LoadingSpinner, ConfirmDialog) | Steps 2–4 |

**Rules**:
- One component per file. Filename = PascalCase component name (`Button.tsx` exports `Button`).
- Components are pure: same props → same output. No side effects outside effects.
- Local UI state (open/closed, hover) lives in `useState`. Cross-component state lives in Zustand stores.

#### `src/stores/` — Zustand Stores

**Responsibility**: Ephemeral UI state. Per architecture §4.1, six stores with distinct concerns:

| Store | Concern | Step |
|---|---|---|
| `themeStore.ts` | Theme mode, accent, density, reduced motion | ✅ Step 1 (complete) |
| `projectStore.ts` | Project list, current project ID | Step 3 |
| `workspaceStore.ts` | Active workspace, per-project layouts | Step 2 |
| `editorStore.ts` | Active tool, play state, fullscreen viewport | Step 2 |
| `commandPaletteStore.ts` | Palette open state, query, recent commands | Step 4 |
| `settingsStore.ts` | All non-theme user preferences | Step 4 |

**Rules**:
- All stores use `immer` middleware for immutable updates
- Stores never hold React-specific state (no `useState` patterns here)
- Stores persist to localStorage via explicit `persist` calls (not `zustand/middleware/persist` — we control serialization)
- Future: `zundo` temporal middleware added to `editorStore` for undo/redo

#### `src/lib/` — Business Logic

**Responsibility**: Non-React business logic. Pure functions, classes, and utilities. No JSX.

Subdirectories:

| Subdir | Purpose | Step |
|---|---|---|
| `theme/` | Theme manager (DOM application, persistence, OS preference sync) | ✅ Step 1 |
| `utils/` | Generic utilities (`cn` for Tailwind class merge) | ✅ Step 1 |
| `project/` | Project manager, file format, storage backends | Step 3 |
| `workspace/` | Workspace manager, layout serializer, default workspaces | Step 2 |
| `commands/` | Command registry, command types, built-in commands | Step 4 |
| `keyboard/` | Keyboard manager, default keybindings | Step 4 |
| `persistence/` | Storage adapter (localStorage, IndexedDB, File System Access API) | Step 3 |

**Rules**:
- All functions are pure where possible (no side effects, no globals)
- Side-effectful code (DOM, storage, network) is isolated in named modules
- Every module exports a clear public API via `index.ts`

#### `src/hooks/` — React Hooks

**Responsibility**: Reusable React hooks that wrap store subscriptions or browser APIs.

**Rules**:
- One hook per file. Filename = hook name (`useTheme.ts` exports `useTheme`).
- Hooks that wrap stores: select only the slice of state needed (avoid re-renders)
- Hooks that wrap browser APIs: clean up subscriptions in `useEffect` return

#### `src/types/` — Type Definitions

**Responsibility**: TypeScript types shared across the app.

**Rules**:
- One type domain per file (`theme.ts`, `project.ts`, `workspace.ts`, etc.)
- All types are `export`ed; consumers import what they need
- Use `type` imports: `import type { ThemeState } from '@/types/theme'`

#### `src/app/globals.css` — Global Stylesheet

**Responsibility**: Theme variable declarations + base styles. **No component styles** — those live in component files via Tailwind classes.

Contents:
- Tailwind import
- All CSS variables for 3 themes × 6 accents × 3 densities
- Base styles (body, html, box-sizing)
- Accessibility: focus rings, reduced-motion respect
- Scrollbar styling
- Helper classes (`.font-panel-header`, `.font-mono-value`, `.skip-link`)

#### `tailwind.config.ts` — Tailwind Configuration

**Responsibility**: Maps Tailwind utility classes to CSS variables. **No raw hex values** — every color references `var(--token-name)`.

The Tailwind config and `globals.css` together implement the design system from `UI_SPECIFICATION.md §19`.

### 3.2 Path Aliases

Defined in `tsconfig.json`:

| Alias | Points To |
|---|---|
| `@/*` | `./src/*` |
| `@aether/design-tokens` | `../../packages/design-tokens/src/index.ts` |

Usage:
```typescript
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { AccentName } from '@aether/design-tokens/colors';
```

---

## 4. `packages/design-tokens/` — Design Tokens Package

The **canonical source of truth** for every design value in Aether Studio. Every token in this package traces to a specific subsection of `UI_SPECIFICATION.md §19`.

```
packages/design-tokens/
├── eslint.config.mjs                   # ESLint flat config
├── package.json                        # Package manifest
├── tsconfig.json                       # Extends base TS config
│
└── src/
    ├── index.ts                        # Re-exports all tokens
    ├── colors.ts                       # §19.1 — themes, accents, fixed colors
    ├── typography.ts                   # §19.2 — fonts, type scale, weights
    ├── spacing.ts                      # §19.3 — spacing scale + density modes
    ├── radii.ts                        # §19.4 — corner radii
    ├── shadows.ts                      # §19.5 — elevation shadows
    ├── motion.ts                       # §19.11 — motion tokens + keyframes
    ├── breakpoints.ts                  # §20.1 — responsive breakpoints
    └── z-index.ts                      # §19.12 — z-index scale
```

### 4.1 Module Responsibilities

#### `colors.ts`
- Defines 6 accent color palettes (teal, blue, violet, magenta, emerald, amber)
- Defines 3 theme palettes (dark, light, high-contrast)
- Defines fixed semantic colors (action, success, warning, destructive, axis)
- Exports `generateThemeCSS()` that produces the CSS for `globals.css` (single source of truth)

#### `typography.ts`
- Font stack (Inter, JetBrains Mono, Sora)
- 12-step type scale (1.25 ratio — Major Third)
- 5 font weights
- Special treatments (panel header, mono value, axis label)

#### `spacing.ts`
- 14 spacing tokens on 8px grid
- 3 density variations (compact / comfortable / spacious) with 6 properties each

#### `radii.ts`
- 6 corner radius tokens (none, sm, md, lg, xl, full)

#### `shadows.ts`
- 5 shadow tokens including focus ring

#### `motion.ts`
- 5 motion tokens (instant, fast, base, slow, slower) with duration + easing
- 6 standard keyframe definitions

#### `breakpoints.ts`
- 7 responsive breakpoints
- Editor behavior specification per breakpoint (which panels show, sizes)

#### `z-index.ts`
- 9 z-index layers with strict ordering (command-palette is highest)

### 4.2 Why a Separate Package?

1. **Single source of truth** — both `apps/web` and future packages (Tauri shell, plugin SDK) consume the same tokens
2. **Type safety** — TypeScript types for every token (e.g., `AccentName`, `DensityName`)
3. **Future-proof** — when the engine migrates to Rust, this package can be auto-converted to Rust constants via a build script
4. **Testability** — token completeness can be unit-tested (e.g., "every theme has every semantic token")

### 4.3 Consumption Pattern

In `apps/web/src/app/globals.css`, the CSS variables are written by hand (mirroring `colors.ts`). In `apps/web/tailwind.config.ts`, the Tailwind color tokens reference these CSS variables. In components, Tailwind classes like `bg-panel`, `text-text-primary`, `border-border-subtle` resolve to the correct values based on `data-theme`/`data-accent` attributes on `<html>`.

Future: a build script will generate `globals.css` from `colors.ts` automatically, closing the loop.

---

## 5. Future Directories

These directories don't exist yet but are reserved per the architecture:

### 5.1 `crates/` — Rust Workspace (post-MVP)

```
crates/
├── aether-core/          # IDs, math, errors, versioning, hashing, Lamport timestamps
├── aether-scene/         # CRDT scene graph
├── aether-ecs/           # ECS world + systems (bevy_ecs as library)
├── aether-render/        # WebGPU renderer (wgpu crate)
├── aether-physics/       # Rapier 2D/3D wrapper
├── aether-anim/          # Animation + skeletal + timelines
├── aether-assets/        # Import / encode / cache
├── aether-script/        # Visual script VM
├── aether-ai/            # AI tool orchestrator bridge
├── aether-plugin-host/   # WASM plugin sandbox
├── aether-build/         # Export pipeline
├── aether-persistence/   # .aether file format, CRDT encoding
├── aether-multiplayer/   # Sync transport + netcode
└── aether-wasm/          # wasm-bindgen shim → npm package
```

Created during the Rust migration phase (post-MVP). See `ARCHITECTURE.md §10`.

### 5.2 `plugins/` — First-Party Plugins (post-MVP)

Showcase plugins that demonstrate the plugin SDK:

```
plugins/
├── aether-particle-system/
├── aether-tween-engine/
├── aether-dialogue-tree/
└── aether-tilemap-editor/
```

### 5.3 `templates/` — Starter Game Templates

```
templates/
├── 2d-platformer/
├── 3d-fps/
├── top-down-rpg/
├── visual-novel/
└── puzzle-match3/
```

Used by the New Project wizard (Step 3).

### 5.4 `docs/` — Internal Documentation

Reserved for Architecture Decision Records (ADRs) and Request for Comments (RFCs) once we move beyond the consolidated `DECISIONS.md`:

```
docs/
├── adr/
│   ├── README.md
│   ├── 0001-rust-core-compiled-to-wasm.md
│   ├── 0002-dual-renderer-webgl2-and-webgpu.md
│   └── ...
└── rfcs/
    └── ...
```

### 5.5 `tests/` — Cross-Language Contract Tests (post-MVP)

```
tests/
├── cross-lang/
│   ├── generate-ids.ts
│   ├── verify-ids.rs
│   └── run.sh
└── e2e/
    └── playwright specs
```

---

## 6. What Belongs Where — Decision Guide

When adding new code, use this guide to decide where it goes.

### 6.1 "Is this a new component?"

| If... | Put it in |
|---|---|
| It's a primitive (Button, Input, Dialog) | `src/components/ui/` |
| It's specific to the dashboard | `src/components/dashboard/` |
| It's specific to the editor shell | `src/components/editor/` |
| It's specific to settings | `src/components/settings/` |
| It's a navigation element | `src/components/navigation/` |
| It's shared across multiple surfaces | `src/components/common/` |

### 6.2 "Is this state?"

| If... | Put it in |
|---|---|
| It's ephemeral UI state (selection, panel layout) | The appropriate `src/stores/*.ts` |
| It's component-local UI state (open/closed, hover) | `useState` in the component |
| It's form state (input values, validation) | `useState` or `useReducer` in the form component |
| It's persistent user preference | `settingsStore` or `themeStore` |
| It's project data (scene graph, assets) | (future) engine state via command bus — for MVP, `projectStore` |

### 6.3 "Is this business logic?"

| If... | Put it in |
|---|---|
| It's a pure utility (class merge, ID generation) | `src/lib/utils/` |
| It's a domain manager (ProjectManager, WorkspaceManager) | `src/lib/<domain>/` |
| It's a singleton service (CommandRegistry, KeyboardManager) | `src/lib/<domain>/` |
| It's a type definition | `src/types/` |
| It's a React hook | `src/hooks/` |

### 6.4 "Is this a design token?"

| If... | Put it in |
|---|---|
| It's a color, font, spacing, radius, shadow, motion, breakpoint, or z-index value | `packages/design-tokens/src/<category>.ts` |
| The token is also needed in CSS | Mirror the value in `src/app/globals.css` (future: auto-generate) |
| The token is needed in Tailwind | Reference the CSS variable in `tailwind.config.ts` |

### 6.5 "Is this a new route?"

| If... | Put it in |
|---|---|
| It's a top-level page | `src/app/<route>/page.tsx` |
| It's a dynamic route | `src/app/<route>/[param]/page.tsx` |
| It's a layout | `src/app/<route>/layout.tsx` |
| It's a loading state | `src/app/<route>/loading.tsx` |
| It's an error boundary | `src/app/<route>/error.tsx` |

---

## Cross-References

- **`ARCHITECTURE.md`** — Why this structure exists (architectural reasoning)
- **`CODING_STANDARDS.md`** — How to write code that fits this structure
- **`CONTRIBUTING.md`** — How to contribute changes that respect this structure
- **`DECISIONS.md`** — Decision records that shaped this structure
- **`UI_SPECIFICATION.md`** — What UI must be built within this structure
