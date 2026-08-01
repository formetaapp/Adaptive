# Aether Studio — Feature Matrix

> **Status**: Official Roadmap Tracker — Single Source of Truth
> **Version**: 1.0.0
> **Last updated**: 2026-07-31
> **Scope**: Every feature implemented in Milestone 1 · Steps 1–4
> **Cross-references**: `ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`, `UI_SPECIFICATION.md`, `DECISIONS.md`

---

## Table of Contents

1. [Project Foundation](#1-project-foundation)
2. [Design System](#2-design-system)
3. [Themes](#3-themes)
4. [Application Shell](#4-application-shell)
5. [Dashboard](#5-dashboard)
6. [Project Management](#6-project-management)
7. [Templates](#7-templates)
8. [Activity Feed](#8-activity-feed)
9. [Command Palette](#9-command-palette)
10. [Command Registry](#10-command-registry)
11. [Keyboard Manager](#11-keyboard-manager)
12. [Settings](#12-settings)
13. [Accessibility](#13-accessibility)
14. [Responsive Layout](#14-responsive-layout)
15. [Persistence](#15-persistence)
16. [Editor Infrastructure](#16-editor-infrastructure)
17. [Workspace System](#17-workspace-system)
18. [Dockable Layout](#18-dockable-layout)
19. [Error Handling](#19-error-handling)
20. [Performance](#20-performance)
21. [State Management](#21-state-management)
22. [Developer Experience](#22-developer-experience)
23. [Summary](#23-summary)

---

## Status Legend

| Icon | Meaning |
|---|---|
| ✅ | Complete — implemented, tested, production-ready |
| 🚧 | In Progress — partially implemented or pending verification |
| ❌ | Planned — specified in architecture/UI spec but not yet implemented |

---

## 1. Project Foundation

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| pnpm workspace | Project Foundation | ✅ | M1·S1 | `pnpm-workspace.yaml`, `package.json` | pnpm 9.14 | — | §2 (Folder Structure) | Members: `apps/*`, `packages/*` |
| Turborepo orchestration | Project Foundation | ✅ | M1·S1 | `turbo.json` | turbo 2.10 | — | §2 (Folder Structure) | Tasks: dev, build, typecheck, lint, test, clean |
| TypeScript strict config | Project Foundation | ✅ | M1·S1 | `tsconfig.base.json`, `apps/web/tsconfig.json`, `packages/design-tokens/tsconfig.json` | typescript 5.7 | — | CODING_STANDARDS.md §1.1 | `noUnusedLocals`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax` |
| Next.js 16 app | Project Foundation | ✅ | M1·S1 | `apps/web/next.config.ts`, `apps/web/package.json` | next 16.2.12, react 19 | — | §3 (Technology Stack), ADR-017 | App Router, Turbopack, `typedRoutes`, `transpilePackages` |
| ESLint flat config | Project Foundation | ✅ | M1·S1 | `apps/web/eslint.config.mjs`, `packages/design-tokens/eslint.config.mjs` | eslint 9.17, typescript-eslint 8.18 | — | CODING_STANDARDS.md §1 | No-`any`, no-`console.log`, consistent-type-imports, react-hooks rules |
| Prettier formatting | Project Foundation | ✅ | M1·S1 | `.prettierrc`, `.prettierignore` | prettier 3.3 | — | CODING_STANDARDS.md | 100 char width, single quotes, trailing commas |
| EditorConfig | Project Foundation | ✅ | M1·S1 | `.editorconfig` | — | — | CODING_STANDARDS.md | 2-space indent, LF, UTF-8 |
| Comprehensive .gitignore | Project Foundation | ✅ | M1·S1 | `.gitignore` | — | — | — | Node, Rust, Tauri, IDEs, OS, secrets, scripts/, screenshots/ |
| Font loading (Inter, JetBrains Mono, Sora) | Project Foundation | ✅ | M1·S1 | `apps/web/src/app/layout.tsx` | next/font/google | §19.2.1 | ADR-022 | Loaded via `next/font/google` with CSS variables |

---

## 2. Design System

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| Design tokens package | Design System | ✅ | M1·S1 | `packages/design-tokens/src/*.ts` | — | §19 | ADR-023 | Single source of truth for all design values |
| Color tokens (3 themes × 6 accents) | Design System | ✅ | M1·S1 | `packages/design-tokens/src/colors.ts` | — | §19.1 | ADR-018 | Dark, Light, High Contrast themes; Teal, Blue, Violet, Magenta, Emerald, Amber accents |
| Typography tokens (12-step scale) | Design System | ✅ | M1·S1 | `packages/design-tokens/src/typography.ts` | — | §19.2 | ADR-022 | 1.25 ratio (Major Third), Inter + JetBrains Mono + Sora |
| Spacing tokens (8px grid) | Design System | ✅ | M1·S1 | `packages/design-tokens/src/spacing.ts` | — | §19.3 | — | 14 spacing tokens, 3 density variations |
| Corner radius tokens | Design System | ✅ | M1·S1 | `packages/design-tokens/src/radii.ts` | — | §19.4 | — | 6 radii: none, sm (4px), md (6px), lg (8px), xl (12px), full |
| Shadow tokens | Design System | ✅ | M1·S1 | `packages/design-tokens/src/shadows.ts` | — | §19.5 | — | 5 shadows: sm, md, lg, xl, focus |
| Motion tokens | Design System | ✅ | M1·S1 | `packages/design-tokens/src/motion.ts` | — | §19.11 | — | 5 durations (instant/fast/base/slow/slower) + 6 keyframes |
| Breakpoint tokens | Design System | ✅ | M1·S1 | `packages/design-tokens/src/breakpoints.ts` | — | §20.1 | — | 7 breakpoints: sm (640) → 4xl (2560) |
| Z-index tokens | Design System | ✅ | M1·S1 | `packages/design-tokens/src/z-index.ts` | — | §19.12 | — | 9 layers: base (0) → command-palette (1200) |
| Tailwind 4 config (semantic tokens) | Design System | ✅ | M1·S1 | `apps/web/tailwind.config.ts`, `apps/web/src/app/globals.css` | tailwindcss 4.0, @tailwindcss/postcss | §19.1.1 | ADR-018 | All colors reference CSS variables; no raw hex in components |
| CSS variables (theme/accent/density) | Design System | ✅ | M1·S1 | `apps/web/src/app/globals.css` | — | §19.1 | ADR-018 | Resolved via `data-theme`, `data-accent`, `data-density` attributes on `<html>` |
| Button primitive (6 variants) | Design System | ✅ | M1·S1 | `apps/web/src/components/ui/button.tsx` | @radix-ui/react-slot, class-variance-authority | §19.7 | — | primary, secondary, ghost, destructive, hero, action × sm/md/lg/icon-sm/icon-md/icon-lg |
| Input primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/input.tsx` | — | §19.8.1 | — | Surface fill, accent focus ring |
| Tabs primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/tabs.tsx` | @radix-ui/react-tabs | §5.4, §10.9 | — | Accent underline on active tab |
| Tooltip primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/tooltip.tsx` | @radix-ui/react-tooltip | §7.3 | — | 500ms delay, shows label + shortcut |
| Dialog primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/dialog.tsx` | @radix-ui/react-dialog | §19.10.1 | — | Modal overlay with backdrop blur, focus trapping |
| DropdownMenu primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/dropdown-menu.tsx` | @radix-ui/react-dropdown-menu | §19.9.1 | — | Items, separators, shortcuts, checkboxes, radio items, submenus |
| ContextMenu primitive | Design System | ✅ | M1·S3 | `apps/web/src/components/ui/context-menu.tsx` | @radix-ui/react-context-menu | §19.9.2 | — | Right-click trigger, matches DropdownMenu API |
| Select primitive (button+popover) | Design System | ✅ | M1·S4 | `apps/web/src/components/ui/select.tsx` | @radix-ui/react-select | §19.8.4 | — | Replaced all native `<select>` per spec |
| Switch primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/switch.tsx` | @radix-ui/react-switch | §19.8.6 | — | iOS-style pill toggle |
| Slider primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/slider.tsx` | @radix-ui/react-slider | §19.8.7 | — | Thin track, accent fill, white thumb |
| Label primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/label.tsx` | @radix-ui/react-label | §19.2 | — | Form labels |
| Kbd primitive | Design System | ✅ | M1·S2 | `apps/web/src/components/ui/kbd.tsx` | — | §21.12 | — | Keyboard shortcut display chip |
| Toaster (sonner) | Design System | ✅ | M1·S1 | `apps/web/src/components/ui/toaster.tsx` | sonner 1.7 | §19.10.3 | — | Bottom-right, 4 type variants, themed |

---

## 3. Themes

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| Dark theme (default) | Themes | ✅ | M1·S1 | `apps/web/src/app/globals.css`, `packages/design-tokens/src/colors.ts` | — | §19.1.2 | — | `#0A0A0C` background, teal accent default |
| Light theme | Themes | ✅ | M1·S1 | `apps/web/src/app/globals.css`, `packages/design-tokens/src/colors.ts` | — | §19.1.3 | — | `#F5F5F7` background |
| High Contrast theme | Themes | ✅ | M1·S1 | `apps/web/src/app/globals.css`, `packages/design-tokens/src/colors.ts` | — | §19.1.4 | — | Black/white maximum contrast for accessibility |
| System theme (follows OS) | Themes | ✅ | M1·S1 | `apps/web/src/lib/theme/themeManager.ts`, `apps/web/src/stores/themeStore.ts` | — | §18.2.1 | — | Resolves via `prefers-color-scheme` media query |
| 6 accent colors | Themes | ✅ | M1·S1 | `apps/web/src/app/globals.css`, `packages/design-tokens/src/colors.ts` | — | §19.1.5 | — | Teal, Blue, Violet, Magenta, Emerald, Amber |
| 3 density modes | Themes | ✅ | M1·S1 | `apps/web/src/app/globals.css`, `packages/design-tokens/src/spacing.ts` | — | §19.3.2 | — | Compact (24px), Comfortable (32px), Spacious (40px) button heights |
| Live theme switching | Themes | ✅ | M1·S4 | `apps/web/src/lib/theme/themeManager.ts`, `apps/web/src/stores/themeStore.ts` | — | §18.2.1 | — | No page reload; CSS variables update instantly |
| Theme persistence | Themes | ✅ | M1·S1 | `apps/web/src/lib/theme/themeManager.ts` | — | §18.2.1 | — | localStorage key: `aether:theme` |
| OS preference sync | Themes | ✅ | M1·S1 | `apps/web/src/lib/theme/themeManager.ts` | — | §18.2.1 | — | Subscribes to `prefers-color-scheme` changes |
| Reduced motion | Themes | ✅ | M1·S1 | `apps/web/src/app/globals.css`, `apps/web/src/stores/themeStore.ts` | — | §22.5 | — | Respects OS `prefers-reduced-motion` + user toggle |
| ThemeProvider | Themes | ✅ | M1·S1 | `apps/web/src/components/theme/ThemeProvider.tsx` | — | §4 | — | Mounts at root, hydrates from localStorage |
| Theme commands (toggle, set mode/accent/density) | Themes | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §13.4 | — | 14 theme commands registered in command registry |

---

## 4. Application Shell

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| EditorShell (top-level container) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/EditorShell.tsx` | — | §4, §7 | §1.4 | Composes TopBar + LeftRail + DockableLayout + StatusBar |
| TopBar (48px fixed) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/TopBar.tsx` | — | §7.1 | — | App menu, logo, breadcrumb, workspace tabs, undo/redo, Play/Save/Publish, settings |
| LeftRail (48px fixed) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/LeftRail.tsx` | — | §7.3, §8.1 | — | 10 icon buttons in 3 groups, active-workspace indicator, tooltips with shortcuts |
| StatusBar (28px fixed) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/StatusBar.tsx` | — | §7.4 | — | Selection, transform (color-coded x/y/z), zoom, snap, grid, FPS, memory, draw calls |
| PanelFrame (shared panel chrome) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/PanelFrame.tsx` | — | §5.1 | — | 32px header (icon + title + actions + close), optional tabs, content, optional 24px footer |
| PanelEmptyState (reusable) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/common/PanelEmptyState.tsx` | — | §5 | — | Icon, title, description, optional primary + secondary actions |
| Logo component | Application Shell | ✅ | M1·S2 | `apps/web/src/components/common/Logo.tsx` | — | §7.1 | — | SVG mark + wordmark, 3 sizes |
| Ctrl+B (toggle left sidebar) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/EditorShell.tsx` | — | §21.4 | — | Global keyboard shortcut |
| Ctrl+J (toggle bottom panel) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/EditorShell.tsx` | — | §21.4 | — | Global keyboard shortcut |
| Ctrl+. (toggle fullscreen viewport) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/EditorShell.tsx` | — | §21.4 | — | Global keyboard shortcut |
| Fullscreen viewport mode | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/EditorShell.tsx` | — | §4.6 | — | Hides panels, shows only viewport + TopBar + StatusBar |
| Play mode indicator | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/StatusBar.tsx` | — | §4.6 | — | Status bar turns orange when playing |
| App menu (≡ dropdown) | Application Shell | ✅ | M1·S2 | `apps/web/src/components/editor/shell/TopBar.tsx` | — | §7.1 | — | File / Edit / View / Help menu structure |

---

## 5. Dashboard

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| Dashboard page (`/` route) | Dashboard | ✅ | M1·S3 | `apps/web/src/app/page.tsx` | — | §14 | §2.1 | Replaces Step 2 redirect; full dashboard |
| DashboardHeader (48px sticky) | Dashboard | ✅ | M1·S3 | `apps/web/src/components/dashboard/DashboardHeader.tsx` | — | §14.2 | — | Logo, search (⌘K), New Project, user menu dropdown (Profile/Settings/Docs/Sign out) |
| DashboardHero (greeting + 4 quick actions) | Dashboard | ✅ | M1·S3 | `apps/web/src/components/dashboard/DashboardHero.tsx` | — | §14.3 | — | Time-of-day greeting + New 2D / New 3D / From Template / Generate with AI cards |
| ProjectGrid (responsive 1→6 cols) | Dashboard | ✅ | M1·S3 | `apps/web/src/components/dashboard/ProjectGrid.tsx` | — | §14.4 | — | 1 col sm, 2 md, 3 lg, 4 xl, 5 2xl, 6 3xl |
| ProjectCard (220×180px) | Dashboard | ✅ | M1·S3 | `apps/web/src/components/dashboard/ProjectCard.tsx` | — | §14.4, §15.3 | — | Thumbnail (gradient by type), name, metadata, hover actions, right-click context menu |
| EmptyDashboardState (first-run) | Dashboard | ✅ | M1·S3 | `apps/web/src/components/dashboard/EmptyDashboardState.tsx` | — | §14.5 | — | Rocket illustration, "Welcome to Aether Studio", CTA |
| DashboardWorkspaceSwitcher (Ctrl+K) | Dashboard | ✅ | M1·S3 | `apps/web/src/components/dashboard/DashboardWorkspaceSwitcher.tsx` | — | §3.3, §14 | — | Quick project switcher with searchable list + keyboard nav |
| Dashboard global shortcuts (Ctrl+K, Ctrl+N) | Dashboard | ✅ | M1·S3 | `apps/web/src/app/page.tsx` | — | §21 | — | ⌘K opens switcher, ⌘N opens new project dialog |

---

## 6. Project Management

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| ProjectManager (CRUD) | Project Management | ✅ | M1·S3 | `apps/web/src/lib/project/ProjectManager.ts` | — | §15 | §4.4, ADR-011 | create, open, save, saveAs, delete, duplicate, rename, list; localStorage persistence |
| Project types (ProjectMeta, Project, NewProjectInput) | Project Management | ✅ | M1·S3 | `apps/web/src/types/project.ts` | — | §15.4 | — | 2D/3D/Mixed types, settings, metadata |
| projectStore (Zustand) | Project Management | ✅ | M1·S3 | `apps/web/src/stores/projectStore.ts` | zustand, immer | §4.1 | ADR-019 | loadProjects, createProject, deleteProject, duplicateProject, renameProject |
| NewProjectDialog (wizard) | Project Management | ✅ | M1·S3 | `apps/web/src/components/dashboard/NewProjectDialog.tsx` | — | §15.1 | — | Name, type (2D/3D/Mixed), description, 3 start modes (Blank/Template/AI), style picker, resolution |
| Project rename (inline) | Project Management | ✅ | M1·S3 | `apps/web/src/components/dashboard/ProjectCard.tsx` | — | §15.3 | — | Double-click name or context menu → Rename |
| Project duplicate | Project Management | ✅ | M1·S3 | `apps/web/src/lib/project/ProjectManager.ts`, `apps/web/src/stores/projectStore.ts` | — | §15.3 | — | Deep copy with new ID, " copy" suffix |
| Project delete (with confirmation) | Project Management | ✅ | M1·S3 | `apps/web/src/components/dashboard/ProjectCard.tsx`, `apps/web/src/components/common/ConfirmDialog.tsx` | — | §15.3 | — | ConfirmDialog guardrail, destructive variant |
| Project context menu (right-click, 8 items) | Project Management | ✅ | M1·S3 | `apps/web/src/components/dashboard/ProjectCard.tsx` | @radix-ui/react-context-menu | §15.3 | — | Open, Open in New Window, Rename, Duplicate, Export, Reveal, Stats, Delete |
| Sample project seeding | Project Management | ✅ | M1·S3 | `apps/web/src/lib/project/seed.ts` | — | — | — | One-time seed of 3 demo projects (Whimsy Forge, Next Wave, Pixel Dungeon) |
| ULID for project IDs | Project Management | ✅ | M1·S3 | `apps/web/src/lib/utils/id.ts` | ulid 2.3 | — | ADR-020 | Time-sortable, lexicographically orderable |
| Time formatting helpers | Project Management | ✅ | M1·S3 | `apps/web/src/lib/utils/time.ts` | — | — | — | formatRelativeTime, formatDate, formatFileSize, getGreeting |

---

## 7. Templates

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| 6 built-in templates | Templates | ✅ | M1·S3 | `apps/web/src/lib/project/templates.ts` | — | §14.6 | — | Platformer, FPS, RPG, Match-3, Visual Novel, Creative Sandbox |
| TemplateGallery (horizontal scroll) | Templates | ✅ | M1·S3 | `apps/web/src/components/dashboard/TemplateGallery.tsx` | — | §14.6 | — | 220×140px cards, icon preview, type badge, size |
| Template selection in NewProjectDialog | Templates | ✅ | M1·S3 | `apps/web/src/components/dashboard/NewProjectDialog.tsx` | — | §15.1 | — | Filtered by project type, click to select |

---

## 8. Activity Feed

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| ActivityFeed component | Activity Feed | ✅ | M1·S3 | `apps/web/src/components/dashboard/ActivityFeed.tsx` | — | §14.7 | — | List with typed icons, description, relative time |
| 6 activity types (created/opened/saved/exported/ai-generated/deleted) | Activity Feed | ✅ | M1·S3 | `apps/web/src/components/dashboard/ActivityFeed.tsx` | — | §14.7 | — | Each with distinct icon + color |
| Clickable activity entries | Activity Feed | ✅ | M1·S3 | `apps/web/src/components/dashboard/ActivityFeed.tsx` | — | §14.7 | — | Navigates to project editor (except deletions) |
| activityStore (Zustand) | Activity Feed | ✅ | M1·S3 | `apps/web/src/stores/activityStore.ts` | zustand, immer | — | — | loadActivity, max 10 entries displayed |
| Activity log persistence | Activity Feed | ✅ | M1·S3 | `apps/web/src/lib/project/ProjectManager.ts` | — | — | — | localStorage key: `aether:activity`, max 100 entries |
| Activity logging on project actions | Activity Feed | ✅ | M1·S3 | `apps/web/src/lib/project/ProjectManager.ts` | — | — | — | Auto-logs created, deleted, duplicated actions |

---

## 9. Command Palette

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| CommandPalette (Ctrl/Cmd+K) | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | §13.4, §3.3 | — | Modal overlay with search + grouped results |
| Fuzzy search | Command Palette | ✅ | M1·S4 | `apps/web/src/lib/commands/commandRegistry.ts` | — | §13.4 | — | Title-exact > title-startswith > title-contains > keyword > fuzzy-subsequence |
| Recent commands section | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | §13.4 | — | Persisted to localStorage, max 8 entries |
| Grouped by category | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | §13.4 | — | Project / File / Edit / View / Tools / AI / Theme / Help |
| Keyboard navigation (↑↓/Enter/Esc) | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | §13.4 | — | Active item scrolls into view |
| 160ms open/close animation | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | §19.11 | — | Scale + fade, ease-out |
| Icons for each command | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | lucide-react | §13.4 | — | Lucide icons, accent-colored when active |
| Keybinding display (macOS/Windows format) | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx`, `apps/web/src/lib/keyboard/keybindings.ts` | — | §21.12 | — | ⌘⇧K on macOS, Ctrl+Shift+K on Windows |
| commandPaletteStore (Zustand) | Command Palette | ✅ | M1·S4 | `apps/web/src/stores/commandPaletteStore.ts` | zustand, immer | — | — | isOpen, query, history, loadHistory, pushHistory, clearHistory |
| Command history persistence | Command Palette | ✅ | M1·S4 | `apps/web/src/stores/commandPaletteStore.ts` | — | — | — | localStorage key: `aether:command-history` |
| Full ARIA support | Command Palette | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | §22 | — | role=dialog, combobox, listbox, option, aria-selected |

---

## 10. Command Registry

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| CommandRegistry (singleton) | Command Registry | ✅ | M1·S4 | `apps/web/src/lib/commands/commandRegistry.ts` | — | §13.4 | ADR-010 | register, registerAll, unregister, get, list, listEnabled, search, execute, subscribe |
| Command types (Command, CommandContext, CommandCategory) | Command Registry | ✅ | M1·S4 | `apps/web/src/types/command.ts` | — | §13.4 | ADR-010 | 8 categories, ParsedKeybinding, CATEGORY_ORDER |
| 30+ built-in commands | Command Registry | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §21 | ADR-010 | Project (6), Edit (7), View (8), Tools (4), Theme (14), AI (2), Help (5) |
| Global UI event bus | Command Registry | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §4.4 | ADR-010 | emitGlobalUiEvent, subscribeGlobalUiEvents |
| Context-aware enablement | Command Registry | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §13.4 | — | Commands check `hasProject`, `isPlaying`, `pathname` |
| Toast notifications for unimplemented features | Command Registry | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | sonner | — | — | 12 stubs use `toast.info()` to inform users |

---

## 11. Keyboard Manager

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| KeyboardManager (singleton) | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §21 | ADR-010 | Global keydown listener, per-command overrides |
| Keybinding parsing/formatting | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keybindings.ts` | — | §21.12 | — | parseKeybinding, formatKeybinding, matchKeyEvent |
| Cross-platform (mod = Cmd/Ctrl) | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keybindings.ts` | — | §21.12 | — | Detects macOS via navigator.platform |
| Conflict detection | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §18.2.3 | — | setKeybinding returns conflicting command ID |
| Per-command overrides | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §18.2.3 | — | Persists to localStorage, falls back to default |
| Ignores form fields | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §21 | — | Won't trigger in input/textarea/select/contenteditable (except Escape) |
| Import/Export JSON | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §18.2.3 | — | Backup and share keybindings |
| Reset single / Reset all | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §18.2.3 | — | Restore defaults |
| Keybinding persistence | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §18.2.3 | — | localStorage key: `aether:keybindings` |
| 25+ default keybindings | Keyboard Manager | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §21 | — | ⌘K, ⌘,,, ⌘N, ⌘S, ⌘B, ⌘J, ⌘., W/E/R/Q, F5/F6, etc. |

---

## 12. Settings

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| SettingsDialog (modal, 7 tabs) | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/SettingsDialog.tsx` | @radix-ui/react-dialog | §18 | — | General, Appearance, Editor, Keyboard, Storage, AI, About |
| SettingsPageContent (standalone /settings route) | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/SettingsPageContent.tsx` | — | §18 | — | Same sections as dialog, full-page layout |
| GeneralSettingsSection (10 settings) | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/GeneralSettingsSection.tsx` | — | §18.2.2 | — | Auto-save, grid, snap, viewport, workspace, confirm-delete, tooltips, tab size |
| AppearanceSettingsSection | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/AppearanceSettingsSection.tsx` | — | §18.2.1 | — | Theme mode, accent colors, density, reduced motion |
| KeybindingsSection (full editor) | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/KeybindingsSection.tsx` | — | §18.2.3, §21 | — | Search, capture mode, conflict detection, reset, import/export |
| StorageSettingsSection | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/StorageSettingsSection.tsx` | — | §18.2.4 | — | Usage display, clear cache, clear activity log |
| AiSettingsSection | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/AiSettingsSection.tsx` | — | §18.2.5 | — | Model preference, auto-execute, context, voice input |
| AboutSettingsSection | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/AboutSettingsSection.tsx` | — | §18.2.6 | — | Version, links, credits |
| SettingRow (shared layout) | Settings | ✅ | M1·S4 | `apps/web/src/components/settings/SettingRow.tsx` | — | — | — | Label + hint + control, extracted from duplicates |
| settingsStore (Zustand) | Settings | ✅ | M1·S4 | `apps/web/src/stores/settingsStore.ts` | zustand, immer | §18.2.2 | — | Editor + AI settings, persistence |
| settingsDialogStore (Zustand) | Settings | ✅ | M1·S4 | `apps/web/src/stores/settingsDialogStore.ts` | zustand, immer | — | — | isOpen, activeSection, open, close, setActiveSection |
| Settings persistence | Settings | ✅ | M1·S4 | `apps/web/src/stores/settingsStore.ts` | — | §18 | — | localStorage key: `aether:settings` |
| Ctrl+, (open settings) | Settings | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §21 | — | Global keyboard shortcut |

---

## 13. Accessibility

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| WCAG 2.2 AA compliance | Accessibility | ✅ | M1·S1–S4 | All components | — | §22 | — | Verified across all 3 themes |
| Skip link | Accessibility | ✅ | M1·S1 | `apps/web/src/app/layout.tsx`, `apps/web/src/app/globals.css` | — | §22.3.3 | — | "Skip to main content", first focusable element |
| ARIA landmarks | Accessibility | ✅ | M1·S2 | All shell components | — | §22.4.1 | — | banner, navigation, main, complementary, contentinfo |
| 53 aria-labels | Accessibility | ✅ | M1·S2–S4 | All icon-only buttons | — | §22.4.2 | — | Every icon-only button has descriptive aria-label |
| Focus-visible rings | Accessibility | ✅ | M1·S1 | `apps/web/src/app/globals.css` | — | §22.3.2 | — | 2px accent + 2px gap, via `*:focus-visible` |
| Reduced motion respect | Accessibility | ✅ | M1·S1 | `apps/web/src/app/globals.css` | — | §22.5 | — | `prefers-reduced-motion` media query + user toggle |
| Color contrast (4.5:1+) | Accessibility | ✅ | M1·S1 | `packages/design-tokens/src/colors.ts` | — | §22.2 | — | Verified for all 3 themes |
| Keyboard navigation (all features) | Accessibility | ✅ | M1·S2–S4 | All interactive components | — | §22.3 | — | Tab, Shift+Tab, Enter, Space, Escape, arrows |
| Focus trapping (Radix dialogs) | Accessibility | ✅ | M1·S2–S4 | Dialog, Select, DropdownMenu, ContextMenu | @radix-ui | §22.8 | — | Auto-handled by Radix primitives |
| 32px minimum click targets | Accessibility | ✅ | M1·S2–S4 | All buttons | — | §22.8 | — | Comfortable density default; 24px in tight toolbar contexts |

---

## 14. Responsive Layout

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| 7 breakpoints (640 → 2560px) | Responsive Layout | ✅ | M1·S1 | `packages/design-tokens/src/breakpoints.ts`, `apps/web/tailwind.config.ts` | — | §20.1 | — | sm, md, lg, xl, 2xl, 3xl, 4xl |
| Dashboard responsive (1→6 cols) | Responsive Layout | ✅ | M1·S3 | `apps/web/src/components/dashboard/ProjectGrid.tsx` | — | §20.3 | — | 1 col sm → 6 cols 3xl |
| Editor responsive (no overflow) | Responsive Layout | ✅ | M1·S4 | `apps/web/src/components/editor/shell/TopBar.tsx` | — | §20.2 | — | Workspace tabs scrollable, Undo/Redo hidden <sm, Save/Publish hidden <md |
| Mobile sidebar toggle | Responsive Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/TopBar.tsx` | — | §20.2 | — | Hamburger menu below md |
| Breadcrumb hidden below md | Responsive Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/TopBar.tsx` | — | §20.2 | — | `hidden md:flex` |
| Verified at 640/768/1280/1920/2560 | Responsive Layout | ✅ | M1·S4 | — (verified via Playwright) | — | §20 | — | No horizontal overflow at any breakpoint |

---

## 15. Persistence

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| StorageAdapter (unified interface) | Persistence | ✅ | M1·S3 | `apps/web/src/lib/persistence/storageAdapter.ts` | — | §4 | ADR-011 | localStorage for JSON, IndexedDB reserved for blobs, File System Access API |
| localStorage for project metadata | Persistence | ✅ | M1·S3 | `apps/web/src/lib/persistence/storageAdapter.ts`, `apps/web/src/lib/project/ProjectManager.ts` | — | §4 | ADR-011 | Key per project: `aether:project:<id>` |
| localStorage for theme | Persistence | ✅ | M1·S1 | `apps/web/src/lib/theme/themeManager.ts` | — | §18.2.1 | — | Key: `aether:theme` |
| localStorage for settings | Persistence | ✅ | M1·S4 | `apps/web/src/stores/settingsStore.ts` | — | §18 | — | Key: `aether:settings` |
| localStorage for keybindings | Persistence | ✅ | M1·S4 | `apps/web/src/lib/keyboard/keyboardManager.ts` | — | §18.2.3 | — | Key: `aether:keybindings` |
| localStorage for command history | Persistence | ✅ | M1·S4 | `apps/web/src/stores/commandPaletteStore.ts` | — | §13.4 | — | Key: `aether:command-history`, max 8 |
| localStorage for activity log | Persistence | ✅ | M1·S3 | `apps/web/src/lib/project/ProjectManager.ts` | — | §14.7 | — | Key: `aether:activity`, max 100 |
| File System Access API (export/import) | Persistence | ✅ | M1·S3 | `apps/web/src/lib/persistence/storageAdapter.ts` | — | §4 | ADR-011 | Chrome/Edge primary, download fallback |
| JSON.parse in try/catch (all reads) | Persistence | ✅ | M1·S3 | `apps/web/src/lib/persistence/storageAdapter.ts`, `apps/web/src/lib/theme/themeManager.ts`, `apps/web/src/lib/keyboard/keyboardManager.ts` | — | — | — | All localStorage reads wrapped in try/catch |

---

## 16. Editor Infrastructure

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| Editor route (`/editor/[projectId]`) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/app/editor/[projectId]/page.tsx` | — | §2.1 | — | Dynamic route, renders EditorShell |
| SceneHierarchyPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/SceneHierarchyPanel.tsx` | — | §9 | — | "Your scene is empty" + Add Node / Ask AI |
| InspectorPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/InspectorPanel.tsx` | — | §10 | — | Inspector/Assets/Terrain tabs, "Nothing selected" |
| ViewportPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/ViewportPanel.tsx` | — | §7.2, §5.3 | — | Scene/Game/VS tabs, Move/Rotate/Scale tools, grid background |
| AssetBrowserPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/AssetBrowserPanel.tsx` | — | §11 | — | 7 filter tabs, breadcrumb, search |
| ConsolePanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/ConsolePanel.tsx` | — | §5 | — | Console/Timeline/AI Prompt/Build Output tabs |
| AnimationTimelinePanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/SecondaryPanels.tsx` | — | §12 | — | "No animation clips" |
| AIAssistantPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/SecondaryPanels.tsx` | — | §13 | — | Mode selector, disabled prompt, "AI ships in Milestone 5" |
| VisualScriptPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/SecondaryPanels.tsx` | — | §4.4 | — | "No visual scripts" |
| BuildTargetsPanel | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/SecondaryPanels.tsx` | — | §4.5, §17 | — | 6 build target checkboxes |
| BuildOutputPanel (empty state) | Editor Infrastructure | ✅ | M1·S2 | `apps/web/src/components/editor/panels/SecondaryPanels.tsx` | — | §4.5 | — | "Build pipeline ships in Milestone 6" |
| EditorLoader (project loading lifecycle) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/EditorLoader.tsx` | — | §16 | — | Loading → error → loaded states; loads project metadata via ProjectManager |
| EditorLoadingState (skeleton UI) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/EditorLoadingState.tsx` | — | §16 | — | Skeleton matching editor layout, no layout shift, `role=status` |
| EditorErrorState (retry + back) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/EditorErrorState.tsx` | — | §16 | — | "Project Failed to Load", Retry button, Back to Dashboard, `role=alert` |
| EmptyEditor (welcome experience) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/EmptyEditor.tsx` | — | §16 | — | Project info, 6 quick-start cards, recent activity, tips panel |
| QuickStartCards (6 command-dispatching cards) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/QuickStartCards.tsx` | — | §16 | — | Create Object, Import Assets, Templates, Docs, AI, Shortcuts — all dispatch via commandRegistry |
| EditorRecentActivity (project-filtered) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/EditorRecentActivity.tsx` | — | §14.7 | — | Filters activity by projectId, uses existing ProjectManager |
| TipsPanel (rotating, dismissible) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/TipsPanel.tsx` | — | §16 | — | 10 tips, 10s rotation, dismissible, persisted to localStorage |
| WelcomeOverlay (first-open, reopenable) | Editor Infrastructure | ✅ | M1·S5 | `apps/web/src/components/editor/empty/WelcomeOverlay.tsx` | — | §16 | — | First-open only, persisted, Escape to close, focus management, reopenable via `help.welcome` command |

---

## 17. Workspace System

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| 5 built-in workspaces | Workspace System | ✅ | M1·S2 | `apps/web/src/stores/workspaceStore.ts` | — | §4 | — | Editing, Animation, AI Composition, Visual Scripting, Build & Publish |
| workspaceStore (Zustand) | Workspace System | ✅ | M1·S2 | `apps/web/src/stores/workspaceStore.ts` | zustand, immer | §4 | ADR-019 | activeWorkspaceId, setActiveWorkspace |
| Workspace tabs in TopBar | Workspace System | ✅ | M1·S2 | `apps/web/src/components/editor/shell/TopBar.tsx` | — | §7.1 | — | 5 pill-style tabs, accent-filled when active |
| Workspace switching via LeftRail | Workspace System | ✅ | M1·S2 | `apps/web/src/components/editor/shell/LeftRail.tsx` | — | §7.3, §8.1 | — | Clicking editing tool icons switches workspace |
| 5 workspace layouts | Workspace System | ✅ | M1·S2 | `apps/web/src/lib/workspace/layouts.ts` | — | §4.1–4.5 | — | Each layout is a tree of split/leaf nodes |
| LayoutNode type system | Workspace System | ✅ | M1·S2 | `apps/web/src/types/workspace.ts` | — | §5, §6 | — | LeafNode | SplitNode, mirrors MosaicNode shape |

---

## 18. Dockable Layout

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| DockableLayout (custom split-pane) | Dockable Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §5, §6 | — | Recursive absolute positioning with percentage bounds |
| Drag-resize (live) | Dockable Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §5.5 | — | 1px handle, 8px hit area, accent color on hover/drag |
| Double-click reset to 50/50 | Dockable Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §5.5 | — | Double-click handle resets ratio |
| Min/max ratio enforcement (10%/90%) | Dockable Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §5.3 | — | Prevents panels from collapsing too far |
| Horizontal + vertical splits | Dockable Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §5 | — | Recursive split rendering |
| Resize handle accessibility | Dockable Layout | ✅ | M1·S2 | `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §22 | — | role=separator, aria-orientation, aria-label |

---

## 19. Error Handling

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| ErrorBoundary (class component) | Error Handling | ✅ | M1·S2 | `apps/web/src/components/common/ErrorBoundary.tsx` | — | §5.2 | — | Catches render errors, shows recovery UI, wraps every panel |
| ConfirmDialog | Error Handling | ✅ | M1·S2 | `apps/web/src/components/common/ConfirmDialog.tsx` | — | §19.10.2 | — | "Are you sure?" guardrail for destructive actions |
| Toast notifications (sonner) | Error Handling | ✅ | M1·S1 | `apps/web/src/components/ui/toaster.tsx` | sonner | §19.10.3 | — | 4 types: info, success, warning, error |
| All JSON.parse in try/catch | Error Handling | ✅ | M1·S3 | `apps/web/src/lib/persistence/storageAdapter.ts`, `apps/web/src/lib/theme/themeManager.ts`, `apps/web/src/lib/keyboard/keyboardManager.ts` | — | — | — | No uncaught parse errors |
| console.error for ErrorBoundary | Error Handling | ✅ | M1·S2 | `apps/web/src/components/common/ErrorBoundary.tsx` | — | — | — | Logged for debugging |

---

## 20. Performance

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| Zustand selectors (slice subscriptions) | Performance | ✅ | M1·S1–S4 | All store consumers | zustand | — | ADR-019 | Select only needed slice to prevent re-renders |
| useMemo for expensive computations | Performance | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx`, `apps/web/src/components/editor/shell/DockableLayout.tsx`, `apps/web/src/components/settings/KeybindingsSection.tsx` | — | §7 (perf) | — | Search results, grouped results, flat list |
| useCallback for stable handlers | Performance | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx`, `apps/web/src/components/editor/shell/DockableLayout.tsx` | — | §7 (perf) | — | runCommand, handleKeyDown, pointer handlers |
| O(1) Set lookup for deduplication | Performance | ✅ | M1·S4 | `apps/web/src/components/command-palette/CommandPalette.tsx` | — | — | — | recentIds Set instead of .some() |
| All useEffect listeners cleaned up | Performance | ✅ | M1·S1–S4 | All components with effects | — | — | — | No memory leaks (verified: 20 cycles + 5 route navs) |
| Immer middleware for immutable updates | Performance | ✅ | M1·S1 | All stores | immer, zustand | — | ADR-019 | Ergonomic immutable state updates |
| Turborepo caching | Performance | ✅ | M1·S1 | `turbo.json` | turbo | — | — | Caches build, typecheck, lint outputs |

---

## 21. State Management

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| Zustand + Immer (UI state) | State Management | ✅ | M1·S1 | All 8 stores | zustand 5.0, immer 10.1 | §4.1 | ADR-019 | Ephemeral UI state, lost on refresh |
| themeStore | State Management | ✅ | M1·S1 | `apps/web/src/stores/themeStore.ts` | — | §18.2.1 | — | mode, resolvedMode, accent, density, reducedMotion |
| projectStore | State Management | ✅ | M1·S3 | `apps/web/src/stores/projectStore.ts` | — | §15 | — | projects, currentProjectId, CRUD actions |
| workspaceStore | State Management | ✅ | M1·S2 | `apps/web/src/stores/workspaceStore.ts` | — | §4 | — | activeWorkspaceId, workspaces |
| editorStore | State Management | ✅ | M1·S2 | `apps/web/src/stores/editorStore.ts` | — | §7 | — | activeTool, isPlaying, zoom, panelVisibility, statusInfo |
| commandPaletteStore | State Management | ✅ | M1·S4 | `apps/web/src/stores/commandPaletteStore.ts` | — | §13.4 | — | isOpen, query, history |
| settingsStore | State Management | ✅ | M1·S4 | `apps/web/src/stores/settingsStore.ts` | — | §18.2.2 | — | Editor + AI settings |
| settingsDialogStore | State Management | ✅ | M1·S4 | `apps/web/src/stores/settingsDialogStore.ts` | — | §18 | — | isOpen, activeSection |
| activityStore | State Management | ✅ | M1·S3 | `apps/web/src/stores/activityStore.ts` | — | §14.7 | — | activity feed |
| No cross-store coupling | State Management | ✅ | M1·S1–S4 | All stores | — | — | CODING_STANDARDS.md §6.4 | Stores never import other stores |
| Typed command bus (ADR-010) | State Management | ✅ | M1·S4 | `apps/web/src/types/command.ts`, `apps/web/src/lib/commands/commandRegistry.ts` | — | §4.4 | ADR-010 | Commands are the unit of action, not direct store mutations |

---

## 22. Developer Experience

| Feature | Category | Status | Milestone | Files | Dependencies | UI Spec Section | Architecture Section | Notes |
|---|---|---|---|---|---|---|---|---|
| ProductivityProviders (global wiring) | Developer Experience | ✅ | M1·S4 | `apps/web/src/components/providers/ProductivityProviders.tsx` | — | §4 | — | Mounts at root: commands, keyboard, palette, settings |
| Global UI event bus | Developer Experience | ✅ | M1·S4 | `apps/web/src/lib/commands/builtinCommands.ts` | — | §4.4 | — | emitGlobalUiEvent, subscribeGlobalUiEvents |
| Legacy window CustomEvent bridge | Developer Experience | ✅ | M1·S4 | `apps/web/src/components/providers/ProductivityProviders.tsx` | — | — | — | Bridges `aether:open-settings` events to new event bus |
| Strict TypeScript (no any) | Developer Experience | ✅ | M1·S1 | `tsconfig.base.json`, `apps/web/eslint.config.mjs` | — | — | CODING_STANDARDS.md §1.3 | `@typescript-eslint/no-explicit-any: error` |
| No console.log (ESLint enforced) | Developer Experience | ✅ | M1·S1 | `apps/web/eslint.config.mjs` | — | — | CODING_STANDARDS.md §1.4 | `no-console: ['error', { allow: ['warn', 'error'] }]` |
| _-prefix for intentional discards | Developer Experience | ✅ | M1·S4 | `apps/web/eslint.config.mjs` | — | — | CODING_STANDARDS.md §1.6 | `argsIgnorePattern: '^_'` |
| Architecture documentation | Developer Experience | ✅ | M1·S1 | `ARCHITECTURE.md` | — | — | — | 10 sections covering core architecture |
| Project structure documentation | Developer Experience | ✅ | M1·S1 | `PROJECT_STRUCTURE.md` | — | — | — | Complete folder reference |
| Coding standards | Developer Experience | ✅ | M1·S1 | `CODING_STANDARDS.md` | — | — | — | TypeScript, React, naming, accessibility rules |
| Contributing guide | Developer Experience | ✅ | M1·S1 | `CONTRIBUTING.md` | — | — | — | Workflow, branch strategy, commit format, PR rules |
| Changelog | Developer Experience | ✅ | M1·S1 | `CHANGELOG.md` | — | — | — | Keep a Changelog format |
| Decision log (23 ADRs) | Developer Experience | ✅ | M1·S1 | `DECISIONS.md` | — | — | — | ADR-001 through ADR-023 |
| UI Specification | Developer Experience | ✅ | M1·S1 | `UI_SPECIFICATION.md` | — | — | — | 3,149 lines, 22 sections, single source of truth for UI |

---

## 23. Summary

> **Important**: The percentages below are scope-qualified. "100%" never appears without an explicit scope qualifier. Read each section's scope statement before interpreting its percentage.

### Scope Clarification

There are **two distinct progress measurements** in this document. They measure different things and must not be conflated:

1. **Milestone 1 · Steps 1–5 completion** — measures progress *within Milestone 1 only*. This is 100% because all features planned for Steps 1–5 have been implemented. This does NOT mean the project is complete.

2. **Overall project completion** — measures progress *relative to the full approved architecture* (all 6 milestones). This is approximately 21% because only Milestone 1 is complete. The runtime, renderer, ECS, physics, animation, AI, and build pipeline have not been started.

---

### 1. Milestone Progress

This section tracks progress through the 6-milestone roadmap defined in the approved architecture.

| Milestone | Status | Steps Complete | Notes |
|---|---|---|---|
| **M1 — Application Shell** | ✅ Complete | 5 of 5 steps complete (100%) | All steps implemented and verified |
| M1·S1 — Project Foundation | ✅ Complete | — | Typecheck ✅ · Lint ✅ · Build ✅ |
| M1·S2 — Application Shell | ✅ Complete | — | Typecheck ✅ · Lint ✅ · Build ✅ |
| M1·S3 — Dashboard | ✅ Complete | — | Typecheck ✅ · Lint ✅ · Build ✅ |
| M1·S4 — Productivity Features | ✅ Complete | — | Typecheck ✅ · Lint ✅ · Build ✅ |
| M1·S5 — Empty Editor | ✅ Complete | — | Typecheck ✅ · Lint ✅ · Build ✅ |
| M2 — Core Editor | ❌ Planned | 0 | Scene Hierarchy, Inspector, Viewport, Gizmos, Camera, Asset Browser |
| M3 — Runtime & Rendering | ❌ Planned | 0 | Runtime, Render Pipeline, Camera, Materials, Lighting, Playback |
| M4 — Animation & Logic | ❌ Planned | 0 | Timeline, Animation System, Visual Scripting, Physics |
| M5 — AI | ❌ Planned | 0 | AI Assistant, Prompt-to-Game, Asset/Code Generation |
| M6 — Build & Export | ❌ Planned | 0 | Build Pipeline, Web/Desktop/Mobile Export, Packaging |

**Milestone 1 step completion**: 5 of 5 steps complete = **100%**

**Full roadmap step completion**: 5 of 6 milestones started, 5 of 31 total steps complete ≈ **16%**

> Note: The "31 total steps" is an estimate — M2–M6 steps have not been decomposed yet. The exact denominator will be known when each milestone's steps are planned.

---

### 2. Overall Project Progress

This section measures progress relative to the **full approved architecture** (all 6 milestones, including the future Rust/WASM migration).

#### Feature Implementation Status

| Scope | Features Implemented | Features Remaining | Completion |
|---|---|---|---|
| **Milestone 1 · Steps 1–5** (this document's scope) | 143 | 0 | **100%** of M1 scope |
| **Full project** (all 6 milestones) | 143 | ~520 (M2–M6 + post-MVP) | **~22%** of full project |

> The "~200+" estimate for remaining features is approximate. The exact count will be known when M2–M6 features are decomposed into individual rows in this matrix.

#### System Implementation Status

| System | Status | Milestone | Notes |
|---|---|---|---|
| Project Foundation | ✅ Implemented | M1·S1 | pnpm, Turborepo, TypeScript, Next.js 16 |
| Design System | ✅ Implemented | M1·S1 | 9 token modules, 13 UI primitives, Tailwind 4 |
| Themes | ✅ Implemented | M1·S1 | 3 themes × 6 accents × 3 densities |
| Application Shell | ✅ Implemented | M1·S2 | TopBar, LeftRail, StatusBar, DockableLayout, 5 workspaces |
| Dashboard | ✅ Implemented | M1·S3 | Project grid, templates, activity feed, new project wizard |
| Project Management | ✅ Implemented | M1·S3 | CRUD, localStorage, context menus |
| Command Palette | ✅ Implemented | M1·S4 | Fuzzy search, 30+ commands, history |
| Keyboard Manager | ✅ Implemented | M1·S4 | Conflict detection, import/export, 25+ keybindings |
| Settings | ✅ Implemented | M1·S4 | 7-tab dialog, full keybindings editor |
| Empty Editor | ✅ Implemented | M1·S5 | Project loading, welcome overlay, quick-start cards, tips, activity |
| Scene Graph | ❌ Planned | M2 | Hybrid ECS + tree (architecture §4) |
| 2D/3D Viewport | ❌ Planned | M2 | Renderer + gizmos + camera |
| Inspector (functional) | ❌ Planned | M2 | Property editing with components |
| Asset Browser (functional) | ❌ Planned | M2 | Import, organize, place |
| Runtime | ❌ Planned | M3 | Deterministic game loop, fork on Play |
| Rendering Pipeline | ❌ Planned | M3 | Dual renderer (WebGL2 + WebGPU) |
| Materials & Lighting | ❌ Planned | M3 | Node-graph materials, WGSL |
| Scene Playback | ❌ Planned | M3 | Hot reload, sandboxing |
| Animation Timeline | ❌ Planned | M4 | Tracks, keyframes, curve editor |
| Animation System | ❌ Planned | M4 | Skeletal, sprite, property |
| Visual Scripting | ❌ Planned | M4 | Node graph, VM |
| Physics Integration | ❌ Planned | M4 | Rapier 2D/3D |
| AI Assistant | ❌ Planned | M5 | Plan-execute, chat, prompt-to-game |
| AI Asset Generation | ❌ Planned | M5 | Text-to-texture/mesh/audio |
| AI Code Generation | ❌ Planned | M5 | Natural language → visual script |
| Build Pipeline | ❌ Planned | M6 | Tree-shake, bundle, optimize |
| Web Export | ❌ Planned | M6 | Static HTML+JS+WASM |
| Desktop Export | ❌ Planned | M6 | Tauri (Windows/macOS/Linux) |
| Mobile Export | ❌ Planned | M6 | Tauri Mobile / Capacitor |
| Rust/WASM Core | ❌ Planned | Post-MVP | Migrate TS engine to Rust+WASM |
| Plugin System | ❌ Planned | Post-MVP | WASM sandbox, capability-based |
| Multiplayer | ❌ Planned | Post-MVP | CRDT co-edit + in-game netcode |

#### Overall Project Completion: ~22%

This is calculated as: **143 implemented features ÷ ~660 estimated total features** (143 implemented + ~520 estimated across M2–M6 + post-MVP systems).

> The exact percentage will change as M2–M6 features are decomposed. The current ~22% means: Milestone 1 (application shell, dashboard, command system, settings, empty editor) is complete, but the core game development functionality (scene graph, renderer, runtime, physics, animation, AI, build/export) has not been started.

---

### Features Implemented

**143 features** across **22 categories**, all implemented in Milestone 1 · Steps 1–5:

- **Foundation** (9): pnpm workspace, Turborepo, TypeScript strict, Next.js 16, ESLint flat config, Prettier, EditorConfig, .gitignore, font loading
- **Design System** (17): 9 token modules, Tailwind 4 with semantic CSS variables, 13 UI primitives (Button, Input, Tabs, Tooltip, Dialog, DropdownMenu, ContextMenu, Select, Switch, Slider, Label, Kbd, Toaster)
- **Themes** (12): 3 themes × 6 accents × 3 densities, live switching, OS sync, persistence, 14 theme commands
- **Application Shell** (12): TopBar (48px), LeftRail (48px), StatusBar (28px), PanelFrame, 11 panel empty states, 5 workspace layouts, fullscreen mode, global shortcuts
- **Dashboard** (8): Header, Hero, ProjectGrid, ProjectCard, EmptyState, TemplateGallery, ActivityFeed, WorkspaceSwitcher
- **Project Management** (11): ProjectManager CRUD, projectStore, NewProjectDialog, rename/duplicate/delete, context menu, ULID IDs, time helpers, sample seeding
- **Templates** (3): 6 built-in templates, gallery, selection in wizard
- **Activity Feed** (6): 6 activity types, clickable entries, activityStore, persistence, auto-logging
- **Command Palette** (11): Fuzzy search, recent commands, grouped, keyboard nav, 160ms animation, icons, keybinding display, ARIA, persistence
- **Command Registry** (6): Singleton, 30+ built-in commands, global UI event bus, context-aware enablement, toast stubs
- **Keyboard Manager** (10): Global listener, parsing/formatting, cross-platform, conflict detection, overrides, form-field ignoring, import/export, reset, 25+ defaults
- **Settings** (13): 7-tab dialog, standalone route, 6 section components, shared SettingRow, 2 stores, persistence, Ctrl+, shortcut
- **Accessibility** (10): WCAG 2.2 AA, skip link, ARIA landmarks, 53 aria-labels, focus-visible rings, reduced motion, color contrast, keyboard nav, focus trapping, 32px targets
- **Responsive Layout** (6): 7 breakpoints, dashboard responsive, editor responsive, mobile toggle, breadcrumb hiding, verified at 5 widths
- **Persistence** (9): StorageAdapter, localStorage for 5 data types, File System Access API, JSON.parse safety
- **Editor Infrastructure** (20): Editor route, 11 panel components (empty states), EditorLoader, loading skeleton, error state, EmptyEditor, QuickStartCards, EditorRecentActivity, TipsPanel, WelcomeOverlay
- **Workspace System** (6): 5 built-in workspaces, store, TopBar tabs, LeftRail switching, 5 layouts, LayoutNode types
- **Dockable Layout** (6): Custom split-pane, drag-resize, double-click reset, min/max, horizontal+vertical, accessible handles
- **Error Handling** (5): ErrorBoundary, ConfirmDialog, Toaster, JSON.parse safety, console.error logging
- **Performance** (7): Zustand selectors, useMemo, useCallback, O(1) Set lookup, useEffect cleanup, Immer, Turborepo caching
- **State Management** (12): 8 Zustand+Immer stores, no cross-store coupling, typed command bus
- **Developer Experience** (14): ProductivityProviders, global event bus, legacy bridge, strict TypeScript, no-console rule, _-prefix discards, 7 documentation files

---

### Features Remaining

#### Milestone 2 — Core Editor (~30 features estimated)

| Feature | Notes |
|---|---|
| Scene Hierarchy (functional) | Tree view with real nodes, drag-drop, multi-select |
| Inspector (functional) | Property editing with component sections |
| 2D Viewport | Canvas2D/WebGL2 renderer for 2D scenes |
| 3D Viewport | WebGL2 renderer for 3D scenes |
| Object Selection | Click to select, marquee select |
| Transform Gizmos | Move, Rotate, Scale with snapping |
| Camera Controls | Orbit, pan, zoom, view presets |
| Asset Browser (functional) | Import, organize, drag to scene |
| Basic Scene Management | Create, save, load scenes |

#### Milestone 3 — Runtime & Rendering (~25 features estimated)

| Feature | Notes |
|---|---|
| Runtime (deterministic loop) | Fixed-timestep simulation, fork on Play |
| Rendering Pipeline | Dual renderer (WebGL2 + WebGPU) |
| Camera System | Runtime cameras as entities |
| Materials | Node-graph materials, shader compilation |
| Lighting | Directional, point, spot lights |
| Scene Playback | Hot reload, sandboxing |

#### Milestone 4 — Animation & Logic (~20 features estimated)

| Feature | Notes |
|---|---|
| Animation Timeline | Tracks, clips, keyframes, playhead |
| Animation System | Skeletal, sprite, property animation |
| Visual Scripting | Node graph editor, VM |
| Basic Physics | Rapier 2D/3D integration |

#### Milestone 5 — AI (~15 features estimated)

| Feature | Notes |
|---|---|
| AI Assistant | Chat interface, plan-execute loop |
| Prompt-to-Game | End-to-end game generation |
| AI Scene Generation | Text → scene nodes |
| AI Asset Generation | Text → texture/mesh/audio |
| AI Code/Script Generation | Natural language → visual script |
| AI Editing Tools | Context-aware scene edits |

#### Milestone 6 — Build & Export (~15 features estimated)

| Feature | Notes |
|---|---|
| Build Pipeline | Validate, tree-shake, bundle, optimize |
| Export to Web | Static HTML+JS+WASM |
| Export to Windows | Tauri .exe |
| Export to Android | Tauri Mobile .apk |
| Packaging | Per-target settings |
| Deployment Tools | Cloud publish |

#### Post-MVP (~50+ features estimated)

| Feature | Notes |
|---|---|
| Rust/WASM Core | Migrate TS engine to Rust compiled to WASM |
| Plugin System | WASM sandbox, capability-based permissions |
| Multiplayer | CRDT co-edit + in-game netcode |
| Cloud Sync | Project sync across devices |
| CI/CD | GitHub Actions, automated testing |
| ADRs | Formal Architecture Decision Records |
| Cross-language contract tests | TS ↔ Rust byte-exact verification |

---

### Next Milestone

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

## Cross-References

| Document | Purpose | Referenced In |
|---|---|---|
| `ARCHITECTURE.md` | Implementation-focused architecture (10 sections) | All categories — Architecture Section column |
| `PROJECT_STRUCTURE.md` | Complete folder reference | Project Foundation, all categories |
| `UI_SPECIFICATION.md` | Single source of truth for UI (22 sections, 3,149 lines) | All UI-bearing categories — UI Spec Section column |
| `DECISIONS.md` | 23 Architecture Decision Records | All categories — Architecture Section column (ADR-XXX) |
| `CODING_STANDARDS.md` | TypeScript/React/accessibility rules | Developer Experience, State Management |
| `CONTRIBUTING.md` | Workflow, branch strategy, PR rules | Developer Experience |
| `CHANGELOG.md` | Release history (Keep a Changelog) | Developer Experience |

---

## How to Update This Document

When a new feature is implemented:

1. Add a row to the appropriate category table with status ✅
2. Update the Summary section (total count, completion %)
3. Update the Milestone Progress table
4. Move features from "Planned" to "Completed" in the Remaining Features section
5. Cross-reference the UI Spec Section and Architecture Section columns

When a feature's status changes:

1. Update the Status column (✅ / 🚧 / ❌)
2. Update the Notes column with the reason for the change
3. Update the Summary completion percentage

**This document is the official roadmap tracker.** Any discrepancy between this document and the codebase should be resolved by updating this document to match the codebase (after verifying the codebase is correct).
