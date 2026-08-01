# Aether Studio — UI Specification

> **Status**: Official UI Blueprint — Single Source of Truth
> **Version**: 1.0.0
> **Last updated**: 2026-07-28
> **Derived from**: Three approved UI concepts (Whimsy Forge, Next Wave, Deep Void)
> **Applies to**: All Aether Studio surfaces — dashboard, editor, dialogs, settings

---

## Table of Contents

1. [Introduction & Design Philosophy](#1-introduction--design-philosophy)
2. [Screen Inventory](#2-screen-inventory)
3. [Navigation Flow](#3-navigation-flow)
4. [Workspace Layouts](#4-workspace-layouts)
5. [Panel System](#5-panel-system)
6. [Docking Behavior](#6-docking-behavior)
7. [Toolbar Design](#7-toolbar-design)
8. [Sidebar Design](#8-sidebar-design)
9. [Hierarchy Panel](#9-hierarchy-panel)
10. [Inspector Panel](#10-inspector-panel)
11. [Asset Browser](#11-asset-browser)
12. [Timeline](#12-timeline)
13. [AI Workspace](#13-ai-workspace)
14. [Dashboard](#14-dashboard)
15. [Project Manager](#15-project-manager)
16. [Empty Editor](#16-empty-editor)
17. [Build & Publish](#17-build--publish)
18. [Settings](#18-settings)
19. [Design System](#19-design-system)
20. [Responsive Behavior](#20-responsive-behavior)
21. [Keyboard Shortcuts](#21-keyboard-shortcuts)
22. [Accessibility Guidelines](#22-accessibility-guidelines)

---

## 1. Introduction & Design Philosophy

### 1.1 What This Document Is

This is the **single authoritative specification** for every pixel of Aether Studio's user interface. Every screen, panel, component, color, spacing value, motion, and interaction state is defined here. If it is not in this document, it does not ship.

### 1.2 What This Document Is Not

- Not a technical architecture document (see the approved Architecture doc)
- Not a product spec (see product roadmap)
- Not a code-level API reference (see code docs)

### 1.3 Synthesis of the Three Approved Concepts

This specification **unifies** three approved UI concepts into one design system, drawing the strongest qualities from each:

| Concept | Contribution to Unified System |
|---|---|
| **Whimsy Forge** (Concept 1) | Teal accent as default, AI prompt bar at bottom, colored scene-tree icons, "Quick Spawn" panel pattern, pill-shaped hero CTAs, yellow accent for special section headers |
| **Next Wave** (Concept 2) | VS Code-inspired information density, tabbed inspector (Inspector/Assets/Terrain), Scene/Game/Visual Script viewport tabs, console with timestamps, color-coded axis labels, compact radii on controls |
| **Deep Void** (Concept 3) | Near-black background depth, mode selector system, floating pill transport controls, terminal-style kernel output, accordion inspector sections, orange accent reserved for Play/Record actions, dual accent system (primary + action) |

**Nothing was redesigned.** Every visual element in this specification traces directly to one of the three concepts. Where the concepts differed, the synthesis chose the stronger pattern and made it universal.

### 1.4 Design Principles

1. **Professional over playful.** Aether Studio is a tool for shipping games. The UI respects the user's time and attention. No bouncy animations, no decorative gradients, no novelty for novelty's sake.
2. **Dark-first, dark-best.** The default theme is dark. Light mode exists but is secondary. All design decisions are made for dark mode first, light mode second.
3. **Density is configurable.** Three density modes (Compact / Comfortable / Spacious) accommodate every workflow from Blender-power-user to Figma-casual.
4. **Color is semantic.** Components never use raw hex values. Every color is a semantic token (`surface`, `border`, `accent`, `text-muted`) that resolves differently per theme and accent.
5. **The viewport is sacred.** The 3D/2D viewport is the center of the experience. Panels exist to serve it, not compete with it. UI chrome should recede when the user is focused on the canvas.
6. **AI is a primary surface, not a feature.** The AI prompt bar is always reachable. AI actions surface as reviewable plans, not invisible edits.
7. **Keyboard-first.** Every operation has a keyboard shortcut. The mouse is for spatial manipulation; the keyboard is for everything else.
8. **State is always visible.** The user should never wonder "what mode am I in?" or "is this saved?". The UI always shows current state.

### 1.5 Target Users

The UI must serve three primary personas without compromising any of them:

- **Indie / hobbyist**: Needs AI assistance, templates, and approachable defaults. Served by the Spacious density, prominent AI surfaces, and template-driven onboarding.
- **Professional indie studio**: Needs density, keyboard control, multi-monitor layouts, and power-user features. Served by Compact density, full keybinding customization, and dockable panels.
- **Education / classroom**: Needs clarity, large touch targets, and guided workflows. Served by Spacious density, tooltips on every control, and step-by-step empty states.

---

## 2. Screen Inventory

### 2.1 Top-Level Routes

| Route | Screen | Purpose |
|---|---|---|
| `/` | Dashboard | Project list, templates, recent activity |
| `/editor/[projectId]` | Editor | The main editing environment |
| `/settings` | Settings (also modal) | User preferences, keybindings, appearance |
| `/account` | Account | Profile, billing, integrations (future) |
| `/learn` | Learn | Tutorials, docs, community (future) |

### 2.2 Modal / Overlay Screens

| Screen | Triggered By | Purpose |
|---|---|---|
| New Project Dialog | "New Project" button, Cmd/Ctrl+N | Create project from scratch or template |
| Open Project Dialog | "Open Project" button, Cmd/Ctrl+O | Open a `.aether` file from disk |
| Settings Dialog | "Settings" menu, Cmd/Ctrl+, | Quick access to common settings without leaving editor |
| Command Palette | Cmd/Ctrl+K | Search and execute any command |
| Build & Publish Dialog | "Publish" button | Configure and trigger exports |
| Asset Import Dialog | Drag-drop or "Import Asset" | Configure import options |
| AI Plan Review Dialog | AI generates a plan | Review and accept/reject AI-proposed changes |
| Keyboard Shortcut Editor | Settings → Keybindings | Customize any shortcut |
| About Dialog | Help → About | Version, credits, links |
| Confirm Dialog | Destructive actions | "Are you sure?" guardrails |

### 2.3 Editor Sub-Screens (Workspaces)

The Editor route contains multiple workspace presets, each a different arrangement of the same panels:

| Workspace | Layout | Purpose |
|---|---|---|
| **Editing** (default) | Hierarchy + Viewport + Inspector + Console | Building scenes, placing objects |
| **Animation** | Hierarchy + Viewport + Timeline (expanded) | Authoring animations |
| **AI Composition** | AI Assistant (expanded) + Viewport + Inspector | Prompt-driven scene building |
| **Visual Scripting** | Hierarchy + Node Graph + Inspector | Authoring visual scripts |
| **Build & Publish** | Build Targets + Settings Preview | Export configuration |
| **Custom** | User-defined | Saved layouts |

### 2.4 Full Screen Inventory (Count: 27 distinct screens)

**Dashboard surface (4):**
1. Dashboard — Empty state (first run)
2. Dashboard — With projects
3. Dashboard — With search filter active
4. New Project Dialog (modal overlay)

**Editor surface (12):**
5. Editor — Empty state (no scene yet)
6. Editor — Editing workspace (default)
7. Editor — Animation workspace
8. Editor — AI Composition workspace
9. Editor — Visual Scripting workspace
10. Editor — Build & Publish workspace
11. Editor — Play mode (game running)
12. Editor — Fullscreen viewport (panels hidden)
13. Editor — Floating panel (undocked)
14. Editor — Custom workspace (user-defined)
15. Editor — Multi-pane compare (two viewports side by side)
16. Editor — Cohabitation mode (other users present, cursors visible)

**Dialogs (8):**
17. Open Project Dialog
18. Settings Dialog
19. Command Palette
20. Build & Publish Dialog
21. Asset Import Dialog
22. AI Plan Review Dialog
23. Keyboard Shortcut Editor
24. About / Help Dialog

**Standalone (3):**
25. Settings page (full route)
26. Account page (future)
27. Learn / Docs page (future)

---

## 3. Navigation Flow

### 3.1 Top-Level Flow

```
[App Launch]
     │
     ▼
[Dashboard]
     │
     ├── Click "New Project" ──────────► [New Project Dialog]
     │                                        │
     │                                        ├─ Choose template ──► [Editor: Empty state]
     │                                        ├─ Blank project ────► [Editor: Empty state]
     │                                        └─ Cancel ───────────► [Dashboard]
     │
     ├── Click existing project card ──► [Editor: Last used workspace]
     │
     ├── Click "Open File" ────────────► [Open Project Dialog]
     │                                        │
     │                                        └─ Select .aether ──► [Editor]
     │
     ├── Cmd/Ctrl+K ───────────────────► [Command Palette]
     │
     └── Click user menu ──────────────► [Settings] / [Account] / [Sign out]
```

### 3.2 In-Editor Navigation

```
[Editor]
   │
   ├─ Workspace switcher (top bar) ──► Switches panel arrangement
   │      ├─ Editing
   │      ├─ Animation
   │      ├─ AI Composition
   │      ├─ Visual Scripting
   │      ├─ Build & Publish
   │      └─ Custom (saved layouts)
   │
   ├─ Top menu (File / Edit / View / Tools / AI / Help)
   │      ├─ File: New, Open, Save, Save As, Recent, Export
   │      ├─ Edit: Undo, Redo, Cut, Copy, Paste, Duplicate, Delete
   │      ├─ View: Workspace switch, Toggle panel, Toggle fullscreen, Zoom
   │      ├─ Tools: Move (W), Rotate (E), Scale (R), Select (Q)
   │      ├─ AI: Open AI panel, Generate game, Explain selection, Plan edit
   │      └─ Help: Keyboard shortcuts, Docs, About
   │
   ├─ Command Palette (Cmd/Ctrl+K) ──► Search any command
   │
   ├─ Play button ──► [Editor: Play mode] ── Stop ──► [Editor: Previous state]
   │
   ├─ Publish button ──► [Build & Publish Dialog] ── Close ──► [Editor]
   │
   └─ Back to dashboard (logo click or Cmd/Ctrl+Shift+H)
```

### 3.3 Panel-Level Navigation

Within the editor, panels are navigated via:
- **Click**: Focus panel (panel border highlights, keyboard shortcuts route to active panel)
- **Tab**: Cycle focus through visible panels
- **Cmd/Ctrl+1..8**: Jump directly to a numbered panel slot
- **Cmd/Ctrl+B**: Toggle left sidebar
- **Cmd/Ctrl+Alt+I**: Toggle Inspector
- **Cmd/Ctrl+Alt+H**: Toggle Hierarchy
- **Cmd/Ctrl+Alt+A**: Toggle Asset Browser
- **Cmd/Ctrl+Alt+T**: Toggle Timeline

### 3.4 Breadcrumb System

The editor's top bar shows a breadcrumb reflecting the current location:
```
Aether Studio › ProjectName › Editing Workspace › Scene: MainScene
```
Each segment is clickable for fast navigation up the hierarchy.

---

## 4. Workspace Layouts

### 4.1 Editing Workspace (Default)

The primary workspace. Synthesizes the 3-column IDE layout common to all three concepts.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (48px)                                                                    │
│  Logo | ProjectName | Workspace Tabs | Undo/Redo | Play | Save | Publish | User  │
├────┬─────────────┬──────────────────────────────────────┬──────────────────┬──────┤
│ L  │ HIERARCHY   │  VIEWPORT TAB BAR                     │  INSPECTOR       │      │
│ R  │             │  [Scene] [Game] [Visual Script]       │  [Inspector]     │      │
│ A  │  + Add      ├──────────────────────────────────────┤  [Assets]        │      │
│ I  │  ▼ Scene    │                                      │  [Terrain]       │      │
│ L  │    ▼ Lights │                                      │                  │      │
│    │    ▼ Player │         3D / 2D VIEWPORT             │  Transform       │      │
│ 48 │    ▼ World  │                                      │  Position X Y Z  │      │
│ px │             │                                      │  Rotation X Y Z  │      │
│    │             │                                      │  Scale    X Y Z  │      │
│    │             │                                      │                  │      │
│    │             │                                      │  Components      │      │
│    │             │                                      │  ▾ Rigidbody     │      │
│    │             │                                      │  ▾ Collider      │      │
│    │             │                                      │  ▾ Animator      │      │
│    │             │                                      │                  │      │
│    │             ├──────────────────────────────────────┤                  │      │
│    │             │  [Console] [Timeline] [AI Prompt]    │  + Add Component │      │
│    │             │  > Physics Engine Initialized        │                  │      │
├────┴─────────────┴──────────────────────────────────────┴──────────────────┴──────┤
│ STATUS BAR (28px)                                                                 │
│  Selected: Player | x:0 y:0 z:0 | Zoom: 100% | Snap: On | Grid: 1m | 60 FPS       │
└──────────────────────────────────────────────────────────────────┴──────────────────┘
```

**Dimensions:**
- Top bar: 48px fixed
- Left rail: 48px fixed
- Left panel (Hierarchy): 240–320px, default 280px, user-resizable
- Right panel (Inspector): 280–360px, default 320px, user-resizable
- Bottom panel (Console/Timeline): 120–360px, default 180px, user-resizable, collapsible
- Status bar: 28px fixed
- Viewport: fills remaining space

### 4.2 Animation Workspace

Maximizes timeline area while keeping viewport and inspector available.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (with "Animation" workspace tab highlighted)                              │
├────┬─────────────┬──────────────────────────────────────┬─────────────────────────┤
│ L  │ HIERARCHY   │  VIEWPORT (smaller, ~40% height)      │  INSPECTOR              │
│ R  │             │                                      │  (with Animator section  │
│ A  │             ├──────────────────────────────────────┤   expanded)              │
│ I  │             │  ANIMATION TIMELINE (~60% height)     │                         │
│ L  │             │  Track headers | Clips | Time ruler   │                         │
│    │             │  Playhead at frame 24/128             │                         │
├────┴─────────────┴──────────────────────────────────────┴─────────────────────────┤
│ STATUS BAR                                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.3 AI Composition Workspace

Makes the AI Assistant panel prominent. Inspired by Concept 1's bottom AI prompt bar and Concept 3's left-side AI input.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (with "AI Composition" workspace tab highlighted)                         │
├────┬──────────────────────┬──────────────────────────────┬─────────────────────────┤
│ L  │ AI ASSISTANT         │  VIEWPORT                    │  INSPECTOR              │
│ R  │                      │  (preview of AI changes)      │                        │
│ A  │ [Chat history]       │                              │                        │
│ I  │ User: "Add a health  │                              │                        │
│ L  │  bar above player"   │                              │                        │
│    │                      │                              │                        │
│    │ AI: "Plan ready.     │                              │                        │
│    │  Review →"           │                              │                        │
│    │                      │                              │                        │
│    │ ┌──────────────────┐ │                              │                        │
│    │ │ Prompt input     │ │                              │                        │
│    │ │ "Describe what   │ │                              │                        │
│    │ │ you want..."     │ │                              │                        │
│    │ └──────────────────┘ │                              │                        │
│    │ [Generate] [Plan]    │                              │                        │
├────┴──────────────────────┴──────────────────────────────┴─────────────────────────┤
│ STATUS BAR                                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Visual Scripting Workspace

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (with "Visual Scripting" workspace tab highlighted)                       │
├────┬─────────────┬──────────────────────────────────────────────────┬──────────────┤
│ L  │ HIERARCHY   │  NODE GRAPH CANVAS                              │  INSPECTOR   │
│ R  │             │  (for selected node's properties)                │              │
│ A  │             │                                                 │              │
│ I  │             │  [Event: On Start] ──► [Branch] ──► [Print]     │              │
│ L  │             │                     └► [Spawn]                   │              │
│    │             │                                                 │              │
│    │             │  Toolbar: [Add Node] [Variables] [Functions]    │              │
├────┴─────────────┴──────────────────────────────────────────────────┴──────────────┤
│ STATUS BAR                                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.5 Build & Publish Workspace

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (with "Build & Publish" workspace tab highlighted)                        │
├────┬──────────────────────────────────────┬────────────────────────────────────────┤
│ L  │ BUILD TARGETS                        │  BUILD SETTINGS                        │
│ R  │                                      │                                        │
│ A  │ ☑ Web (HTML5)                       │  Target: Web                           │
│ I  │ ☑ Windows (.exe)                    │  Optimization: Balanced                │
│ L  │ ☑ macOS (.app)                      │  Compression: Brotli                   │
│    │ ☑ Linux (.AppImage)                 │  Include debug symbols: No             │
│    │ ☐ Android (.apk)                    │                                        │
│    │ ☐ iOS (.ipa)                        │  Estimated size: 12.4 MB               │
│    │                                      │  Build time: ~45 sec                   │
│    │ [Build Selected]                    │                                        │
│    │                                      │  [Build] [Publish to Cloud]            │
├────┴──────────────────────────────────────┴────────────────────────────────────────┤
│ BUILD OUTPUT (console showing build progress)                                     │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.6 Play Mode (Runtime Preview)

When Play is clicked, the viewport expands to fill the editor area. Panels dim but stay visible for debugging.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (highlighted "PLAY MODE" indicator in orange)                             │
├────┬─────────────────────────────────────────────────────────────────────────────┤
│ L  │                                                                              │
│ R  │                          GAME RUNTIME (fullscreen viewport)                 │
│ A  │                                                                              │
│ I  │                          [● REC]  [⏸ Pause]  [⏹ Stop]                       │
│ L  │                                                                              │
│    │                          FPS: 60  | Mem: 124MB  | Draw calls: 142           │
├────┴─────────────────────────────────────────────────────────────────────────────┤
│ STATUS BAR (orange accent)                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.7 Workspace Persistence

- Active workspace is remembered per project (different projects can use different workspaces)
- Custom layouts can be saved with a name (e.g., "My Streaming Layout")
- Built-in workspaces can be reset to defaults via right-click → "Reset to Default"
- Layout state is included in the `.aether` file when saved

---

## 5. Panel System

### 5.1 Panel Anatomy

Every panel shares the same structural anatomy:

```
┌─────────────────────────────────────────┐
│ Panel Header (32px)                     │  ← Title, optional tabs, actions
│ [Icon] TITLE              [⋮] [×]       │
├─────────────────────────────────────────┤
│ Optional Tab Bar (28px, if multi-tab)   │
│ [Tab1] [Tab2] [Tab3]                    │
├─────────────────────────────────────────┤
│                                         │
│ Panel Content                           │  ← Scrollable, padding 12px
│                                         │
│                                         │
├─────────────────────────────────────────┤
│ Optional Footer (24px, if needed)       │  ← Status, action buttons
└─────────────────────────────────────────┘
```

**Header behavior:**
- Title: Uppercase, 11px, 600 weight, letter-spacing +0.08em, muted color
- Optional icon: 14px, muted color
- Action menu (⋮): Right-click anywhere in panel also opens this
- Close button (×): Only on docked panels; hidden on pinned panels
- Drag handle: Entire header is draggable for docking
- Double-click header: Maximizes panel to fill editor area

### 5.2 Panel States

| State | Visual | Trigger |
|---|---|---|
| **Default** | Standard appearance | Normal |
| **Active/Focused** | 1px accent-colored top border | Click anywhere in panel |
| **Hover (header)** | Header bg lightens | Mouse over header |
| **Dragging** | 50% opacity, drop zones highlight | Dragging header |
| **Docked** | Square corners, 1px border | Default position |
| **Floating** | 8px radius, elevated shadow | Undocked |
| **Tabbed** | Tab strip replaces header | Multiple panels in same slot |
| **Collapsed** | Only header visible, content hidden | Click collapse chevron |
| **Loading** | Skeleton shimmer in content area | Async data load |
| **Error** | Red-tinted bg, error message | Render/data error |

### 5.3 Panel Types

| Panel | Default Location | Default Size | Min Size | Resizable |
|---|---|---|---|---|
| Hierarchy | Left | 280px wide | 200px | Width |
| Inspector | Right | 320px wide | 240px | Width |
| Viewport | Center | Fills | 320×240 | Both |
| Asset Browser | Bottom (tab) | 180px tall | 120px | Height |
| Console | Bottom (tab) | 180px tall | 120px | Height |
| Animation Timeline | Bottom (expanded) | 280px tall | 160px | Height |
| AI Assistant | Left (alt workspace) | 320px wide | 240px | Width |
| Visual Script | Center (alt workspace) | Fills | 480×320 | Both |
| Build Targets | Left (alt workspace) | 280px wide | 200px | Width |
| Build Output | Bottom (alt workspace) | 180px tall | 120px | Height |
| Settings | Modal overlay | 720×540 | 480×360 | Both |

### 5.4 Tab Stacking

Multiple panels can occupy the same slot as tabs. Tab bar appears below the panel header:

```
┌─────────────────────────────────────────┐
│ [📊] BOTTOM PANEL              [⋮] [×]  │
├─────────────────────────────────────────┤
│ [Console] [Timeline] [AI Prompt] [+]    │  ← Tab strip
├─────────────────────────────────────────┤
│ > Physics Engine Initialized            │  ← Active tab content
│ > Asset cache loaded (247 files)        │
└─────────────────────────────────────────┘
```

- Active tab: Accent-colored underline (2px) at bottom of tab
- Inactive tab: Muted text, no underline
- Hover: Slight background highlight
- Middle-click: Close tab
- Drag tab out: Floats panel
- Drag tab onto another slot: Moves panel to that slot
- `[+]` button: Opens panel picker to add another tab

### 5.5 Panel Resize Behavior

- Resize handles: 1px line between panels, expands to 4px hit area on hover
- Cursor changes to resize cursor on hover (`col-resize`, `row-resize`)
- Min sizes enforced (see table in 5.3)
- Resize is live (panels reflow continuously during drag, no preview)
- Double-click resize handle: Resets to default size
- Shift+drag: Snap to grid (8px increments)

---

## 6. Docking Behavior

### 6.1 Dock Zones

When dragging a panel header, the editor displays drop zones in the target panel:

```
┌─────────────────────────────────────────┐
│                  ┌──┐                   │
│      ┌─────┐    │ T │    ┌─────┐         │
│      │  L  │    │ O │    │  R  │         │
│      │     │    │ P │    │     │         │
│      └─────┘    └──┘    └─────┘         │
│                  ┌──┐                   │
│                  │ B │                   │
│                  └──┘                   │
│              ┌─────────┐                │
│              │ CENTER  │                │
│              │  (tab)  │                │
│              └─────────┘                │
└─────────────────────────────────────────┘
```

| Zone | Action | Visual |
|---|---|---|
| **T** (Top) | Splits target vertically, panel takes top half | Blue overlay top 50% |
| **B** (Bottom) | Splits target vertically, panel takes bottom half | Blue overlay bottom 50% |
| **L** (Left) | Splits target horizontally, panel takes left half | Blue overlay left 50% |
| **R** (Right) | Splits target horizontally, panel takes right half | Blue overlay right 50% |
| **CENTER** | Adds panel as tab in target | Blue overlay entire target |
| **Outside editor** | Floats panel | No overlay, panel released |

### 6.2 Floating Panels

- Floating panels can be moved anywhere on screen
- Title bar shows panel name + close + restore-to-dock button
- Always-on-top by default; can be toggled
- Snaps to screen edges when within 16px
- Multiple floating panels can be tabbed together (drag one onto another)
- Position persists per workspace

### 6.3 Layout Serialization

Workspace layouts serialize to a tree structure (MosaicNode):

```typescript
type LayoutNode =
  | { type: 'leaf'; panelId: PanelId; tabs?: PanelId[] }
  | { type: 'split'; direction: 'horizontal' | 'vertical'; ratio: number; first: LayoutNode; second: LayoutNode }
```

This serializes to JSON, included in `.aether` file, restored on project open.

### 6.4 Layout Reset

- Right-click on any panel header → "Reset Layout" → resets current workspace to default
- Settings → Workspaces → Manage → Reset All → resets all workspaces
- "Reset Layout" requires confirmation (destructive)

### 6.5 Multi-Monitor Support

- Floating panels can be dragged to other monitors
- Each monitor gets its own "root" for floating panels
- Main editor stays on primary monitor
- Future: Tauri desktop app supports multiple native windows (one per floating panel cluster)

---

## 7. Toolbar Design

### 7.1 Top Bar (Global Toolbar)

The top bar is 48px tall and contains:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ [≡] [Logo] ProjectName        [Editing|Anim|AI|VS|Build]   [⤺][⤻]  [▶ Play] [💾 Save] [↑ Publish]  [⚙] [👤] │
└──────────────────────────────────────────────────────────────────────────────────┘
   40px  28px   ~180px          ~360px (workspace tabs)         ~40px   ~120px (primary actions)        ~80px
```

**Sections (left to right):**
1. **App menu** (≡): Hamburger menu → File, Edit, View, Tools, AI, Help (text-based menu, like Blender)
2. **Logo**: 24px Aether logo, clickable → returns to dashboard
3. **Project name**: Editable inline, click to rename
4. **Workspace tabs**: Pill-style tabs for switching workspaces (see §4)
5. **Undo/Redo**: Icon buttons, disabled when no action available
6. **Primary actions**:
   - **Play**: Pill-shaped, accent-color filled, white play icon + "Play" text. When playing: orange filled, "Stop" text + square icon
   - **Save**: Ghost button with disk icon. Shows dot indicator when unsaved changes exist
   - **Publish**: Ghost button with upload icon
7. **Settings** (⚙): Gear icon → opens settings dialog
8. **User menu** (👤): Avatar → account, sign out

### 7.2 Viewport Toolbar

Inside the viewport panel, a secondary toolbar sits at the top:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ [Scene] [Game] [Visual Script]   |   [◀] [▶] [■]   |   [Move|Rotate|Scale]   |   [2D/3D] [Grid] [Snap]   |   [Layout▼]  │
└──────────────────────────────────────────────────────────────────────────────────┘
       Tabs (left)         Transport      Transform tools         View toggles         Layout (right)
```

**Sections:**
1. **View tabs**: Scene (editor view), Game (runtime camera view), Visual Script (node graph)
2. **Transport**: Step backward, Play/Pause, Step forward (only enabled in Play mode or animation scrubbing)
3. **Transform tools**: Move (W), Rotate (E), Scale (R) — segmented control, only one active
4. **View toggles**:
   - 2D/3D toggle: Switches viewport mode
   - Grid toggle: Shows/hides infinite grid
   - Snap toggle: Enables grid snapping
5. **Layout menu**: Save current view as preset, load preset views (Front, Top, Side, Perspective, Iso)

### 7.3 Sidebar Toolbar (Left Rail)

48px wide vertical strip of icon buttons for primary navigation/tools:

```
┌────┐
│ 🏠 │  Home / Dashboard
├────┤
│ 📁 │  Project Files
├────┤
│ 🎮 │  Scene Hierarchy (active)
├────┤
│ 📦 │  Asset Browser
├────┤
│ ⚡ │  AI Assistant
├────┤
│ 🎬 │  Animation
├────┤
│ 🧩 │  Visual Scripting
├────┤
│ 🔧 │  Build & Publish
├────┤
│ ⚙ │  Settings
├────┤
│    │  (spacer)
├────┤
│ ❓ │  Help
├────┤
│ 👤 │  Account
└────┘
```

- Active tool: Accent-colored left border (2px) + accent-tinted background
- Hover: Background lightens, tooltip appears after 500ms
- Tooltip: Shows tool name + keyboard shortcut (e.g., "Scene Hierarchy (Ctrl+Alt+H)")
- Icon size: 20px, line-style, 1.5px stroke

### 7.4 Status Bar

28px tall, bottom of editor:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ Selected: Player │ x:0.0 y:1.5 z:0.0 │ Zoom: 100% │ Snap: On (0.25m) │ Grid: 1m │ 60 FPS │ 12.4 MB │
└──────────────────────────────────────────────────────────────────────────────────┘
   Context info      Transform readout     View state            Performance
```

- Click any segment to open relevant settings (e.g., click "Snap: On" → snap settings popover)
- Right side shows performance: FPS (color-coded: green ≥55, yellow 30-55, red <30), memory, draw calls
- During Play mode: status bar accent turns orange

---

## 8. Sidebar Design

### 8.1 Left Rail (Mode Selector)

The 48px-wide left rail serves as the primary navigation dock. Inspired by Concept 3's mode selector and Concept 1's vertical icon dock.

- Always visible (cannot be hidden)
- Active tool indicated by 2px accent-colored left border
- Tooltips on hover (500ms delay) showing name + shortcut
- Section dividers between functional groups:
  - Group 1: Navigation (Home, Files)
  - Group 2: Editing tools (Hierarchy, Assets, AI, Animation, VS, Build)
  - Group 3: System (Settings, Help, Account)
- Bottom: avatar with online status dot

### 8.2 Left Panel (Hierarchy / AI / Mode-Dependent)

The panel to the right of the left rail changes content based on the active workspace:

| Workspace | Left Panel Content |
|---|---|
| Editing | Scene Hierarchy (always) |
| Animation | Scene Hierarchy + Animator layers (tabs) |
| AI Composition | AI Assistant (chat history + prompt input) |
| Visual Scripting | Scene Hierarchy + Variables/Functions (tabs) |
| Build & Publish | Build Targets list |

The left panel is collapsible via Cmd/Ctrl+B.

### 8.3 Right Panel (Inspector)

Always present on the right side unless explicitly hidden. Context-sensitive to current selection. See §10 for full spec.

### 8.4 Bottom Panel (Tabs)

Multi-tab area below the viewport. Default tabs:
- Console (with timestamps, log levels)
- Animation Timeline (expanded in Animation workspace)
- AI Prompt (quick-access AI input without opening full AI panel)
- Build Output (only during/after build)

The bottom panel is collapsible via Cmd/Ctrl+J.

---

## 9. Hierarchy Panel

The Scene Hierarchy panel shows the tree of nodes in the current scene. Inspired by all three concepts.

### 9.1 Anatomy

```
┌─────────────────────────────────────────┐
│ [🌳] SCENE HIERARCHY         [+] [⋮]    │  Header
├─────────────────────────────────────────┤
│ [+ Add Node]            [🔍 Search]     │  Quick actions
├─────────────────────────────────────────┤
│ ▼ Scene: MainScene                      │  Root
│   ▼ 🌐 World                            │  Folder
│     ▶ 🏠 Terrain                        │  Collapsed
│     ▼ 🚗 Vehicles                       │  Folder expanded
│       • 🚙 PlayerCar           [👁] [🔒]│  Node
│       • 🏍 EnemyBike           [👁] [🔒]│  Node
│   ▼ 💡 Lights                           │
│     • ☀️ Sunlight              [👁]     │  Selected (highlighted)
│     • 💡 Lamp                   [👁]    │
│   ▼ 🎮 Player                           │
│     • 📷 Camera                         │
│     • 🎮 Controller                     │
├─────────────────────────────────────────┤
│ 3 selected · 14 total                   │  Footer
└─────────────────────────────────────────┘
```

### 9.2 Tree Item Anatomy

Each tree item is 28px tall (Comfortable density) and contains:

```
[▶/▼] [Icon] [Name]                    [👁] [🔒] [⋯]
 4px    16px   flex                     visibility lock menu
```

- **Expand/caret** (▶/▼): 12px chevron. ▶ = collapsed, ▼ = expanded. Hidden for leaf nodes (indentation only).
- **Icon**: 16px, colored by node type (see §9.4)
- **Name**: 13px, primary text color. Editable on double-click.
- **Visibility toggle** (👁): Hidden by default, appears on hover or when node is hidden (slash through icon)
- **Lock toggle** (🔒): Hidden by default, appears on hover or when node is locked
- **Menu** (⋯): Right-click also opens this menu

### 9.3 Selection States

| State | Visual |
|---|---|
| **Default** | Transparent background |
| **Hover** | Slight background highlight (`surface-elevated`) |
| **Selected** | Accent-tinted background, accent left border (2px) |
| **Multi-selected** | Same as selected, lighter tint |
| **Drop target** | Blue line at insertion point |
| **Dragging** | 50% opacity, drag preview follows cursor |

### 9.4 Node Type Icons & Colors

Each node type has a fixed icon and accent color (visible at 100% saturation in the icon, tinting the row only on selection):

| Node Type | Icon | Color | Hex |
|---|---|---|---|
| Folder/Group | 📁 | Muted gray | `#8A8A95` |
| Mesh/3D Object | 📦 | Blue | `#4488FF` |
| Sprite/2D Object | ▭ | Green | `#22C55E` |
| Light | 💡 | Yellow/Amber | `#FACC15` |
| Camera | 📷 | Purple | `#9B59B6` |
| Player/Character | 🎮 | Teal (accent) | `#00D2A0` |
| Vehicle | 🚗 | Orange | `#FF8C42` |
| Trigger/Zone | ⚡ | Pink | `#EC4899` |
| Particle System | ✨ | Cyan | `#06B6D4` |
| Audio Source | 🔊 | Lime | `#84CC16` |
| UI Element | 🖼 | Indigo | `#6366F1` |
| Script Component | 🧩 | Slate | `#64748B` |

### 9.5 Interactions

- **Click**: Select node (replaces previous selection)
- **Shift+Click**: Range select
- **Cmd/Ctrl+Click**: Toggle individual node in selection
- **Double-click name**: Rename
- **Double-click icon**: Frame node in viewport (focus camera on it)
- **Drag node**: Reorder within tree, drop onto another node to parent
- **Right-click**: Context menu (Rename, Duplicate, Delete, Group, Ungroup, Create Prefab, etc.)
- **F2**: Rename selected
- **Delete**: Delete selected (with confirmation if non-empty group)
- **Cmd/Ctrl+D**: Duplicate
- **Cmd/Ctrl+G**: Group selection into new folder

### 9.6 Context Menu

Right-click anywhere in the hierarchy panel:

```
[+] Add Node               ▶
    ├── Empty Group
    ├── 3D Mesh
    ├── 2D Sprite
    ├── Light
    ├── Camera
    ├── Player
    ├── Audio Source
    └── From Prefab...
[📋 Paste]
─────────────────
[✏️ Rename]                F2
[📋 Duplicate]             Ctrl+D
[📋 Copy]                  Ctrl+C
[🗑 Delete]                Del
─────────────────
[📦 Group Selection]       Ctrl+G
[📤 Ungroup]
[🔗 Create Prefab]
─────────────────
[👁 Show All Hidden]
[🔒 Unlock All]
[🔍 Find Dependencies]
```

### 9.7 Search

Search bar filters tree to matching nodes. Match highlighting (yellow background on matched text). Search supports:
- Name contains
- Type filter (`type:light`, `type:camera`)
- Tag filter (`tag:enemy`)

### 9.8 Empty State

When scene has no nodes:

```
┌─────────────────────────────────────────┐
│ [🌳] SCENE HIERARCHY         [+] [⋮]    │
├─────────────────────────────────────────┤
│                                         │
│            [🌿 illustration]            │
│                                         │
│         Your scene is empty             │
│                                         │
│   Add your first node to get started.   │
│                                         │
│         [+ Add Node]                    │
│       [or ask AI to build a scene]      │
│                                         │
└─────────────────────────────────────────┘
```

---

## 10. Inspector Panel

The Inspector shows properties of the currently selected node(s). Synthesizes Concept 2's tabbed inspector with Concept 3's accordion sections and Concept 1's colored axis labels.

### 10.1 Anatomy

```
┌─────────────────────────────────────────┐
│ [🔧] INSPECTOR  [Inspector|Assets|Terrain] [⋮]│
├─────────────────────────────────────────┤
│ [☑] PlayerCar                  [⋯]      │  Target header
│    🚗 Mesh · 3 components               │
├─────────────────────────────────────────┤
│ ▼ 🎯 Transform                          │  Section (expanded)
│   Position    X [0.00] Y [1.50] Z [0.00]│
│   Rotation    X [0°]   Y [0°]   Z [0°]  │
│   Scale       X [1.00] Y [1.00] Z [1.00]│
│   [ Reset ]                              │
├─────────────────────────────────────────┤
│ ▼ 🎨 Appearance                         │  Section (expanded)
│   Material      [Standard] ▼            │
│   Color         [■ #FF8C42] [⌬]         │
│   Texture       [Browse...]             │
│   Emission      [■ #000000]             │
├─────────────────────────────────────────┤
│ ▾ 🧱 Rigidbody                           │  Component (expanded)
│   Mass          [10.0]                  │
│   Friction      [▬▬●▬▬▬] 0.3           │
│   Restitution   [▬●▬▬▬▬] 0.2           │
│   ☑ Use Gravity                          │
│   ☐ Is Kinematic                         │
│                                  [🗑]    │  Remove component
├─────────────────────────────────────────┤
│ ▶ 📦 Collider (Box)                     │  Component (collapsed)
├─────────────────────────────────────────┤
│ ▶ 🎬 Animator                           │  Component (collapsed)
├─────────────────────────────────────────┤
│       [+ Add Component]                 │
└─────────────────────────────────────────┘
```

### 10.2 Target Header

Top of inspector shows the selected node:
- Checkbox (left): Enable/disable node
- Node name (editable inline)
- Node type icon
- Node type label + component count
- Menu (⋯): Copy, Paste, Reset, components submenu

**Multi-selection behavior:**
- 2 nodes selected: Shows "2 nodes selected" + properties that match in both (with "Mixed" indicator for differing values)
- 3+ nodes selected: Same as above but warns about batch editing
- 0 nodes selected: Empty state with "Select a node to inspect" message

### 10.3 Section Anatomy (Accordion)

Every section follows the same structure:

```
▼ [Icon] SECTION TITLE              [⋯]    ← Click to expand/collapse
─────────────────────────────────────────
  Field: Label    [Control]                ← Field rows
  Field: Label    [Control]
  ...
```

- **Section header**: 32px tall, hover lightens bg, click toggles expand/collapse
- **Icon**: 14px, type-specific
- **Title**: 12px, 600 weight, sentence case
- **Menu** (⋯): Reset to default, copy/paste values, remove section
- **Expanded content**: 12px padding, 8px gap between fields
- **Collapsed content**: Hidden

### 10.4 Field Types

| Field Type | Control | Example Use |
|---|---|---|
| **Vector3** | Three labeled inputs (X/Y/Z, color-coded) | Position, Rotation, Scale |
| **Vector2** | Two labeled inputs | 2D position, UV |
| **Float** | Number input with optional slider | Mass, friction |
| **Integer** | Number input | Layer index |
| **String** | Text input | Name, tag |
| **Boolean** | Checkbox or toggle | Use gravity |
| **Enum** | Dropdown | Collider type |
| **Color** | Color swatch + hex input + picker | Material color |
| **Asset ref** | Browse button + thumbnail | Texture, mesh |
| **Curve** | Inline mini graph + edit button | Animation curve |
| **Tag/Flags** | Multi-select chips | Tags, layers |
| **GameObject ref** | Drag-drop target + name | Parent, target |

### 10.5 Vector3 Field (Special)

The Vector3 field is the most-used control in the inspector. Inspired by Concept 1's colored axis labels (industry standard):

```
Position    X [0.00]  Y [1.50]  Z [0.00]
            ^red      ^green    ^blue
```

- Axis labels are color-coded: X = red (#EF4444), Y = green (#22C55E), Z = blue (#3B82F6)
- Click label to reset that axis to 0
- Drag label horizontally to scrub value (no need to click into input)
- Input is monospace, right-aligned
- Tab cycles X → Y → Z → next field
- Shift+drag in viewport gizmo updates these values in real-time

### 10.6 Slider Field

For float fields with a known range:

```
Friction    [▬▬▬●▬▬▬▬▬] 0.30
            ^^^^^^^^^^^^ 80px wide
```

- Slider track: 2px tall, muted color
- Filled portion: Accent color
- Thumb: 12px circle, white, accent border on focus
- Value display: Right-aligned, 13px, monospace
- Drag thumb: Live updates
- Click track: Jumps to position
- Double-click value: Type exact value

### 10.7 Color Field

```
Emission    [■ #FF8C42] [⌬]
            ^^^^^^^^^^^ swatch + hex
                        ^^^ eyedropper (click to pick from canvas)
```

- Swatch: 24x24, 4px radius, shows current color
- Hex input: 13px monospace, accepts 3/6/8 digit hex
- Eyedropper: Click to enter picking mode (cursor becomes crosshair, click anywhere on screen to sample)
- Click swatch: Opens color picker popover (HSV square + hue slider + alpha)

### 10.8 Component Section

Components are special sections that can be added/removed:

- **Header**: Same as regular section, but with a trash icon on the right
- **Add Component button**: Bottom of inspector, opens component picker dropdown
- **Remove component**: Click trash icon → confirmation dialog (destructive)
- **Reorder**: Drag component header up/down to reorder (affects execution order)
- **Component picker**: Searchable list grouped by category (Rendering, Physics, Logic, Audio, AI, etc.)

### 10.9 Tabs

The Inspector panel has three tabs at the top:

| Tab | Content |
|---|---|
| **Inspector** | Properties of selected node (default) |
| **Assets** | Asset Browser mini-view (see §11) |
| **Terrain** | Terrain editing tools (when terrain node selected) |

Tabs are 28px tall, inactive tab text is muted, active tab has accent-colored underline.

### 10.10 Empty State

When nothing is selected:

```
┌─────────────────────────────────────────┐
│ [🔧] INSPECTOR  [Inspector|Assets|Terrain]│
├─────────────────────────────────────────┤
│                                         │
│           [🔍 illustration]             │
│                                         │
│         Nothing selected                │
│                                         │
│   Select a node in the hierarchy or     │
│   viewport to edit its properties.      │
│                                         │
│         [Browse Assets Instead]         │
│                                         │
└─────────────────────────────────────────┘
```

---

## 11. Asset Browser

### 11.1 Anatomy

The Asset Browser can appear as:
- A bottom panel tab (default in Editing workspace)
- A right panel tab (alternative placement)
- A modal overlay (when picking an asset for a field)
- A standalone floating window

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ [📦] ASSET BROWSER                                                    [⋮] [×]    │
├──────────────────────────────────────────────────────────────────────────────────┤
│ [📁 All] [🖼 Textures] [📐 Meshes] [🔊 Audio] [🎬 Anim] [📜 Scripts] [🏷 Other]   │
├──────────────────────────────────────────────────────────────────────────────────┤
│ Path: Project / Textures / Environment /                                          │
│ [⬆ Up] [+ New Folder] [📥 Import] [🔍 Search: ___________] [⊞ List] [▦ Grid]   │
├──────────────────────────────────────────────────────────────────────────────────┤
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                            │
│ │      │ │      │ │      │ │      │ │      │ │      │                            │
│ │ 📁   │ │ 🖼    │ │ 🖼    │ │ 🖼    │ │ 🖼    │ │ 🖼    │                            │
│ │      │ │      │ │      │ │      │ │      │ │      │                            │
│ │Environ│ │Sky.png│ │Grass │ │Rock  │ │Water │ │Sand  │                            │
│ │      │ │ 2.1MB │ │ 0.8MB│ │ 1.2MB│ │ 1.5MB│ │ 0.6MB│                            │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘                            │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                            │
│ │ 🖼    │ │ 🖼    │ │ 🖼    │ │ 📐   │ │ 📐   │ │ 🔊   │                            │
│ │Bark  │ │Leaves │ │Dirt  │ │Cube  │ │Sphere│ │BGM   │                            │
│ │ 1.1MB│ │ 1.4MB│ │ 0.7MB│ │ 12KB │ │ 18KB │ │ 3.2MB│                            │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘                            │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 12 items · 14.2 MB · Sort: Name ▼                                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 11.2 Filter Tabs

Top-level asset type filters:

| Tab | Filter |
|---|---|
| **All** | All asset types |
| **Textures** | PNG, JPG, WebP, Basis, KTX2 |
| **Meshes** | glTF, OBJ, FBX |
| **Audio** | WAV, MP3, OGG, Opus |
| **Animations** | Animation clips |
| **Scripts** | Visual scripts, TS components |
| **Materials** | Material assets |
| **Prefabs** | Prefab assets |
| **Other** | Fonts, data files, anything else |

### 11.3 View Modes

Two view modes, toggle in toolbar:

**Grid mode (default)**:
- Tiles 96x96px (Comfortable density)
- Thumbnail fills top 64px
- Filename below in 12px
- File size below filename in 11px, muted
- 8px gap between tiles
- 4px corner radius on tiles
- Selected tile: accent-colored border (2px)

**List mode**:
- Rows 28px tall (Comfortable density)
- 16px icon on left
- Filename (flex)
- Type label (muted, 100px)
- Size (right-aligned, 80px, monospace)
- Modified date (right-aligned, 120px)
- Selected row: accent-tinted background

### 11.4 Asset Card (Grid Mode)

```
┌────────────────┐
│                │
│   [Thumbnail]  │  ← 64px tall, object-fit: cover
│                │
├────────────────┤
│ Sky_Day.png    │  ← 12px, single line, ellipsis on overflow
│ 2.1 MB · PNG   │  ← 11px, muted
└────────────────┘
96px wide, 96px tall, 4px radius
```

States:
- **Default**: Surface background
- **Hover**: Border lightens, slight elevation
- **Selected**: Accent-colored border (2px), accent-tinted background
- **Dragging**: 50% opacity, drag preview follows cursor
- **Loading thumbnail**: Skeleton shimmer
- **Error**: Red-tinted background, error icon

### 11.5 Folder Navigation

- Breadcrumb at top: `Project / Textures / Environment /`
- Each segment clickable
- Up button (⬆) navigates one level up
- Folders appear as tiles in grid view, mixed with assets
- Double-click folder to enter
- Drag assets into folders to organize

### 11.6 Import

Multiple ways to import assets:
- **Drag-drop** from OS file manager onto asset browser
- **Import button** in toolbar → file picker dialog
- **AI generation** (in AI workspace) → asset added to current folder
- **Paste** from clipboard (for images)

Import options dialog (per file):
```
┌─────────────────────────────────────────┐
│ Import: hero_character.png              │
├─────────────────────────────────────────┤
│ Type: [Sprite] ▼                        │
│ Destination: Project / Textures / Hero  │
│                                         │
│ ☑ Generate mipmaps                      │
│ ☑ Compress (Basis Universal)            │
│ ☑ Create normal map from height         │
│ ☐ Import as sprite sheet (8x4 frames)   │
│                                         │
│ Pixels per unit: [32]                   │
│                                         │
│              [Cancel] [Import]          │
└─────────────────────────────────────────┘
```

### 11.7 Asset Context Menu

Right-click on asset:

```
[📋 Open]                  Double-click
[📋 Place in Scene]        Drag to viewport
[📋 Edit]                  ▶
    ├── Edit Texture...
    ├── Edit Mesh...
    └── Edit Material...
[📋 Rename]                F2
[📋 Duplicate]             Ctrl+D
[📋 Copy Reference Path]   Ctrl+Shift+C
[📋 Find Dependencies]     Shows where used
[📋 Reimport]
[📋 Export]
─────────────────
[🗑 Delete]                Del
```

### 11.8 Asset Picker (Modal)

When the user clicks a "Browse" button on an asset reference field, a compact modal opens:

```
┌─────────────────────────────────────────┐
│ Select Asset                       [×]  │
├─────────────────────────────────────────┤
│ [🔍 Search assets...]                   │
│ [📁 All] [🖼 Tex] [📐 Mesh] [🔊 Audio]  │
├─────────────────────────────────────────┤
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│ │      │ │      │ │      │ │      │    │
│ │ 🖼    │ │ 🖼    │ │ 🖼    │ │ 🖼    │    │
│ │      │ │      │ │      │ │      │    │
│ │Sky   │ │Grass │ │Rock  │ │Water │    │
│ └──────┘ └──────┘ └──────┘ └──────┘    │
├─────────────────────────────────────────┤
│ Selected: Sky_Day.png                   │
│                [Cancel] [Select]        │
└─────────────────────────────────────────┘
```

### 11.9 Empty State

```
┌─────────────────────────────────────────┐
│              [📦 illustration]           │
│                                         │
│           No assets yet                 │
│                                         │
│   Drag files here to import, or use     │
│   the Import button above. You can      │
│   also ask AI to generate assets.       │
│                                         │
│           [📥 Import Asset]             │
│         [✨ Generate with AI]           │
│                                         │
└─────────────────────────────────────────┘
```

---

## 12. Timeline

The Animation Timeline panel. Synthesizes Concept 1's frame counter overlay with Concept 2's tab structure.

### 12.1 Anatomy

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ [🎬] ANIMATION TIMELINE                                              [⋮] [×]      │
├──────────────────────────────────────────────────────────────────────────────────┤
│ Clip: [Player_Walk] ▼          Duration: 128 frames (2.13s @ 60fps)               │
│ [◀◀] [◀] [▶] [▶▶] [⏺ Record]   Frame: [24] / 128    Speed: [1.0x] ▼              │
├──────────────────────────┬───────────────────────────────────────────────────────┤
│ TRACKS                   │ TIME RULER                                             │
│                          │ 0    16   32   48   64   80   96  112  128             │
├──────────────────────────┼───────────────────────────────────────────────────────┤
│ ▼ PlayerCar              │      ┌──────────────────────┐                          │
│   • Position          [●]│  ●──────────────────────────                          │
│   • Rotation          [●]│       ┌─────┐    ┌─────┐                              │
│   • Scale             [ ]│                                                        │
├──────────────────────────┼───────────────────────────────────────────────────────┤
│ ▼ PlayerCar / Wheels     │                                                        │
│   • Rotation             │       ┌─────────────────────┐                          │
│                          │                                                        │
├──────────────────────────┼───────────────────────────────────────────────────────┤
│ + Add Track              │                                                        │
└──────────────────────────┴───────────────────────────────────────────────────────┘
```

### 12.2 Transport Bar

Top of timeline:
- **Clip selector**: Dropdown of all animation clips in project
- **Duration**: Frame count + time at current FPS
- **Transport**: Skip to start, step back, play/pause, step forward
- **Record** (⏺): Toggle keyframe recording mode (orange when active)
- **Frame counter**: Current frame / total, editable to scrub
- **Speed**: Playback speed multiplier (0.25x to 4x)

### 12.3 Track List (Left)

Tree of tracks, similar to Hierarchy panel:
- Each animatable node has a track group (expandable)
- Properties under each node have individual tracks (Position, Rotation, Scale, etc.)
- Toggle button (●) on each track: enable/disable keyframing for that property
- Drag tracks to reorder
- Right-click track: Mute, Solo, Delete, Bake

### 12.4 Time Ruler (Right)

Horizontal scrollable area showing:
- **Time markers**: Frame numbers at top, time at bottom (toggle)
- **Playhead**: Vertical accent-colored line, draggable to scrub
- **Keyframes**: Diamond shapes on each track at keyframe positions
- **Clips**: Rectangular blocks representing animation clips
- **Selection**: Click keyframe to select, drag to move, Shift+click for multi-select

### 12.5 Keyframe Interactions

- **Click**: Select keyframe
- **Shift+Click**: Multi-select
- **Drag**: Move keyframe(s) in time
- **Alt+Drag**: Duplicate keyframe(s)
- **Right-click**: Context menu (Ease In/Out, Delete, Copy, Paste)
- **Double-click empty area**: Add keyframe at current playhead position
- **F**: Frame selected keyframes in view

### 12.6 Curve Editor

Toggle button switches from clip view to curve editor:

```
┌─────────────────────────────────────────┐
│  Value                                  │
│   2.0 ─ ─ ──╱────╲─────────────        │
│              ╱      ╲                    │
│   1.0 ─ ─ ─╱────────╲─────────          │
│            ╱            ╲                │
│   0.0 ─ ─●─────────────●─────           │
│          0   16   32   48   64           │
│                  Time                    │
└─────────────────────────────────────────┘
```

- Bezier handles on each keyframe
- Drag handles to adjust easing
- Multiple curves shown in different colors (X=red, Y=green, Z=blue)
- Grid with snap

### 12.7 Empty State

```
┌─────────────────────────────────────────┐
│           [🎬 illustration]             │
│                                         │
│         No animation clips              │
│                                         │
│   Select a node and click Record, or    │
│   create a new animation clip.          │
│                                         │
│         [+ New Clip]                    │
│       [✨ Generate with AI]             │
│                                         │
└─────────────────────────────────────────┘
```

---

## 13. AI Workspace

The AI Assistant is a primary surface, not a feature. Synthesizes Concept 1's bottom AI prompt bar with Concept 3's left-side AI input panel.

### 13.1 AI Assistant Panel (Left, in AI Composition Workspace)

```
┌─────────────────────────────────────────┐
│ [⚡] AI ASSISTANT              [⚙] [⋮]   │
├─────────────────────────────────────────┤
│ Mode: [Full Orchestration] ▼            │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ [Chat history area, scrollable]     │ │
│ │                                     │ │
│ │ You: Make a 2D platformer where     │ │
│ │ I'm a robot collecting gears        │
│ │                                     │ │
│ │ AI: I'll create a 2D platformer     │ │
│ │ with the following plan:            │ │
│ │ • Set up 2D scene with physics      │ │
│ │ • Create robot character (sprite)   │ │
│ │ • Add gear collectibles (5 placed)  │ │
│ │ • Implement movement script         │ │
│ │ • Add score UI                      │ │
│ │                                     │ │
│ │ [📋 Review Plan →]                  │ │
│ │                                     │ │
│ │ You: Looks good, go ahead           │ │
│ │                                     │ │
│ │ AI: ✨ Generating...                │ │
│ │  ████████░░░░ 65%                   │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Describe what you want...           │ │
│ │                                     │ │
│ │ [📎 Attach] [🎯 Context] [⏎ Send]   │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ [✨ Generate] [📋 Plan] [💬 Chat]        │
└─────────────────────────────────────────┘
```

### 13.2 AI Modes

Inspired by Concept 3's mode selector. Top of AI panel has a mode dropdown:

| Mode | Behavior |
|---|---|
| **Full Orchestration** (default) | AI can edit scene, scripts, assets — proposes plans for everything |
| **Sculptor** | AI focused on 3D modeling and mesh editing |
| **Illustrator** | AI focused on 2D art, sprites, textures |
| **Maestro** | AI focused on audio, music, SFX |
| **Architect** | AI focused on level design, scene composition |

### 13.3 Chat History

- User messages: Right-aligned, accent-tinted bubble
- AI messages: Left-aligned, surface-elevated bubble
- AI plan cards: Special bubble with plan summary + "Review Plan" button
- AI progress: Inline progress bar with status text
- AI errors: Red-tinted bubble with error message + retry button
- Timestamps: 11px muted, below each message
- Scroll: Auto-scroll to bottom on new message; pauses if user scrolls up

### 13.4 Input Area

Bottom of AI panel:
- **Textarea**: Multi-line, expands up to 6 lines then scrolls
- **Attach** (📎): Attach files, screenshots, scene selections as context
- **Context** (🎯): Toggle "include current selection" / "include full scene" / "include project settings"
- **Send** (⏎): Submit prompt (Enter to send, Shift+Enter for newline)
- **Mode buttons**: Quick-switch between Generate / Plan / Chat

### 13.5 Plan Review Dialog

When AI proposes a plan, a modal opens:

```
┌──────────────────────────────────────────────────────────────────┐
│ AI Plan Review                                              [×]   │
├──────────────────────────────────────────────────────────────────┤
│ Intent: "Add a health bar above the player"                      │
│ Risk: 🟢 Safe · Estimated time: 3 seconds · 5 actions            │
├──────────────────────────────────────────────────────────────────┤
│ Diff Preview                                                      │
│                                                                  │
│ + Node: HealthBar (UI Canvas > Player)                           │
│   + Component: RectTransform                                     │
│   + Component: UI Image (green gradient)                         │
│   + Component: Health Bind Script                                │
│                                                                  │
│ ~ Node: Player                                                   │
│   + Component: Health (max: 100, current: 100)                   │
│                                                                  │
│ + Visual Script: HealthBar_Update                                │
│   On Health Changed → Set UI Image fill amount                   │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│ ☑ Apply all   ☐ Apply selected                                   │
│                                                                  │
│ [Reject]    [Apply Selected (0)]    [Apply All (5)]              │
└──────────────────────────────────────────────────────────────────┘
```

### 13.6 Quick AI Prompt Bar (Bottom Panel Tab)

A simplified AI input accessible without switching workspaces:

```
┌──────────────────────────────────────────────────────────────────┐
│ [⚡] AI PROMPT                                                    │
├──────────────────────────────────────────────────────────────────┤
│ [🤖 Avatar] [Ask AI: Create dynamic blue spheres stacked c... ] [✨ GENERATE] │
└──────────────────────────────────────────────────────────────────┘
```

Single-line input + generate button. Press Enter or click Generate → routes to AI orchestrator → opens plan review dialog if plan is generated.

### 13.7 AI Status Indicators

Throughout the UI, AI activity is shown via:
- **Top bar**: Pulsing accent dot when AI is processing
- **Status bar**: "AI: Generating textures (45%)" text
- **Cursors** (multiplayer): Other users' AI activity visible in real-time
- **Notifications**: Toast when long-running AI task completes

---

## 14. Dashboard

The dashboard is the landing page after sign-in (or app launch for local-only mode).

### 14.1 Anatomy

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ [Logo] Aether Studio              [🔍 Search]        [+ New Project]  [👤 User]  │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                   │
│   Good evening, Maru 👋                                                           │
│   What will you create today?                                                     │
│                                                                                   │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│   │   🎮         │  │   🌍         │  │   🎨         │  │   🤖         │            │
│   │ New 2D Game  │  │ New 3D Game  │  │ From Template│  │ Generate with│           │
│   │              │  │              │  │              │  │ AI          │            │
│   │ Start blank  │  │ Start blank  │  │ Browse 24    │  │ Describe your│           │
│   │ 2D project   │  │ 3D project   │  │ templates    │  │ game         │            │
│   └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                                   │
├──────────────────────────────────────────────────────────────────────────────────┤
│   Recent Projects                                          [View All →]           │
│                                                                                   │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐         │
│   │          │  │          │  │          │  │          │  │          │         │
│   │ [thumb]  │  │ [thumb]  │  │ [thumb]  │  │ [thumb]  │  │ [thumb]  │         │
│   │          │  │          │  │          │  │          │  │          │         │
│   │ Whimsy   │  │ Next     │  │ Pixel    │  │ Deep     │  │ Robot    │         │
│   │ Forge    │  │ Wave     │  │ Dungeon  │  │ Void     │  │ Runner   │         │
│   │ 3D · 2d  │  │ 2D · 1d  │  │ 2D · 4d  │  │ 3D · 1w  │  │ 2D · 2w  │         │
│   └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘         │
│                                                                                   │
├──────────────────────────────────────────────────────────────────────────────────┤
│   Templates                                                       [View All →]    │
│                                                                                   │
│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐                       │
│   │ [prev]   │  │ [prev]   │  │ [prev]   │  │ [prev]   │                       │
│   │ Platform │  │ FPS      │  │ RPG      │  │ Match-3  │                       │
│   │ Starter  │  │ Starter  │  │ Starter  │  │ Starter  │                       │
│   └──────────┘  └──────────┘  └──────────┘  └──────────┘                       │
│                                                                                   │
├──────────────────────────────────────────────────────────────────────────────────┤
│   Activity                                                                        │
│   • You exported Whimsy Forge to Web · 2 hours ago                                │
│   • AI generated 5 textures for Next Wave · yesterday                             │
│   • You created Pixel Dungeon · 4 days ago                                        │
│                                                                                   │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 14.2 Header

- **Logo**: 24px Aether mark + wordmark, click returns to dashboard
- **Search**: Search across projects, templates, docs. Cmd/Ctrl+K from anywhere.
- **New Project button**: Accent-filled, opens New Project dialog
- **User menu**: Avatar + dropdown (Profile, Settings, Sign out)

### 14.3 Hero Section

Personalized greeting based on time of day. Four quick-action cards:
1. **New 2D Game** — Opens New Project dialog pre-set to 2D
2. **New 3D Game** — Opens New Project dialog pre-set to 3D
3. **From Template** — Opens template gallery
4. **Generate with AI** — Opens AI prompt-first flow

Cards are 200x140px, surface-elevated background, 8px radius, hover lifts slightly.

### 14.4 Project Grid

- 5-column grid (responsive: 2 columns at 768px, 3 at 1024px, 4 at 1280px, 5 at 1536px+)
- Each card 220x180px:
  - Thumbnail (140px tall, 16:9 aspect, object-fit: cover)
  - Project name (14px, 600 weight)
  - Type + last modified (12px, muted)
- Hover: Card lifts 2px, action buttons appear (Open, ⋯ menu)
- Click: Opens project in editor
- Right-click: Context menu (Open, Duplicate, Rename, Delete, Export, Reveal in file manager)

### 14.5 Empty State (First Run)

When user has no projects:

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│                  [🎮 Large illustration]                         │
│                                                                  │
│                  Welcome to Aether Studio                        │
│                                                                  │
│            The Canva of game development.                        │
│      Build 2D and 3D games with AI and drag-and-drop.            │
│                                                                  │
│              [+ Create Your First Project]                       │
│                                                                  │
│           Or browse templates to get started                     │
│              [Browse Templates →]                                │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 14.6 Template Gallery Section

Below projects, horizontal scrollable row of template cards. Each card 220x140px:
- Preview image (100px tall)
- Template name
- Type badge (2D / 3D)

Click → New Project dialog pre-filled with template.

### 14.7 Activity Feed

Bottom of dashboard, list of recent activity:
- Format: `[icon] [action] · [time]`
- Max 10 items
- Click item → relevant context (e.g., click "exported" → opens project at build workspace)

---

## 15. Project Manager

### 15.1 New Project Dialog

```
┌──────────────────────────────────────────────────────────────────┐
│ New Project                                                 [×]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Project Name                                                    │
│  [My Awesome Game                                       ]        │
│                                                                  │
│  Type                                                            │
│  (•) 2D    ( ) 3D    ( ) Mixed                                   │
│                                                                  │
│  Description (optional)                                          │
│  [                                                       ]       │
│  [                                                       ]       │
│                                                                  │
│  Start From                                                      │
│  [ Blank Project | Template | AI Prompt ]                        │
│                                                                  │
│  ┌─ If Template selected ────────────────────────────────────┐  │
│  │ Template Gallery                                           │  │
│  │ [🔍 Search templates...]                                   │  │
│  │ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                      │  │
│  │ │[prev]│ │[prev]│ │[prev]│ │[prev]│                      │  │
│  │ │Platfr│ │FPS   │ │RPG   │ │Match3│                      │  │
│  │ └──────┘ └──────┘ └──────┘ └──────┘                      │  │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌─ If AI Prompt selected ───────────────────────────────────┐  │
│  │ Describe your game                                         │  │
│  │ [                                                     ]    │  │
│  │ [                                                     ]    │  │
│  │ [                                                     ]    │  │
│  │                                                             │  │
│  │ Style: [Cartoon] [Realistic] [Pixel Art] [Low Poly] ▼      │  │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Resolution: [1920 × 1080] ▼    Orientation: [Landscape] ▼      │
│                                                                  │
│                                  [Cancel]  [Create Project]      │
└──────────────────────────────────────────────────────────────────┘
```

### 15.2 Open Project Dialog

```
┌──────────────────────────────────────────────────────────────────┐
│ Open Project                                                [×]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Recent Projects                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                       │
│  │ [thumb]  │  │ [thumb]  │  │ [thumb]  │                       │
│  │ Whimsy   │  │ Next     │  │ Pixel    │                       │
│  │ Forge    │  │ Wave     │  │ Dungeon  │                       │
│  └──────────┘  └──────────┘  └──────────┘                       │
│                                                                  │
│  ── OR ──                                                        │
│                                                                  │
│  [📁 Open .aether file from disk]                                │
│                                                                  │
│  [Drag .aether file here, or click to browse]                    │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 15.3 Project Card Context Menu

Right-click on dashboard project card:

```
[📂 Open]                    Double-click
[📋 Open in New Window]
─────────────────
[✏️ Rename]
[📋 Duplicate]
[📤 Export .aether File]
[📁 Reveal in File Manager]
[📊 Project Stats]
─────────────────
[🗑 Delete]                  Del
```

Delete requires confirmation dialog: "Delete [Project Name]? This cannot be undone." with type-the-name-to-confirm for projects older than 7 days.

### 15.4 Project Metadata

Each project stores:
- Name, description, type (2D/3D/Mixed)
- Creation date, last modified date
- Thumbnail (auto-captured from viewport, refreshed on save)
- File size
- Scene count
- Asset count
- Tags (user-defined)
- Color label (user-defined, for organization)

---

## 16. Empty Editor

When a project is opened for the first time (no scene yet):

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR (project name visible, no workspace tabs yet)                             │
├────┬─────────────────────────────────────────────────────────────────────────────┤
│ L  │                                                                              │
│ R  │                                                                              │
│ A  │                                                                              │
│ I  │                                                                              │
│ L  │                                                                              │
│    │                                                                              │
│    │                          ✨ Welcome to your new project                      │
│    │                                                                              │
│    │                          What would you like to do?                          │
│    │                                                                              │
│    │              ┌─────────────────┐  ┌─────────────────┐                       │
│    │              │   🏗️             │  │   🤖             │                       │
│    │              │ Start Building  │  │  Generate with  │                       │
│    │              │                 │  │      AI         │                       │
│    │              │ Add your first  │  │                 │                       │
│    │              │ node and begin  │  │ Describe your   │                       │
│    │              │ crafting scene  │  │ game and let AI │                       │
│    │              │                 │  │ build it for you│                       │
│    │              │   [Get Started]│  │   [Try AI]      │                       │
│    │              └─────────────────┘  └─────────────────┘                       │
│    │                                                                              │
│    │              ┌─────────────────┐  ┌─────────────────┐                       │
│    │              │   📋             │  │   ▶️             │                       │
│    │              │ Use a Template  │  │  Watch Tutorial │                       │
│    │              │                 │  │                 │                       │
│    │              │ Start from a    │  │ Learn the       │                       │
│    │              │ pre-made scene  │  │ basics in 5 min │                       │
│    │              │                 │  │                 │                       │
│    │              │ [Browse Tmpl]  │  │  [Watch Now]    │                       │
│    │              └─────────────────┘  └─────────────────┘                       │
│    │                                                                              │
│    │                                                                              │
├────┴─────────────────────────────────────────────────────────────────────────────┤
│ STATUS BAR                                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

The four option cards are 280x200px, surface-elevated background, 12px radius, hover lifts slightly. After the user takes any action, the empty state disappears and the standard editor loads.

---

## 17. Build & Publish

### 17.1 Build & Publish Dialog

Opened from "Publish" button in top bar. Can also be a full workspace (see §4.5).

```
┌──────────────────────────────────────────────────────────────────┐
│ Build & Publish                                             [×]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Build Targets                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ☑ Web (HTML5)        ~12 MB      [Settings]                │ │
│  │ ☑ Windows (.exe)     ~18 MB      [Settings]                │ │
│  │ ☑ macOS (.app)       ~17 MB      [Settings]                │ │
│  │ ☐ Linux (.AppImage)  ~16 MB      [Settings]                │ │
│  │ ☐ Android (.apk)     ~14 MB      [Settings]                │ │
│  │ ☐ iOS (.ipa)         ~15 MB      [Settings]                │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Optimization: [Balanced] ▼   (Fast / Balanced / Maximum)        │
│  Compression:  [Brotli] ▼     (None / Gzip / Brotli)             │
│  ☐ Include debug symbols                                         │
│  ☐ Strip unused assets                                           │
│  ☑ Generate source maps (Web only)                               │
│                                                                  │
│  ── Publish to Cloud (optional) ──                               │
│  ☑ Publish to aether.studio                                      │
│  Custom domain: [                              ] (optional)      │
│  Visibility: [Public] ▼  (Public / Unlisted / Private)           │
│                                                                  │
│  Estimated total: 67 MB · Build time: ~2 minutes                │
│                                                                  │
│  [Cancel]                              [Build Locally] [Publish] │
└──────────────────────────────────────────────────────────────────┘
```

### 17.2 Build Progress

When build is running:

```
┌──────────────────────────────────────────────────────────────────┐
│ Building Whimsy Forge                                       [×]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Web (HTML5)       ████████████████████░░░░  82%  ⏳ 8s left      │
│  Windows (.exe)    ████████████░░░░░░░░░░░░  43%  ⏳ 24s left     │
│  macOS (.app)      ████████████████████░░░░  85%  ⏳ 6s left      │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ [Build log]                                                 │ │
│  │ [13:01] Validating project schema...                        │ │
│  │ [13:01] Tree-shaking unused assets (247 → 89)               │ │
│  │ [13:01] Bundling WASM core (3.2 MB)                         │ │
│  │ [13:01] Compiling TypeScript scripts...                     │ │
│  │ [13:02] Packaging textures (Basis Universal compression)    │ │
│  │ [13:02] Optimizing meshes (meshoptimizer)                   │ │
│  │ [13:02] Building Web target...                              │ │
│  │ [13:02] Building Windows target...                          │ │
│  │ [13:02] Building macOS target...                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  [Cancel All]                                                    │
└──────────────────────────────────────────────────────────────────┘
```

### 17.3 Build Complete

```
┌──────────────────────────────────────────────────────────────────┐
│ Build Complete                                              [×]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ✅ Web (HTML5)       12.4 MB   [Preview] [Open Folder]          │
│  ✅ Windows (.exe)    18.1 MB   [Open Folder]                    │
│  ✅ macOS (.app)      17.8 MB   [Open Folder]                    │
│                                                                  │
│  🌐 Published to:                                                │
│     https://whimsy-forge.aether.studio                           │
│     [Copy Link] [Open in Browser] [Share...]                     │
│                                                                  │
│  Build time: 1m 47s                                              │
│                                                                  │
│                                            [Close]               │
└──────────────────────────────────────────────────────────────────┘
```

### 17.4 Per-Target Settings

Clicking "Settings" next to a build target opens:

```
┌──────────────────────────────────────────────────────────────────┐
│ Web Build Settings                                          [×]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Output filename: [whimsy-forge                            ]      │
│  Window title:    [Whimsy Forge - Play Now                 ]      │
│                                                                  │
│  Resolution: [1920 × 1080] ▼   [Fullscreen on load]              │
│                                                                  │
│  Loading screen:                                                 │
│  ☑ Custom loading screen                                         │
│  Background: [■ #0A0A0C]                                         │
│  Logo: [Browse...]                                                │
│                                                                  │
│  Advanced                                                        │
│  ☑ Service worker (offline play)                                 │
│  ☑ Generate PWA manifest                                         │
│  ☐ Embed assets inline (single-file build)                       │
│                                                                  │
│                                            [Save] [Cancel]       │
└──────────────────────────────────────────────────────────────────┘
```

---

## 18. Settings

### 18.1 Settings Dialog (Modal from Editor)

Quick-access settings while staying in the editor. Tabbed interface:

```
┌──────────────────────────────────────────────────────────────────┐
│ Settings                                                    [×]   │
├──────────────┬───────────────────────────────────────────────────┤
│              │                                                   │
│  Appearance  │  ══ Appearance ══                                 │
│  Editor      │                                                   │
│  Keybindings │  Theme                                            │
│  Storage     │  (•) Dark (default)                               │
│  AI          │  ( ) Light                                        │
│  About       │  ( ) High Contrast                                │
│              │  ( ) System                                       │
│              │                                                   │
│              │  Accent Color                                     │
│              │  [●] Teal    [○] Blue    [○] Violet               │
│              │  [○] Magenta [○] Emerald [○] Amber                │
│              │                                                   │
│              │  Density                                          │
│              │  [Compact] [● Comfortable] [Spacious]             │
│              │                                                   │
│              │  Font                                             │
│              │  UI Font: [Inter] ▼                               │
│              │  Mono Font: [JetBrains Mono] ▼                    │
│              │                                                   │
│              │                            [Reset to Defaults]    │
│              │                                                   │
└──────────────┴───────────────────────────────────────────────────┘
```

### 18.2 Settings Sections

#### 18.2.1 Appearance

- Theme mode (Dark / Light / High Contrast / System)
- Accent color (6 options, see §19.1.3)
- Density (Compact / Comfortable / Spacious)
- UI font (Inter, SF Pro, Roboto, system)
- Mono font (JetBrains Mono, Fira Code, Menlo, system)
- Font size (12 / 13 / 14 / 16px)
- Reduced motion (toggle)

#### 18.2.2 Editor

- Auto-save interval (Off / 30s / 1m / 5m)
- Show grid (toggle)
- Grid size (0.25m / 0.5m / 1m / 2m)
- Snap to grid (toggle)
- Snap rotation (15° / 45° / 90°)
- Default viewport mode (2D / 3D)
- Default workspace (Editing / Animation / AI / VS / Build)
- Confirm before delete (toggle)
- Show tooltips (toggle)
- Tab size in code editor (2 / 4)

#### 18.2.3 Keybindings

```
┌──────────────────────────────────────────────────────────────────┐
│  Search keybindings...                                           │
│                                                                  │
│  Command                  Shortcut         [Edit]                │
│  ─────────────────────────────────────────────────────           │
│  New Project              Ctrl+N           [Edit]                │
│  Open Project             Ctrl+O           [Edit]                │
│  Save                     Ctrl+S           [Edit]                │
│  Undo                     Ctrl+Z           [Edit]                │
│  Redo                     Ctrl+Shift+Z     [Edit]                │
│  Command Palette          Ctrl+K           [Edit]                │
│  Play / Stop              F5               [Edit]                │
│  Move Tool                W                [Edit]                │
│  Rotate Tool              E                [Edit]                │
│  Scale Tool               R                [Edit]                │
│  ...                                                             │
│                                                                  │
│  [Reset All to Defaults]                                         │
└──────────────────────────────────────────────────────────────────┘
```

Clicking "Edit" on a keybinding enters capture mode: "Press keys..." — captures next key combination.

#### 18.2.4 Storage

- Storage usage: `Project files: 234 MB · Thumbnails: 12 MB · Cache: 45 MB · Total: 291 MB`
- Storage location: `[path/to/storage]` (with "Change" button for desktop app)
- Cloud sync status (when signed in): `Last synced 2 minutes ago · 5 projects`
- Buttons: [Clear Cache] [Compact Database] [Export All Projects] [Sign Out]

#### 18.2.5 AI

- AI model preference (Auto / Best quality / Fastest / Local only)
- Cloud AI provider (when applicable): API key field
- Auto-execute safe plans (toggle) — when on, low-risk AI plans skip review dialog
- Include selection in context (toggle, default on)
- Include recent edits in context (toggle, default on)
- Voice input (toggle, uses Web Speech API)
- Voice selection (when voice input enabled)

#### 18.2.6 About

- App version + build hash
- Engine version
- Update channel (Stable / Beta)
- Check for updates button
- Links: Documentation, Community, Report Bug, Privacy Policy, Terms
- Credits
- Open source licenses

---

## 19. Design System

### 19.1 Colors

#### 19.1.1 Color Token System

**All colors are semantic tokens.** Components never reference hex values directly. Tokens resolve based on theme mode + accent selection.

Three layers:
1. **Primitive palette**: Raw colors (e.g., `teal-500: #00D2A0`)
2. **Semantic tokens**: Named by purpose (e.g., `accent: var(--teal-500)`)
3. **Component tokens**: Named by component (e.g., `button-primary-bg: var(--accent)`)

#### 19.1.2 Dark Theme (Default — "Studio Dark")

Synthesizes Concept 1's `#121417` deep charcoal with Concept 3's `#0A0A0C` near-black, creating a 3-level depth system.

| Token | Value | Purpose |
|---|---|---|
| `--bg-app` | `#0A0A0C` | App background (deepest) |
| `--bg-panel` | `#111115` | Panel backgrounds |
| `--bg-surface` | `#1A1A1E` | Cards, inputs, elevated surfaces |
| `--bg-surface-hover` | `#222228` | Hover state for surface |
| `--bg-surface-active` | `#2A2A30` | Active/pressed state |
| `--border-subtle` | `#2A2A30` | Subtle 1px borders |
| `--border-strong` | `#333338` | Stronger dividers |
| `--border-focus` | `var(--accent)` | Focus ring |
| `--text-primary` | `#F0F0F2` | Primary text |
| `--text-secondary` | `#B4B4BC` | Secondary text |
| `--text-muted` | `#8A8A95` | Muted/placeholder text |
| `--text-disabled` | `#5A5A65` | Disabled text |
| `--text-inverse` | `#0A0A0C` | Text on accent backgrounds |
| `--accent` | `#00D2A0` | Primary accent (teal, default) |
| `--accent-hover` | `#00E5B5` | Accent hover |
| `--accent-active` | `#00B88C` | Accent pressed |
| `--accent-tint` | `rgba(0, 210, 160, 0.12)` | Subtle accent backgrounds |
| `--action` | `#FF8C42` | Play/Record action color |
| `--action-hover` | `#FF9D5C` | Action hover |
| `--action-tint` | `rgba(255, 140, 66, 0.12)` | Subtle action backgrounds |
| `--success` | `#22C55E` | Success states |
| `--warning` | `#FACC15` | Warning states |
| `--destructive` | `#EF4444` | Destructive actions |
| `--destructive-hover` | `#F87171` | Destructive hover |
| `--axis-x` | `#EF4444` | X axis (red) |
| `--axis-y` | `#22C55E` | Y axis (green) |
| `--axis-z` | `#3B82F6` | Z axis (blue) |
| `--shadow-color` | `rgba(0, 0, 0, 0.5)` | Shadow base |

#### 19.1.3 Light Theme ("Workshop Light")

Inspired by Concept 2's neutral palette, inverted for light mode.

| Token | Value | Purpose |
|---|---|---|
| `--bg-app` | `#F5F5F7` | App background |
| `--bg-panel` | `#FFFFFF` | Panel backgrounds |
| `--bg-surface` | `#EEEEF1` | Cards, inputs |
| `--bg-surface-hover` | `#E4E4E8` | Hover state |
| `--bg-surface-active` | `#D8D8DD` | Active state |
| `--border-subtle` | `#E4E4E8` | Subtle borders |
| `--border-strong` | `#C8C8CE` | Strong dividers |
| `--text-primary` | `#1A1A1E` | Primary text |
| `--text-secondary` | `#4A4A55` | Secondary text |
| `--text-muted` | `#8A8A95` | Muted text |
| `--text-disabled` | `#B4B4BC` | Disabled text |
| `--text-inverse` | `#FFFFFF` | Text on accent |
| `--accent` | `#00A87E` | Teal accent (darker for contrast) |
| `--action` | `#E67530` | Action orange (darker) |
| All other tokens maintain semantic meaning with adjusted values |

#### 19.1.4 High Contrast Theme ("Accessibility")

Maximum contrast for accessibility.

| Token | Value |
|---|---|
| `--bg-app` | `#000000` |
| `--bg-panel` | `#000000` |
| `--bg-surface` | `#1A1A1A` |
| `--border-subtle` | `#666666` |
| `--border-strong` | `#FFFFFF` |
| `--text-primary` | `#FFFFFF` |
| `--text-secondary` | `#CCCCCC` |
| `--accent` | `#00FFB3` |
| `--action` | `#FFAA00` |
| `--destructive` | `#FF4444` |

#### 19.1.5 Accent Color Options

User-selectable. Default is teal (synthesized from Concept 1).

| Accent | Hex | Use Case |
|---|---|---|
| **Teal** (default) | `#00D2A0` | Default — calm, professional |
| **Blue** | `#4F6EF7` | Concept 3-inspired, classic |
| **Violet** | `#9B59B6` | Concept 1-inspired secondary |
| **Magenta** | `#EC4899` | Bold, creative |
| **Emerald** | `#22C55E` | Nature, success-themed |
| **Amber** | `#FACC15` | Warm, energetic |

When accent changes, all `--accent-*` tokens update. The `--action` (orange) and `--axis-*` colors remain fixed regardless of accent.

### 19.2 Typography

#### 19.2.1 Font Stack

```css
--font-ui: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-display: 'Sora', 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Menlo', monospace;
```

- **Inter**: All UI body text, labels, buttons, inputs
- **Sora**: Page titles, dashboard hero, dialog titles (display)
- **JetBrains Mono**: Code, numeric values, axis labels, console output

#### 19.2.2 Type Scale

12-step type scale, based on 1.25 ratio (Major Third):

| Token | Size | Line Height | Weight | Use Case |
|---|---|---|---|---|
| `--text-2xs` | 10px | 14px | 500 | Tiny labels, badges |
| `--text-xs` | 11px | 16px | 500 | Section headers (uppercase), captions |
| `--text-sm` | 12px | 18px | 400 | Small body, table cells |
| `--text-base` | 13px | 20px | 400 | Default body, list items |
| `--text-md` | 14px | 22px | 400 | Larger body, card content |
| `--text-lg` | 16px | 24px | 500 | Card titles, important labels |
| `--text-xl` | 18px | 26px | 600 | Section titles |
| `--text-2xl` | 20px | 28px | 600 | Panel titles |
| `--text-3xl` | 24px | 32px | 700 | Page subtitles |
| `--text-4xl` | 32px | 40px | 700 | Page titles |
| `--text-5xl` | 48px | 56px | 700 | Hero text |
| `--text-6xl` | 64px | 72px | 800 | Display titles |

#### 19.2.3 Font Weights

- Regular (400): Body text
- Medium (500): Labels, captions, buttons
- Semibold (600): Section titles, panel headers
- Bold (700): Page titles, hero text

#### 19.2.4 Special Typographic Treatments

**Uppercase panel headers** (synthesized from all three concepts):
```css
.panel-header {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}
```

**Monospace numeric values**:
```css
.value-mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}
```

**Axis labels** (X/Y/Z):
```css
.axis-x { color: var(--axis-x); font-weight: 600; }
.axis-y { color: var(--axis-y); font-weight: 600; }
.axis-z { color: var(--axis-z); font-weight: 600; }
```

### 19.3 Spacing

#### 19.3.1 Base Grid

8px base unit. All spacing values are multiples of 4 or 8.

| Token | Value | Use Case |
|---|---|---|
| `--space-0` | 0 | No spacing |
| `--space-px` | 1px | Hairline spacing |
| `--space-0.5` | 2px | Micro spacing |
| `--space-1` | 4px | Tight spacing (icon-to-text) |
| `--space-1.5` | 6px | Compact density default |
| `--space-2` | 8px | Default gap |
| `--space-3` | 12px | Comfortable density default |
| `--space-4` | 16px | Spacious density default, panel padding |
| `--space-5` | 20px | Card padding |
| `--space-6` | 24px | Section spacing |
| `--space-8` | 32px | Major section breaks |
| `--space-10` | 40px | Page-level spacing |
| `--space-12` | 48px | Hero spacing |
| `--space-16` | 64px | Large hero spacing |

#### 19.3.2 Density Variations

Spacing tokens adjust based on density mode:

| Token | Compact | Comfortable | Spacious |
|---|---|---|---|
| `--density-row-height` | 24px | 32px | 40px |
| `--density-panel-padding` | 8px | 12px | 16px |
| `--density-element-gap` | 4px | 8px | 12px |
| `--density-icon-size` | 16px | 20px | 24px |
| `--density-button-height` | 28px | 32px | 40px |
| `--density-font-base` | 12px | 13px | 14px |

Applied via `data-density` attribute on `<html>`:
```html
<html data-density="comfortable">
```

### 19.4 Corner Radii

| Token | Value | Use Case |
|---|---|---|
| `--radius-none` | 0 | Panels (sharp) |
| `--radius-sm` | 4px | Small controls, badges |
| `--radius-md` | 6px | Buttons, inputs |
| `--radius-lg` | 8px | Cards, dialog corners |
| `--radius-xl` | 12px | Modals, large cards |
| `--radius-full` | 9999px | Pills, avatars |

**Design decision**: Panels use 0 radius (sharp corners, like Concept 2). Controls use 6px (like Concept 1 and Concept 3). Hero CTAs use full radius (pill-shaped, like Concept 1).

### 19.5 Shadows

| Token | Value | Use Case |
|---|---|---|
| `--shadow-sm` | `0 1px 2px var(--shadow-color)` | Subtle elevation |
| `--shadow-md` | `0 2px 8px var(--shadow-color)` | Cards, popovers |
| `--shadow-lg` | `0 8px 24px var(--shadow-color)` | Dialogs, floating panels |
| `--shadow-xl` | `0 16px 48px var(--shadow-color)` | Modals |
| `--shadow-focus` | `0 0 0 3px var(--accent-tint)` | Focus rings |

### 19.6 Icons

#### 19.6.1 Icon Library

**Lucide** is the icon library (formerly Feather Icons). Consistent 1.5px stroke, 24x24 viewbox, line-style.

Why Lucide:
- Open source (ISC license)
- 1500+ icons covering all editor needs
- Consistent stroke width across all icons
- Tree-shakeable (only ship used icons)
- Available as React component (`lucide-react`)

#### 19.6.2 Icon Sizes

| Size | Use Case |
|---|---|
| 12px | Inline with small text, badges |
| 14px | Section icons, small buttons |
| 16px | Tree items, list items |
| 20px | Sidebar rail, toolbar buttons |
| 24px | Empty state illustrations, dialog icons |
| 32px | Large empty states |
| 48px | Hero illustrations (combined with text) |

#### 19.6.3 Icon Colors

- Default: `var(--text-secondary)`
- Hover: `var(--text-primary)`
- Active: `var(--accent)`
- Disabled: `var(--text-disabled)`
- Semantic: Direct color (e.g., yellow for light icon, red for delete)

### 19.7 Buttons

#### 19.7.1 Button Variants

**Primary** (filled):
```css
.btn-primary {
  background: var(--accent);
  color: var(--text-inverse);
  border: 1px solid var(--accent);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  font-weight: 500;
  font-size: var(--text-base);
}
.btn-primary:hover { background: var(--accent-hover); }
.btn-primary:active { background: var(--accent-active); }
.btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
```

**Secondary** (outline):
```css
.btn-secondary {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  /* ... */
}
```

**Ghost** (transparent):
```css
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid transparent;
  /* ... */
}
.btn-ghost:hover { background: var(--bg-surface-hover); color: var(--text-primary); }
```

**Destructive** (red):
```css
.btn-destructive {
  background: var(--destructive);
  color: white;
  /* ... */
}
```

**Hero / CTA** (pill):
```css
.btn-hero {
  background: var(--accent);
  color: var(--text-inverse);
  border-radius: var(--radius-full);
  padding: var(--space-2) var(--space-6);
  font-weight: 600;
  /* Reserved for: Play button, Generate button, Publish button */
}
```

**Action** (orange — for Play/Record specifically):
```css
.btn-action {
  background: var(--action);
  color: white;
  /* Used only for Play, Record, and transport controls */
}
```

#### 19.7.2 Button Sizes

| Size | Height | Padding | Font |
|---|---|---|---|
| `sm` | 28px | 8px 12px | 12px |
| `md` (default) | 32px | 8px 16px | 13px |
| `lg` | 40px | 12px 24px | 14px |
| `icon-sm` | 28x28 | 0 | — |
| `icon-md` | 32x32 | 0 | — |
| `icon-lg` | 40x40 | 0 | — |

#### 19.7.3 Button States

| State | Visual |
|---|---|
| Default | Per variant |
| Hover | Slightly brighter background |
| Active/Pressed | Slightly darker background |
| Focused | Focus ring (3px accent-tint) |
| Disabled | 40% opacity, not-allowed cursor |
| Loading | Spinner replaces content, button disabled |

### 19.8 Inputs

#### 19.8.1 Text Input

```css
.input {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-family: var(--font-ui);
  height: var(--density-button-height);
}
.input:focus {
  border-color: var(--accent);
  outline: none;
  box-shadow: var(--shadow-focus);
}
.input:disabled { opacity: 0.5; cursor: not-allowed; }
.input::placeholder { color: var(--text-muted); }
```

#### 19.8.2 Number Input

Same as text input, plus:
- Right-aligned text
- Monospace font
- Up/down spinner buttons on hover
- Scroll wheel adjusts value
- Shift+scroll = 10x increment

#### 19.8.3 Vector3 Input

Three number inputs grouped together with colored labels:
```css
.vec3-input { display: flex; gap: var(--space-1); }
.vec3-input .axis-label {
  width: 16px;
  text-align: center;
  font-weight: 600;
  font-family: var(--font-mono);
}
```

#### 19.8.4 Select / Dropdown

Uses a button + popover pattern (not native `<select>`):
- Trigger button looks like a regular input with chevron-down icon
- Popover opens below with options list
- Selected option has check mark
- Keyboard navigation (up/down/enter/escape)
- Searchable variant available for long lists

#### 19.8.5 Checkbox

```css
.checkbox {
  width: 16px;
  height: 16px;
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
}
.checkbox:checked {
  background: var(--accent);
  border-color: var(--accent);
}
```

#### 19.8.6 Toggle Switch

iOS-style pill toggle:
```css
.toggle {
  width: 36px;
  height: 20px;
  background: var(--bg-surface-active);
  border-radius: var(--radius-full);
  position: relative;
}
.toggle::after {
  content: '';
  width: 16px;
  height: 16px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  transition: transform 120ms ease;
}
.toggle.on { background: var(--accent); }
.toggle.on::after { transform: translateX(16px); }
```

#### 19.8.7 Slider

```css
.slider-track {
  height: 4px;
  background: var(--bg-surface-active);
  border-radius: var(--radius-full);
}
.slider-fill {
  background: var(--accent);
  border-radius: var(--radius-full);
}
.slider-thumb {
  width: 14px;
  height: 14px;
  background: white;
  border: 2px solid var(--accent);
  border-radius: 50%;
}
```

### 19.9 Menus

#### 19.9.1 Dropdown Menu

Popover with list of items. Used for context menus, application menus, selection menus.

```css
.menu {
  background: var(--bg-panel);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  padding: var(--space-1);
  min-width: 180px;
}
.menu-item {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  font-size: var(--text-base);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.menu-item:hover { background: var(--bg-surface-hover); }
.menu-item.danger { color: var(--destructive); }
.menu-item.disabled { opacity: 0.4; cursor: not-allowed; }
.menu-separator {
  height: 1px;
  background: var(--border-subtle);
  margin: var(--space-1) 0;
}
```

Menu items can have:
- Icon (left)
- Label
- Shortcut (right, muted)
- Submenu indicator (chevron-right)
- Checkmark (for toggle items)

#### 19.9.2 Context Menu

Same as dropdown menu, but triggered by right-click. Position: at cursor, adjusted to stay within viewport.

#### 19.9.3 Application Menu (Top Bar)

Text-based menu in top bar (File, Edit, View, etc.). Click opens dropdown menu below.

### 19.10 Dialogs

#### 19.10.1 Modal Dialog

Centered overlay with backdrop:

```css
.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  z-index: 1000;
}
.dialog {
  background: var(--bg-panel);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  min-width: 400px;
  max-width: 90vw;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
}
.dialog-header {
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.dialog-body {
  padding: var(--space-5);
  overflow-y: auto;
  flex: 1;
}
.dialog-footer {
  padding: var(--space-4) var(--space-5);
  border-top: 1px solid var(--border-subtle);
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
}
```

#### 19.10.2 Confirm Dialog

Small modal for "Are you sure?":
```
┌─────────────────────────────────────┐
│ Confirm Delete                  [×] │
├─────────────────────────────────────┤
│                                     │
│  Are you sure you want to delete    │
│  "PlayerCar"? This cannot be        │
│  undone.                            │
│                                     │
│  ☐ Don't ask again for this session │
│                                     │
├─────────────────────────────────────┤
│              [Cancel]  [Delete]     │
└─────────────────────────────────────┘
```

#### 19.10.3 Toast Notifications

Bottom-right corner, auto-dismiss after 4s (success) or 8s (error):

```css
.toast {
  background: var(--bg-panel);
  border: 1px solid var(--border-strong);
  border-left: 3px solid var(--accent);  /* or --success, --warning, --destructive */
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  box-shadow: var(--shadow-lg);
  max-width: 360px;
}
```

Toast types:
- **Info**: Accent left border
- **Success**: Green left border
- **Warning**: Yellow left border
- **Error**: Red left border

### 19.11 Animations

#### 19.11.1 Motion Tokens

| Token | Duration | Easing | Use Case |
|---|---|---|---|
| `--motion-instant` | 0ms | — | No animation |
| `--motion-fast` | 100ms | `ease-out` | Hover, press |
| `--motion-base` | 160ms | `ease-out` | Default UI transitions |
| `--motion-slow` | 240ms | `ease-in-out` | Layout shifts, panel open/close |
| `--motion-slower` | 320ms | `ease-in-out` | Page transitions, dialog open |

#### 19.11.2 Animation Principles

1. **No bouncy easings.** All easings are `ease`, `ease-in`, `ease-out`, or `ease-in-out`. No `cubic-bounce`, no spring physics.
2. **Motion is functional, not decorative.** Every animation communicates state change.
3. **Respect reduced motion.** `@media (prefers-reduced-motion: reduce)` disables all non-essential animations.
4. **Animate transforms and opacity, never layout properties.** No `width`, `height`, `top`, `left` animations (cause reflow).

#### 19.11.3 Standard Animations

**Hover lift** (cards, tiles):
```css
transition: transform var(--motion-fast), box-shadow var(--motion-fast);
&:hover { transform: translateY(-1px); box-shadow: var(--shadow-md); }
```

**Panel slide-in** (sliding panels):
```css
@keyframes slide-in-left {
  from { transform: translateX(-100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
animation: slide-in-left var(--motion-slow);
```

**Dialog scale-in**:
```css
@keyframes dialog-in {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
animation: dialog-in var(--motion-base);
```

**Toast slide-in**:
```css
@keyframes toast-in {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
animation: toast-in var(--motion-base);
```

**Loading shimmer** (skeletons):
```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
background: linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-surface-hover) 50%, var(--bg-surface) 75%);
background-size: 200% 100%;
animation: shimmer 1.5s infinite;
```

**Pulse** (AI processing indicator):
```css
@keyframes pulse-accent {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
animation: pulse-accent 1.5s ease-in-out infinite;
```

**Spinning** (loading spinners):
```css
@keyframes spin {
  to { transform: rotate(360deg); }
}
animation: spin 800ms linear infinite;
```

### 19.12 Z-Index Scale

| Token | Value | Use Case |
|---|---|---|
| `--z-base` | 0 | Default content |
| `--z-sticky` | 10 | Sticky headers |
| `--z-dropdown` | 100 | Dropdowns, menus |
| `--z-sticky-nav` | 200 | Top bar, sidebar rail |
| `--z-popover` | 300 | Popovers, tooltips |
| `--z-modal-backdrop` | 1000 | Dialog backdrop |
| `--z-modal` | 1001 | Dialog content |
| `--z-toast` | 1100 | Toast notifications |
| `--z-command-palette` | 1200 | Command palette (highest) |

---

## 20. Responsive Behavior

### 20.1 Breakpoints

| Breakpoint | Min Width | Target Devices |
|---|---|---|
| `sm` | 640px | Mobile (portrait) — not supported |
| `md` | 768px | Tablet |
| `lg` | 1024px | Small laptop |
| `xl` | 1280px | Standard laptop |
| `2xl` | 1536px | Desktop |
| `3xl` | 1920px | Large desktop |
| `4xl` | 2560px | 4K / ultrawide |

### 20.2 Editor Behavior by Breakpoint

#### 2xl+ (1536px+) — Full Editor
All panels visible simultaneously:
- Left rail (48px) + Left panel (280px) + Viewport (flex) + Right panel (320px) + Bottom panel (180px)
- Status bar full width
- All toolbars visible

#### xl (1280px) — Standard
Same as 2xl, but panels narrower:
- Left panel (240px) + Right panel (280px) + Bottom panel (160px)
- Some toolbar items collapse to overflow menu

#### lg (1024px) — Compact
- Left rail (48px) + Left panel (220px) + Viewport (flex) + Right panel (260px)
- Bottom panel hidden by default (toggle to open as overlay)
- Tooltips disabled on toolbar (text labels shown instead)

#### md (768px) — Tablet
- Left rail (48px) + Viewport (flex) + Right panel (240px)
- Left panel becomes a drawer (slide-in from left when activated)
- Bottom panel becomes overlay
- Touch-friendly: larger tap targets (44x44 min), no hover-only interactions
- On-screen keyboard consideration: viewport shrinks when keyboard opens

#### sm (640px) — Not Supported
Editor is not usable at this size. Show a message:
```
"This screen is too small for the editor.
Please use a device with at least 768px width,
or [Return to Dashboard]."
```

### 20.3 Dashboard Behavior by Breakpoint

#### 2xl+ (1536px+)
- Project grid: 5 columns
- Hero: 4 quick-action cards in a row
- Activity feed: visible

#### xl (1280px)
- Project grid: 4 columns
- Hero: 4 quick-action cards in a row

#### lg (1024px)
- Project grid: 3 columns
- Hero: 2x2 grid of quick-action cards

#### md (768px)
- Project grid: 2 columns
- Hero: stacked (1 column)
- Activity feed: hidden (accessible via menu)

#### sm (640px)
- Project grid: 1 column
- Header collapses: search becomes icon, user menu becomes icon
- All sections stack vertically

### 20.4 Touch / Pointer Behavior

- **Pointer: coarse** (touch devices):
  - All tap targets minimum 44x44px
  - No hover-only UI (everything accessible via tap)
  - Tooltips replaced with long-press info popovers
  - Pinch-to-zoom in viewport
  - Drag handles larger (8px hit area)
- **Pointer: fine** (mouse/trackpad):
  - Standard sizing
  - Hover states active
  - Right-click context menus
  - Mouse wheel zoom in viewport

### 20.5 Multi-Monitor

- Floating panels can be dragged to other monitors
- Each monitor's floating panels persist their positions
- Main editor remains on primary monitor
- Future: native multi-window support in Tauri desktop app

---

## 21. Keyboard Shortcuts

### 21.1 Global Shortcuts (Work Anywhere)

| Shortcut | Action |
|---|---|
| `Cmd/Ctrl+K` | Open Command Palette |
| `Cmd/Ctrl+,` | Open Settings |
| `Cmd/Ctrl+Shift+H` | Return to Dashboard |
| `Esc` | Close dialog / Cancel operation |
| `?` (with Shift) | Show keyboard shortcuts cheatsheet |
| `F11` | Toggle fullscreen |

### 21.2 Dashboard Shortcuts

| Shortcut | Action |
|---|---|
| `N` | New Project |
| `O` | Open Project |
| `/` | Focus search |
| `1-9` | Open Nth recent project |
| `Delete` | Delete selected project (with confirmation) |

### 21.3 Editor — File

| Shortcut | Action |
|---|---|
| `Cmd/Ctrl+S` | Save |
| `Cmd/Ctrl+Shift+S` | Save As |
| `Cmd/Ctrl+N` | New Project |
| `Cmd/Ctrl+O` | Open Project |
| `Cmd/Ctrl+W` | Close Project (return to dashboard) |
| `Cmd/Ctrl+Shift+E` | Export / Build |
| `Cmd/Ctrl+P` | Publish |

### 21.4 Editor — Edit

| Shortcut | Action |
|---|---|
| `Cmd/Ctrl+Z` | Undo |
| `Cmd/Ctrl+Shift+Z` or `Cmd/Ctrl+Y` | Redo |
| `Cmd/Ctrl+X` | Cut |
| `Cmd/Ctrl+C` | Copy |
| `Cmd/Ctrl+V` | Paste |
| `Cmd/Ctrl+D` | Duplicate |
| `Cmd/Ctrl+Shift+D` | Duplicate in place |
| `Delete` | Delete selected |
| `Shift+Delete` | Delete without confirmation |
| `Cmd/Ctrl+A` | Select all in current context |
| `Cmd/Ctrl+Shift+A` | Deselect all |
| `Cmd/Ctrl+G` | Group selection |
| `Cmd/Ctrl+Shift+G` | Ungroup |
| `F2` | Rename selected |

### 21.5 Editor — View

| Shortcut | Action |
|---|---|
| `Cmd/Ctrl+B` | Toggle left sidebar |
| `Cmd/Ctrl+Alt+H` | Toggle Hierarchy panel |
| `Cmd/Ctrl+Alt+I` | Toggle Inspector |
| `Cmd/Ctrl+Alt+A` | Toggle Asset Browser |
| `Cmd/Ctrl+Alt+T` | Toggle Timeline |
| `Cmd/Ctrl+Alt+C` | Toggle Console |
| `Cmd/Ctrl+J` | Toggle bottom panel |
| `Cmd/Ctrl+.` | Toggle fullscreen viewport |
| `F` | Frame selected in viewport |
| `A` | Frame all in viewport |
| `Cmd/Ctrl+1` | Switch to Editing workspace |
| `Cmd/Ctrl+2` | Switch to Animation workspace |
| `Cmd/Ctrl+3` | Switch to AI Composition workspace |
| `Cmd/Ctrl+4` | Switch to Visual Scripting workspace |
| `Cmd/Ctrl+5` | Switch to Build & Publish workspace |

### 21.6 Editor — Tools

| Shortcut | Action |
|---|---|
| `Q` | Select tool |
| `W` | Move tool |
| `E` | Rotate tool |
| `R` | Scale tool |
| `T` | Transform tool (combined) |
| `G` | (Hold) Snap to grid while dragging |
| `Shift` | (Hold) Snap to 15° rotation / uniform scale |
| `Cmd/Ctrl` | (Hold) while dragging = duplicate |

### 21.7 Editor — Playback

| Shortcut | Action |
|---|---|
| `F5` or `Cmd/Ctrl+Enter` | Play / Stop |
| `F6` | Pause |
| `F7` | Step frame forward |
| `F8` | Step frame backward |
| `Cmd/Ctrl+Shift+R` | Record mode toggle (animation) |

### 21.8 Editor — Viewport Navigation

| Shortcut | Action |
|---|---|
| `Alt+Left-drag` | Orbit camera |
| `Alt+Right-drag` or `Alt+Shift+Left-drag` | Pan camera |
| `Mouse wheel` | Zoom |
| `Cmd/Ctrl+Mouse wheel` | Adjust FOV |
| `M` | Frame selection |
| `H` | Hand tool (pan) |
| `1` (numpad) | Front view |
| `3` (numpad) | Side view |
| `7` (numpad) | Top view |
| `0` (numpad) | Camera view |
| `5` (numpad) | Toggle orthographic/perspective |

### 21.9 Editor — Hierarchy

| Shortcut | Action |
|---|---|
| `Up/Down` | Navigate tree |
| `Left/Right` | Collapse/expand |
| `Enter` | Rename |
| `Space` | Toggle visibility |
| `L` | Toggle lock |

### 21.10 AI Shortcuts

| Shortcut | Action |
|---|---|
| `Cmd/Ctrl+Shift+A` | Open AI Assistant |
| `Cmd/Ctrl+Enter` | Submit AI prompt |
| `Cmd/Ctrl+Shift+P` | Plan mode (AI) |
| `Cmd/Ctrl+Shift+G` | Generate (AI) |
| `Esc` | Cancel AI operation |

### 21.11 Shortcut Customization

All shortcuts customizable in Settings → Keybindings. Conflicts show warning. "Reset to Defaults" restores all.

### 21.12 Shortcut Display Format

In UI (tooltips, menus):
- **macOS**: `⌘N`, `⇧⌘Z`, `⌥click`
- **Windows/Linux**: `Ctrl+N`, `Shift+Ctrl+Z`, `Alt+Click`

Format uses `<kbd>` element styling:
```css
kbd {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 2px 6px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
}
```

---

## 22. Accessibility Guidelines

### 22.1 Standards Compliance

- **WCAG 2.1 Level AA** minimum, AAA where feasible
- **Section 508** compliance (US federal)
- **EN 301 549** compliance (EU)

### 22.2 Color Contrast

| Element | Dark Theme | Light Theme | High Contrast |
|---|---|---|---|
| Body text on bg | 15.8:1 ✓ AAA | 14.2:1 ✓ AAA | 21:1 ✓ AAA |
| Muted text on bg | 7.2:1 ✓ AAA | 5.8:1 ✓ AA | 12:1 ✓ AAA |
| Body text on surface | 12.4:1 ✓ AAA | 11.8:1 ✓ AAA | 18:1 ✓ AAA |
| Accent on bg | 8.6:1 ✓ AAA | 5.4:1 ✓ AA | 12:1 ✓ AAA |
| Inverse text on accent | 7.8:1 ✓ AAA | 5.6:1 ✓ AA | 15:1 ✓ AAA |

Disabled state minimum 3:1 (WCAG exception).

### 22.3 Keyboard Navigation

#### 22.3.1 Focus Order

Logical, predictable focus order:
1. Top bar (logo, menus, primary actions)
2. Left rail (mode selector)
3. Left panel (Hierarchy)
4. Center viewport (and its toolbar)
5. Right panel (Inspector)
6. Bottom panel (Console/Timeline)
7. Status bar

`Tab` moves forward, `Shift+Tab` moves backward. `Cmd/Ctrl+1..8` jumps to specific panels.

#### 22.3.2 Focus Indicators

All interactive elements show visible focus:
```css
*:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--bg-panel), 0 0 0 4px var(--accent);
}
```

Focus ring is 2px accent-colored, with 2px gap from element. Never `outline: none` without replacement.

#### 22.3.3 Skip Links

- "Skip to main content" link at top of every page (visible on first Tab)
- "Skip to viewport" link in editor
- "Skip to inspector" link in editor

### 22.4 Screen Reader Support

#### 22.4.1 ARIA Landmarks

```html
<header role="banner">            <!-- Top bar -->
<nav role="navigation">            <!-- Left rail -->
<aside role="complementary">       <!-- Side panels -->
<main role="main">                 <!-- Viewport -->
<aside role="complementary">       <!-- Inspector -->
<footer role="contentinfo">        <!-- Status bar -->
```

#### 22.4.2 ARIA Labels

All icon-only buttons have `aria-label`:
```html
<button aria-label="Save project (Ctrl+S)">
  <SaveIcon />
</button>
```

#### 22.4.3 Live Regions

- Toast notifications: `aria-live="polite"`
- Console output: `aria-live="polite"` with `aria-label="Console output"`
- AI processing status: `aria-live="polite"` with progress text
- Build progress: `aria-live="polite"`
- Error messages: `aria-live="assertive"`

#### 22.4.4 Hierarchy Tree Accessibility

```html
<ul role="tree">
  <li role="treeitem" aria-expanded="true" aria-selected="false">
    <span>Player</span>
    <ul role="group">
      <li role="treeitem">Camera</li>
    </ul>
  </li>
</ul>
```

Keyboard:
- Up/Down: Move between items
- Left: Collapse (if expanded) or move to parent (if collapsed)
- Right: Expand (if collapsed) or move to first child (if expanded)
- Enter: Select
- Space: Toggle visibility

### 22.5 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

User can also toggle this explicitly in Settings → Appearance → Reduced motion.

### 22.6 Color Blindness

- Never rely on color alone to convey information
- Always pair color with text, icon, or shape
- Axis labels (X/Y/Z) use both color AND letter
- Status indicators use both color AND icon (e.g., red circle with white X)
- Test with Coblis simulator for protanopia, deuteranopia, tritanopia

### 22.7 Cognitive Accessibility

- **Consistent navigation**: Same panels in same locations across workspaces
- **Predictable behavior**: Same action = same shortcut everywhere
- **Error prevention**: Confirmation dialogs for destructive actions
- **Error recovery**: Clear error messages with suggested fixes
- **No time limits**: All tasks can be completed at user's pace (except multiplayer games, which have their own rules)

### 22.8 Motor Accessibility

- All functions accessible via keyboard
- No double-click-only interactions (always a single-click alternative)
- Click targets minimum 32x32px (Comfortable density) or 44x44px (touch)
- Drag-and-drop always has a keyboard alternative
- Sticky keys support for modifier combinations

### 22.9 Seizure Prevention

- No flashing animations faster than 3Hz
- No parallax effects that could trigger motion sickness
- Reduced motion respected

### 22.10 Internationalization Readiness

- All UI strings externalized (not hardcoded)
- Text direction support (LTR initially, RTL ready)
- No text baked into images
- Date/time/number formatting via Intl API
- Font stack supports CJK characters (via system fallbacks initially)

---

## Appendix A: Design Tokens Reference

All design tokens are defined as CSS custom properties on `:root`, themed via `data-theme`, `data-accent`, and `data-density` attributes on `<html>`.

```html
<html
  data-theme="dark"
  data-accent="teal"
  data-density="comfortable"
>
```

The full token list is maintained in `packages/design-tokens/src/index.ts` as the canonical source. CSS variables are generated from this source.

---

## Appendix B: Component Inventory

The complete list of UI components to be implemented in Milestone 1:

### Primitives (shadcn/ui-based)
Button, IconButton, Input, NumberInput, Vector3Input, Select, Checkbox, Toggle, Slider, Tooltip, Popover, Dialog, Modal, Toast, Menu, ContextMenu, DropdownMenu, Tabs, ScrollArea, Separator, Kbd, Badge, Avatar, Progress, Skeleton, Spinner, Switch

### Layout Components
EditorShell, TopBar, StatusBar, LeftRail, DockableLayout, PanelFrame, PanelTabBar, PanelHeader, PanelContent, EmptyState, SplitView, ResizablePanel

### Editor Components
HierarchyPanel, HierarchyTree, HierarchyTreeItem, InspectorPanel, InspectorSection, InspectorField, ViewportPanel, ViewportToolbar, AssetBrowser, AssetCard, AssetGrid, AssetList, TimelinePanel, TrackList, TimeRuler, Keyframe, CurveEditor, AIAssistantPanel, AIChatMessage, AIPlanCard, AIInput, VisualScriptCanvas, NodeGraph, BuildTargetList, BuildProgress

### Dashboard Components
DashboardHeader, DashboardHero, QuickActionCard, ProjectGrid, ProjectCard, TemplateGallery, TemplateCard, ActivityFeed, EmptyDashboard

### Dialog Components
NewProjectDialog, OpenProjectDialog, SettingsDialog, CommandPalette, BuildPublishDialog, AssetImportDialog, AIPlanReviewDialog, ConfirmDialog, AboutDialog, KeybindingEditor

---

## Appendix C: Change Log

| Version | Date | Changes |
|---|---|---|
| 1.0.0 | 2026-07-28 | Initial document. Synthesized from three approved UI concepts (Whimsy Forge, Next Wave, Deep Void). Comprehensive specification covering all surfaces, design system, and accessibility. |

---

**End of UI Specification.**

This document is the single source of truth for all Aether Studio user interface decisions. Any UI change requires an update to this document first, then implementation. No exceptions.
