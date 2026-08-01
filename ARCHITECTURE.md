# Aether Studio — Architecture

> **Status**: Approved · Implementation-Active
> **Version**: 1.0.0
> **Last updated**: 2026-07-28
> **Scope**: This document is the *implementation-focused* condensation of the full approved architecture. For the complete architectural reasoning (alternatives considered, failure modes, ADR-level detail), see `DECISIONS.md` and the original architecture conversation.

---

## Table of Contents

1. [Core Architecture](#1-core-architecture)
2. [Rendering](#2-rendering)
3. [Runtime](#3-runtime)
4. [ECS (Entity-Component-System)](#4-ecs-entity-component-system)
5. [Asset Pipeline](#5-asset-pipeline)
6. [Plugin System](#6-plugin-system)
7. [State Management](#7-state-management)
8. [AI Architecture](#8-ai-architecture)
9. [Build Pipeline](#9-build-pipeline)
10. [Future Rust/WASM Migration](#10-future-rustwasm-migration)

---

## 1. Core Architecture

### 1.1 System Topology

Aether Studio follows a **three-tier architecture** with strict boundaries:

```
┌─────────────────────────────────────────────────────────────┐
│  Tier 1 — Editor UI (TypeScript / React / Next.js)         │
│  • Dashboard, editor shell, panels, dialogs                │
│  • Zustand stores for ephemeral UI state                   │
│  • Calls engine ONLY via typed command bus                 │
└─────────────────────────────────────────────────────────────┘
                            │
                  (future) typed command bus
                            │
┌─────────────────────────────────────────────────────────────┐
│  Tier 2 — Engine Core (Rust → WASM)                        │
│  • Scene graph, ECS, renderer, physics, animation          │
│  • CRDT layer for real-time co-edit                        │
│  • Plugin sandbox host                                     │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│  Tier 3 — Cloud Services (optional, async)                 │
│  • AI inference, asset CDN, multiplayer relay, build cloud │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 The "Canva Mandate" — Five Invariants

Every architectural decision is judged against one question: *does this make game creation feel like Canva while shipping like Unity?*

| # | Invariant | What it forces |
|---|-----------|----------------|
| I1 | Natural language is an editor (not a chatbot) | AI has write access via a typed tool-call API, not free-text suggestions |
| I2 | Drag-and-drop is the primary surface | Scene graph, components, assets, scripts must all be node-based and visually addressable |
| I3 | Engine complexity is hidden, not removed | Internal ECS, WebGPU, WASM physics — users never see these words |
| I4 | The platform deploys for you | One-click publish to web; one-click package for desktop/mobile |
| I5 | The document is real-time collaborative | CRDT scene graph from day one |

### 1.3 Current Implementation State (MVP-First Strategy)

Per the approved MVP-first roadmap, **Tier 2 is implemented in TypeScript for the MVP**, with a planned migration to Rust + WASM after stability.

| Tier | MVP (Milestones 1–6) | Post-MVP (Rust migration) |
|---|---|---|
| Tier 1 — Editor UI | ✅ TypeScript / React / Next.js 16 | Unchanged |
| Tier 2 — Engine Core | TypeScript modules (renderer = WebGL2, physics = rapier-wasm, ECS = TS) | Rust crates compiled to WASM, exposed via `wasm-bindgen` |
| Tier 3 — Cloud | Optional, async, adapter-pattern | Unchanged |

The **architecture does not change** during migration — only the implementation language of Tier 2. The command bus contract between Tier 1 and Tier 2 stays identical, so the editor UI code is unchanged.

### 1.4 Folder Structure (High-Level)

```
aether-studio/
├── apps/
│   └── web/                          # Next.js 16 app (Tier 1)
├── packages/
│   └── design-tokens/                # Canonical design tokens
├── crates/                           # (future) Rust workspace — Tier 2
├── plugins/                          # (future) First-party plugins
├── templates/                        # (future) Starter game templates
├── docs/                             # Internal docs (ADRs, RFCs)
└── tests/                            # (future) Cross-lang contract tests
```

See `PROJECT_STRUCTURE.md` for the complete folder-level reference.

---

## 2. Rendering

### 2.1 Decision: Dual Renderer

| Path | Technology | Used For |
|---|---|---|
| 2D | WebGL2 (Canvas2D fallback) | 2D scenes, sprites, 2D UI |
| 3D | WebGPU (WebGL2 fallback) | 3D scenes, meshes, lighting, post-processing |

A scene is **either 2D or 3D** (set at creation, changeable via conversion pass). Mixed scenes (3D world with 2D UI overlay) use both renderers, with the UI layer in a separate render pass.

### 2.2 Renderer Architecture

- **Data-driven render graph** — passes are declared as nodes; engine topologically sorts and culls unused passes. Lets plugins register custom post-process passes.
- **Materials are node graphs, not shader files** — users see Material panels (Canva-style). Internally compiles to WGSL with feature flags (`HAS_NORMAL_MAP`, `ALPHA_CLIP`). Shader cache keyed by these flags.
- **Bind group layout cache** — WebGPU bind groups are expensive to create; cache by layout signature. Addressed on day one.
- **GPU-driven culling for 3D** — Compute shader reads instance buffer, writes draw-indirect buffer. Handles 100k+ instances without CPU round-trips.
- **2D uses batched sprite renderer with auto-atlasing** — 50k sprites per frame at 60fps on mid hardware is the target.

### 2.3 Camera & Viewport

- Editor viewport is a *window into the runtime scene*, not a runtime camera
- Editor camera can fly/orbit/snap-to-object without affecting game logic
- Runtime cameras are entities the game controls
- Play mode swaps editor camera for runtime camera seamlessly

### 2.4 MVP Implementation Note

For the MVP (Milestones 2–3), the renderer is implemented in TypeScript using:
- 2D: Native Canvas2D / WebGL2 via thin abstractions
- 3D: WebGL2 with a deferred migration to WebGPU

This avoids the WASM bridge complexity during MVP. Post-MVP, the renderer migrates to Rust + `wgpu` crate compiled to WASM.

---

## 3. Runtime

### 3.1 Game Loop

```rust
// Pseudocode for the runtime loop (MVP: TypeScript, post-MVP: Rust)
fn game_loop(dt: Duration) {
    // 1. Fixed timestep for physics + gameplay logic (deterministic)
    accumulator += dt;
    while accumulator >= FIXED_DT {  // FIXED_DT = 1/60
        input_fixed_tick();
        scripts_fixed_tick();
        physics_step(FIXED_DT);
        netcode_fixed_tick();
        accumulator -= FIXED_DT;
    }

    // 2. Variable timestep for rendering + audio
    let alpha = accumulator / FIXED_DT;  // interpolation factor
    interpolate_transforms(alpha);
    render_frame();
    audio_tick(dt);
}
```

**Why deterministic?**
1. **Replays and netcode** — Deterministic simulation enables rollback netcode (GGPO model).
2. **AI reproducibility** — When an AI-generated game has a bug, we replay the exact same simulation.

### 3.2 Three-State Fork Model

When the user hits Play, the editor **forks** the engine scene graph into a fresh ECS world:

```
Editor State (CRDT, persistent)
        │
        │ fork() on Play
        ▼
Runtime State (ECS world, ephemeral)
        │
        │ discard() on Stop
        ▼
   (discarded)
```

Editing and play-testing have different invariants:
- Editing needs CRDT-mergeable structures
- Play needs raw speed and determinism

Forking lets each optimize independently.

### 3.3 Sandboxing

User-generated scripts run in a sandbox:
- **Visual scripts** compile to WASM bytecode, run in our VM, no host access
- **TypeScript components** (advanced users) compile to WASM, run in `wasmtime` sandbox with capability-scoped imports
- Network access only if the project declares it
- Filesystem access: scoped to project assets only

A misbehaving script cannot crash the editor — only its own runtime, which we discard on Stop.

### 3.4 Hot Reload

While playing, the user can edit scene/script/asset. Changes flow through the bridge as `scene.changed` events. Runtime applies them via a schema-aware patcher:
- Component added/removed: instant
- Property changed: instant
- Script recompiled: full VM reload (preserves entity state via serialization)

---

## 4. ECS (Entity-Component-System)

### 4.1 Decision: Hybrid ECS + Entity-Component-Tree

Traditional engines use either:
- **Pure tree** (Unity old GameObject, Blender scene): intuitive but slow
- **Pure ECS** (Unity DOTS, Bevy, Unreal Mass): fast but loses hierarchy intuition

Aether uses a **hybrid**: an ECS world (storage + systems) wrapped in a tree (user-facing model).

### 4.2 Node-Component Distinction

To preserve Canva-grade simplicity (I3), ECS is hidden from users. User-facing model:

> A **Scene** contains **Nodes**. A Node has **Components** (Mesh, Camera, Light, Script, Collider, Audio Source, Particle Emitter, etc.). Nodes can be parented to form a tree.

Internally:
- Each Node = an ECS Entity
- Each Component = an ECS Component (struct)
- Parent/child = an ECS relationship
- Systems iterate over components, not the tree

This gives ECS speed (cache-friendly iteration, parallel systems) while users see a familiar tree.

### 4.3 Component Categories

| Family | Components |
|---|---|
| Transform | Transform, RectTransform (2D/UI) |
| Rendering | MeshRenderer, SpriteRenderer, Camera, Light, ParticleEmitter, SkinnedMeshRenderer |
| Physics | RigidBody, Collider, Joint, RaycastSensor |
| Logic | VisualScript, ScriptComponent, Tag, StateMachine |
| Audio | AudioSource, AudioListener, ReverbZone |
| Animation | Animator, SpriteAnimator, TimelinePlayer |
| Meta | Metadata, Constraints |

### 4.4 Component Design Rules

1. **Components are data, not behavior** — behavior lives in systems
2. **Components are serializable** — round-trip through CRDT and `.aether` file
3. **Components are inspectable** — Inspector auto-generates UI from schema
4. **Components are versioned** — schema version with bidirectional migrations

### 4.5 User-Facing Naming

Internally `RigidBody` → user-facing "Physics Body". Internally `SkinnedMeshRenderer` → user-facing "3D Character". A terminology translation layer (JSON map) hides engine jargon.

### 4.6 MVP Implementation

For the MVP, ECS is implemented in TypeScript using a lightweight custom ECS (or `becs` library). Post-MVP, migrates to `bevy_ecs` (Rust, compiled to WASM). The TS API surface mirrors the future Rust API to make migration mechanical.

---

## 5. Asset Pipeline

### 5.1 Source-of-Truth + Derived Artifacts

Every asset has:
- **Source blob**: original file, never modified (lets us re-derive when platform targets change)
- **Derived artifacts**: platform-specific versions (ASTC for mobile, BC7 for desktop, Opus for web)
- **Manifest**: metadata, dependencies, hash

Mirrors Unity's `Library/` and Unreal's `DerivedDataCache/`.

### 5.2 Pipeline Stages

```
Ingest → Process → Store → Runtime Fetch
```

**Ingest**: Detect type (image/mesh/audio/font), read metadata.

**Process** (per type):
- Image: decode → atlas → mip → compress (BC/ASTC/ETC)
- Mesh: optimize → decimate → LOD chain → tangents
- Audio: decode → resample → transcode (Opus/AAC)
- Font: subset → SDF atlas
- Animation: retarget → compress

**Store**: Source blob + derived artifacts + manifest.

**Runtime fetch**: Stream from CDN or local cache, decode on worker thread, upload to GPU.

### 5.3 AI-Generated Assets

AI-generated textures, meshes, audio go through the same pipeline. Addition: a **provenance stamp** in the manifest (model used, prompt, seed) for moderation and licensing clarity.

### 5.4 MVP Implementation

MVP uses JS codecs where possible (image via browser APIs, audio via Web Audio). Heavy codecs (Basis Universal, meshoptimizer) deferred to post-MVP WASM. For MVP, assets are stored as-is in IndexedDB; no platform-specific derivation.

---

## 6. Plugin System

### 6.1 Decision: WASM Plugins with Capability-Based Permissions

| Aspect | Choice |
|---|---|
| Plugin format | WASM module |
| Sandbox | WASM (no DOM/network/filesystem access by default) |
| Languages | Any that compile to WASM (Rust, C, C++, AssemblyScript, Zig) |
| Distribution | Public marketplace (signed), private (per-org), local dev |
| UI | Plugins ship React components as separate JS bundle, sandboxed React root |

### 6.2 Capabilities

Plugin manifest declares capabilities:

```toml
[plugin]
name = "particle-system-pro"
version = "1.0.0"

[capabilities]
scene = ["read", "write"]
assets = ["read"]
render = ["register_pass"]
ui = ["inspector_panel", "toolbar_button"]
network = []
filesystem = ["project_assets"]
```

Host enforces at the WASM import boundary — a plugin without `network` capability literally has no `fetch` import in its WASM module.

### 6.3 Resource Quotas

| Resource | Default Quota |
|---|---|
| CPU per frame | 4ms |
| Heap memory | 32 MB |
| GPU textures | 64 |
| GPU buffers | 256 |

Exceeding triggers warning → throttling → termination.

### 6.4 MVP Implementation

Plugin system ships post-MVP. MVP focuses on built-in components only. The plugin API is designed now (in `DECISIONS.md`) so the MVP doesn't preclude it.

---

## 7. State Management

### 7.1 Three Distinct State Stores

```mermaid
flowchart LR
    subgraph UI["UI State — Zustand"]
        U1[Selection]
        U2[Tool mode]
        U3[Panel layout]
        U4[Viewport camera]
        U5[Undo/redo pointers]
    end
    subgraph Engine["Engine State — CRDT"]
        E1[Scene graph]
        E2[Asset registry]
        E3[Project settings]
        E4[Plugin data]
    end
    subgraph Runtime["Runtime State — ECS World"]
        R1[ECS world]
        R2[Physics world]
        R3[Script heap]
        R4[Input state]
    end
    UI -- "commands (UI→Engine)" --> Engine
    Engine -- "events (Engine→UI)" --> UI
    Engine -- "fork on Play" --> Runtime
    Runtime -- "telemetry only" --> UI
```

### 7.2 UI State (Zustand + Immer)

- **Ephemeral**: lost on refresh
- Includes selection, current tool, panel layout, viewport camera, undo/redo pointers
- Implemented as 6 stores (see `PROJECT_STRUCTURE.md` §apps/web/src/stores)

### 7.3 Engine State (CRDT)

- **Persistent**: serialized to `.aether`
- Includes scene graph, asset registry, project settings
- Source of truth — UI is a projection
- CRDT (Automerge-style) enables multi-user edit + offline merge

### 7.4 Runtime State (ECS World)

- Forked from engine state on Play
- Lives in Rust ECS (post-MVP) or TS ECS (MVP)
- Discarded on Stop
- Deterministic for replay/netcode

### 7.5 The Bridge — Command Bus + Event Stream

UI talks to engine through **one channel only**: a typed command bus.

```typescript
type Command =
  | { type: 'scene.addNode'; parentId: NodeId; node: NodeSpec }
  | { type: 'scene.setProperty'; nodeId: NodeId; path: string; value: JSONValue }
  | { type: 'scene.delete'; nodeIds: NodeId[] }
  | { type: 'asset.import'; file: File; options: ImportOptions }
  | { type: 'ai.executePlan'; plan: AIPlan }
  | { type: 'build.export'; target: BuildTarget }
  | ...
```

Every mutation goes through the command bus. This gives us:
- **Undo/redo** for free
- **AI tool-calls** map to the same commands
- **Network sync** — commands are the unit of replication
- **Audit trail**

### 7.6 MVP Implementation

For MVP, the "engine state" lives in Zustand stores alongside UI state (no WASM bridge yet). The command bus pattern is preserved in TypeScript — when Rust/WASM arrives, only the bus's destination changes.

---

## 8. AI Architecture

### 8.1 The "Plan, Don't Stream" Principle

AI never executes actions directly. It generates a **Plan** (typed, structured object). The plan is shown with a diff preview. The user accepts, rejects, or edits. Only then does the plan execute as a batch of engine commands.

```typescript
type AIPlan = {
  id: PlanId
  intent: string  // "Add a health bar above the player"
  steps: AIAction[]
  riskLevel: 'safe' | 'moderate' | 'destructive'
  diffPreview: SceneDiff
}
```

**Why?**
- Plans are reviewable (Canva principle: never surprise the user)
- Plans are undoable as a single unit
- Plans are auditable — logged for debugging and fine-tuning
- Plans compose — complex tasks break into sub-plans

### 8.2 Model Routing

Different tasks use different models:

| Task | Model | Why |
|---|---|---|
| Intent classification | Local small model (Phi-3 via ONNX+WebGPU) | Sub-100ms latency, no network |
| Plan generation | GPT-4-class LLM (cloud) | Reasoning + tool schema |
| Code completion | Local CodeLlama or cloud | Latency-sensitive |
| Texture/sprite | Flux / SDXL (cloud) | Best quality |
| 3D mesh | Meshy / Tripo (cloud) | Specialized |
| Voice | ElevenLabs | Best quality |
| Music | Suno | Best quality |
| In-game NPC dialog | Local Llama 3 8B + cloud fallback | Latency-sensitive at runtime |

Model-agnostic via adapter pattern — swap providers without changing orchestrator.

### 8.3 Local + Cloud Split

- **Local**: small models for hot loops (intent, code completion, NPC behavior). Privacy + latency.
- **Cloud**: large models for heavy lifting (image/3D/audio gen).

### 8.4 Prompt-to-Game Pipeline

User types: "Make a 2D platformer where I'm a robot collecting gears in a factory."

```
1. Genre + scope classifier (local)
2. Game design brief (LLM)
3. Asset list (LLM) → parallel asset generation (cloud models)
4. Scene structure plan (LLM)
5. Script plan (LLM) → visual script graphs (LLM tool calls)
6. Assemble scene
7. Auto-playtest (run sim, check for crashes)
8. Present playable game
```

Total time: 30–90 seconds for a full game.

### 8.5 Agent-Assisted Editing

For fine edits, AI operates as a tool-calling agent. Tools hit the same command bus as a human editor. Same architecture as Cursor's agent mode — but the "code" is a scene graph, not text.

### 8.6 MVP Implementation

MVP AI (Milestone 5) uses cloud LLM only via adapters. Local model support deferred to post-MVP. Plan-execute loop is fully implemented in TypeScript.

---

## 9. Build Pipeline

### 9.1 Targets

| Target | Format | Mechanism |
|---|---|---|
| Web | Static HTML+JS+WASM bundle | esbuild + WASM opt + CDN upload |
| Windows | `.exe` + assets | Tauri bundler |
| macOS | `.app` + `.dmg` | Tauri bundler + notarization |
| Linux | `.AppImage` + `.deb` | Tauri bundler |
| Android | `.apk` + `.aab` | Tauri Mobile (or Capacitor fallback) |
| iOS | `.ipa` | Tauri Mobile (or Capacitor fallback) |

### 9.2 Build Process

```
Validate → Tree-shake → Bundle WASM → Bundle TS → Package assets
        → Strip editor-only code → Compress → Sign → Output
```

### 9.3 Incremental Builds

Builds cached by content hash. Rebuilding after a small script change reuses asset package, WASM core, only re-bundles script layer. Sub-5-second iterative builds for web target.

### 9.4 Cloud Build

Native builds (especially iOS) require Mac hardware. Cloud build workers (Cloudflare Workers + Mac minis for iOS) let browser-only users ship to all platforms.

### 9.5 MVP Implementation

MVP build pipeline (Milestone 6) supports Web + Windows + Android:
- Web: static export from Next.js, served via Cloudflare Pages
- Windows: Tauri shell wrapping the web build
- Android: Tauri Mobile (beta) or Capacitor fallback

macOS/Linux/iOS ship post-MVP.

---

## 10. Future Rust/WASM Migration

### 10.1 Why Migrate?

After MVP stability, performance-critical systems move to Rust + WASM:

| Reason | Affected Systems |
|---|---|
| Deterministic memory layout (no GC pauses) | Scene graph, ECS, physics |
| Predictable performance | Renderer, animation, hot loops |
| Cross-language safety | Plugin sandbox (WASM-native) |
| WASM-native codecs | Asset pipeline (Basis, meshoptimizer, Opus) |

### 10.2 Migration Strategy

**Phase 1 — Foundation** (post-MVP, ~2 weeks):
- Set up Rust workspace (`crates/` directory)
- Implement `aether-core` (IDs, math, errors, versioning, hashing, Lamport timestamps)
- Cross-language contract tests ensure byte-exact wire format between TS and Rust

**Phase 2 — Engine Core** (~4 weeks):
- Implement `aether-scene` (CRDT scene graph) in Rust
- Implement `aether-ecs` (using `bevy_ecs` as library)
- Replace TS implementations; command bus destination swaps from TS to WASM

**Phase 3 — Renderer** (~6 weeks):
- Implement `aether-render` in Rust using `wgpu` crate
- WGSL shaders (was GLSL in MVP)
- GPU-driven culling, compute-shader particles

**Phase 4 — Physics & Animation** (~3 weeks):
- Use Rapier (already Rust/WASM-native)
- Migrate animation system to Rust

**Phase 5 — Plugin System** (~4 weeks):
- WASM plugin host via `wasmtime`
- Capability-based permissions
- Plugin marketplace infrastructure

### 10.3 What Does NOT Migrate

| Stays TypeScript | Why |
|---|---|
| Editor UI (Tier 1) | React/Next.js is the right tool for UI |
| AI orchestrator | LLM tool-calling is easier in TS; heavy lifting is in cloud models anyway |
| Build pipeline orchestration | esbuild, Tauri are JS-native |
| Cloud services | Cloudflare Workers, edge functions are JS-native |

### 10.4 Contract Preservation

The **command bus contract** between Tier 1 (TS) and Tier 2 (engine) is identical pre- and post-migration. The editor UI code is unchanged — only the bus's destination swaps from a TS module to a WASM module.

This is why the MVP TypeScript engine is structured to mirror the future Rust API: migration becomes mechanical refactoring, not redesign.

### 10.5 Risk Mitigation

| Risk | Mitigation |
|---|---|
| WebGPU adoption stalls | WebGL2 fallback path kept alive indefinitely |
| WASM bundle size bloats | Aggressive tree-shaking, dynamic imports, optional features |
| Migration introduces regressions | Cross-language contract tests, A/B comparison harness, feature flag rollout |
| Plugin ecosystem fragments | Plugin SDK stable from day one; Rust SDK mirrors TS SDK API |

---

## Cross-References

- **`PROJECT_STRUCTURE.md`** — Folder-level reference for every module
- **`DECISIONS.md`** — Architecture Decision Log with full context/decision/consequence records
- **`CODING_STANDARDS.md`** — Implementation rules that enforce this architecture
- **`CONTRIBUTING.md`** — Workflow for contributing changes that respect this architecture
- **`UI_SPECIFICATION.md`** — Single source of truth for all UI surfaces
- **`CHANGELOG.md`** — Recorded changes per release
