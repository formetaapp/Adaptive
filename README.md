# Aether Studio

> **The Canva of game development.**
> AI-powered visual game creation platform for building 2D and 3D games with drag-and-drop editing, AI prompt-to-game generation, and one-click multi-platform export.

## Repository Status

**Current milestone**: M1 — Application Shell (in progress)
**Baseline commit**: `Initial Architecture + UI Specification`

## Project Structure

```
aether-studio/
├── apps/
│   └── web/                      # Next.js 16 application
├── packages/
│   └── design-tokens/            # Shared design tokens (from UI_SPECIFICATION.md)
├── docs/                         # Internal docs (ADRs, RFCs — added in future milestone)
├── UI_SPECIFICATION.md           # Single source of truth for all UI
├── Cargo.toml                    # (future) Rust workspace
├── package.json                  # pnpm workspace root
├── pnpm-workspace.yaml
├── turbo.json                    # Build orchestration
├── tsconfig.base.json            # Shared TS config
└── README.md
```

## Architecture

See the approved architecture document (committed in baseline). Summary:

- **Editor shell**: Next.js 16 + React 19 + Tailwind 4 + shadcn/ui
- **UI state**: Zustand (ephemeral)
- **Engine state** (future): Rust → WASM + CRDT
- **Renderer** (future): WebGPU (3D) + WebGL2 (2D)
- **Physics** (future): Rapier
- **Plugin system** (future): WASM sandbox
- **Native builds** (future): Tauri

## Roadmap (MVP-first)

| Milestone | Status | Scope |
|---|---|---|
| **M1 — Application Shell** | 🚧 In progress | Dashboard, editor shell, dockable layout, theme system, command palette, settings, empty editor |
| M2 — Core Editor | ⏳ Pending | Scene hierarchy, inspector, 2D/3D viewport, gizmos, camera, asset browser |
| M3 — Runtime & Rendering | ⏳ Pending | Runtime, render pipeline, camera, materials, lighting, scene playback |
| M4 — Animation & Logic | ⏳ Pending | Timeline, animation system, visual scripting, basic physics |
| M5 — AI | ⏳ Pending | AI assistant, prompt-to-game, asset/code/script generation |
| M6 — Build & Export | ⏳ Pending | Build pipeline, web/desktop/mobile export, packaging, deployment |

After MVP stability: progressive migration to Rust + WASM with CI/CD, ADRs, and enterprise infrastructure.

## Development

```bash
pnpm install      # Install dependencies
pnpm dev          # Start dev server (apps/web)
pnpm build        # Production build
pnpm typecheck    # TypeScript check (strict)
pnpm lint         # ESLint
pnpm test         # Run tests
```

**Requirements**: Node.js ≥ 20, pnpm ≥ 9.

## Source of Truth

All UI must conform to [`UI_SPECIFICATION.md`](./UI_SPECIFICATION.md). Any UI change requires a spec update first.

## License

UNLICENSED — Proprietary. All rights reserved.
