# Aether Studio — Architecture Decision Log

> **Status**: Living document — new decisions appended, existing decisions never deleted (only marked `Superseded`)
> **Last updated**: 2026-07-28
> **Convention**: Each decision follows the [Michael Nygard ADR template](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

This document records every major architectural decision made for Aether Studio. Each entry contains:

- **Decision ID** — Stable identifier (`ADR-NNN`)
- **Status** — `Proposed` / `Accepted` / `Superseded by ADR-NNN` / `Deprecated`
- **Context** — Why this decision was needed
- **Decision** — What was decided
- **Consequences** — What follows from this decision (positive, negative, neutral)

---

## Table of Contents

1. [ADR-001: Rust Core Compiled to WASM](#adr-001-rust-core-compiled-to-wasm)
2. [ADR-002: Dual Renderer — WebGL2 + WebGPU](#adr-002-dual-renderer--webgl2--webgpu)
3. [ADR-003: Hybrid ECS + Tree Scene Graph](#adr-003-hybrid-ecs--tree-scene-graph)
4. [ADR-004: CRDT for Scene Graph (Automerge)](#adr-004-crdt-for-scene-graph-automerge)
5. [ADR-005: Rapier Physics (2D + 3D)](#adr-005-rapier-physics-2d--3d)
6. [ADR-006: "Plan, Don't Stream" AI Architecture](#adr-006-plan-dont-stream-ai-architecture)
7. [ADR-007: WASM Plugin Sandbox](#adr-007-wasm-plugin-sandbox)
8. [ADR-008: Tauri for Native Builds](#adr-008-tauri-for-native-builds)
9. [ADR-009: Three Discrete State Stores](#adr-009-three-discrete-state-stores)
10. [ADR-010: Typed Command Bus as Sole UI↔Engine Channel](#adr-010-typed-command-bus-as-sole-uiengine-channel)
11. [ADR-011: `.aether` File Format — ZIP + CBOR](#adr-011-aether-file-format--zip--cbor)
12. [ADR-012: Local + Cloud AI Split](#adr-012-local--cloud-ai-split)
13. [ADR-013: `bevy_ecs` as Library](#adr-013-bevy_ecs-as-library)
14. [ADR-014: Cloudflare Edge Stack](#adr-014-cloudflare-edge-stack)
15. [ADR-015: Versioned Schema with Bidirectional Migrations](#adr-015-versioned-schema-with-bidirectional-migrations)
16. [ADR-016: MVP-First Implementation Strategy](#adr-016-mvp-first-implementation-strategy)
17. [ADR-017: Next.js 16 + React 19 for Editor UI](#adr-017-nextjs-16--react-19-for-editor-ui)
18. [ADR-018: Tailwind 4 with Semantic CSS Variables](#adr-018-tailwind-4-with-semantic-css-variables)
19. [ADR-019: Zustand + Immer for UI State](#adr-019-zustand--immer-for-ui-state)
20. [ADR-020: ULID for All IDs](#adr-020-ulid-for-all-ids)
21. [ADR-021: Lucide Icons](#adr-021-lucide-icons)
22. [ADR-022: Inter + JetBrains Mono + Sora Typography](#adr-022-inter--jetbrains-mono--sora-typography)
23. [ADR-023: Single-Source-of-Truth Design Tokens Package](#adr-023-single-source-of-truth-design-tokens-package)

---

## ADR-001: Rust Core Compiled to WASM

**Status**: Accepted

### Context

Aether Studio positions itself as "the Canva of game development" — a browser-based, AI-powered visual game creation platform. The architecture must simultaneously:

1. Run in a browser (no install friction)
2. Handle 50k-node scene graphs without GC pauses
3. Provide deterministic physics for replay/netcode
4. Sandbox user-generated scripts safely
5. Support a plugin ecosystem with arbitrary third-party code

The editor UI is necessarily TypeScript/React (best-in-class tooling for complex UIs). But the engine core (scene graph, ECS, physics, renderer) has different requirements that TypeScript cannot satisfy well: V8's garbage collector introduces unpredictable pauses, the language lacks deterministic memory layout, and sandboxing arbitrary JS code in a browser is fragile.

### Decision

Implement the engine core (Tier 2) in Rust, compiled to WebAssembly. Expose to the TypeScript editor layer (Tier 1) via a typed command bus built on `wasm-bindgen`.

The Rust core lives in `crates/` (post-MVP). It is compiled to a single WASM module published as `@aether/wasm-core` to the internal registry. TypeScript packages consume it.

### Consequences

**Positive:**
- Deterministic memory layout (no GC pauses during simulation)
- Predictable performance — critical for 60 FPS rendering and netcode
- Mature WASM target with `wasm-bindgen`, `wasmtime`, SIMD support, and SharedArrayBuffer threading
- Borrow checker enforces engine/UI boundary at compile time
- Same codebase can target native (Tauri) without changes
- WASM-native physics (Rapier), codecs (Basis Universal, meshoptimizer, Opus), and rendering (`wgpu`)

**Negative:**
- Two-language stack increases onboarding complexity
- Rust compile times slower than TypeScript iteration
- Debugging across the TS/WASM boundary requires source maps
- Smaller hiring pool than pure TypeScript

**Neutral:**
- Forces a strict API boundary between editor and engine (which is good architecture anyway)

**Migration impact (per ADR-016):** The MVP implements Tier 2 in TypeScript; this ADR describes the post-MVP target state. The TypeScript implementation is structured to mirror the future Rust API so migration is mechanical refactoring, not redesign.

---

## ADR-002: Dual Renderer — WebGL2 + WebGPU

**Status**: Accepted

### Context

Aether Studio must render both 2D and 3D games with professional quality. The browser rendering landscape in 2026 offers:

- **WebGL2**: Universal support (97%+ browsers), mature ecosystem, no compute shaders
- **WebGPU**: Modern API, compute shaders, better performance, but ~70% browser support (no Safari <17, older mobile)
- **Canvas2D**: Universal, simple, slow for complex scenes

A "Canva of games" must maximize reach (works in any browser) while not capping quality (can compete with Unity-built titles). Forcing one renderer means compromising either reach or quality.

### Decision

Implement a **dual renderer**:

1. **2D path**: WebGL2 primary, Canvas2D last-resort fallback
2. **3D path**: WebGPU primary, WebGL2 fallback via a translation layer

A scene is either 2D or 3D (set at creation, changeable via conversion pass). Mixed scenes (3D world with 2D UI overlay) use both renderers, with the UI layer in a separate render pass that ignores the 3D world.

### Consequences

**Positive:**
- Maximum browser reach (WebGL2 fallback catches ~30% of users without WebGPU)
- 2D path is highly optimized (WebGL2 is more than enough for sprite rendering)
- 3D path can use WebGPU features (compute shaders for particles, GPU skinning) when available
- Clean separation: 2D and 3D codepaths don't entangle

**Negative:**
- Two renderers to maintain (more code, more bugs)
- Fallback paths are second-class citizens — they exist for reach, not for feature parity
- WebGL2 fallback for 3D loses compute shaders (limits GPU particles, GPU skinning)

**Neutral:**
- Forces abstraction at the renderer interface (which is good architecture)

---

## ADR-003: Hybrid ECS + Tree Scene Graph

**Status**: Accepted

### Context

Game engines traditionally choose between two scene graph models:

1. **Pure tree** (Unity's old GameObject hierarchy, Blender's scene): Intuitive for users, supports parent-child relationships naturally, but slow — iterating all transforms requires walking the tree, no cache locality.
2. **Pure ECS** (Unity DOTS, Bevy, Unreal Mass): Blazing fast — cache-friendly linear memory, parallel systems, but loses the intuitive hierarchy users expect. Showing a tree in the UI is a separate projection.

Aether Studio must be both performant (Unity-grade) and approachable (Canva-grade). Forcing users to understand ECS violates the "hidden complexity" invariant (I3). Forcing a pure tree caps performance.

### Decision

Use a **hybrid**: an ECS world (for storage and systems) wrapped in a tree (for the user-facing model).

- Each user-visible **Node** = an ECS Entity
- Each user-visible **Component** = an ECS Component (struct)
- Parent/child relationships = an ECS relationship (using `bevy_ecs`'s relationship API post-MVP; custom in MVP)
- Systems iterate over components, not the tree

The user always sees a tree in the Hierarchy panel. Internally, the tree is a projection of ECS entities + their parent-child relationships.

### Consequences

**Positive:**
- ECS speed (cache-friendly iteration, parallel systems) without sacrificing user intuition
- Clear mapping between user mental model and internal storage
- Component behavior is decoupled from data (pure ECS discipline)
- Easy to add new component types without touching existing systems

**Negative:**
- Two models to keep in sync (tree projection vs. ECS storage)
- Tree operations (reparent, reorder) require updating ECS relationships carefully
- CRDT encoding is more complex (must encode both entity data and relationships)

**Neutral:**
- Forces the team to maintain a clear "user terminology" vs. "engine terminology" mapping (which is good for UX consistency)

---

## ADR-004: CRDT for Scene Graph (Automerge)

**Status**: Accepted

### Context

The architecture mandates real-time collaborative editing (invariant I5 — "the document is real-time collaborative"). When two users edit the same scene simultaneously, changes must merge without conflicts. Two main approaches:

1. **Operational Transformation (OT)**: Central server serializes operations. Used by Google Docs.
2. **Conflict-free Replicated Data Types (CRDTs)**: Peers merge locally without a server. Used by Figma, Linear, Notion.

OT requires a central authority. CRDTs work peer-to-peer and offline. For an editor that must work in classrooms (30 kids on flaky wifi, offline-capable), CRDT is the right choice.

### Decision

Use **CRDT** (Automerge-style) for the scene graph. Every node, every component property, every parent-child link is a CRDT register.

Conflict resolution rules:
- Add-add of distinct entities: both win (CRDT set union)
- Add-add of same-id entity with different content: last-write-wins by Lamport timestamp
- Remove: tombstoned (CRDT OR-set semantics)
- Property writes: last-write-wins register

### Consequences

**Positive:**
- Multi-user edit without locks
- Offline edits merge cleanly on reconnect
- Undo/redo is just another CRDT peer (the local undo stack)
- No central server required for collaboration (lower operating costs)

**Negative:**
- CRDT metadata adds ~30% to scene file size
- Lamport timestamps require careful clock management
- Some operations are non-intuitive under concurrent edits (e.g., user A deletes a node while user B edits its property — the property edit is lost because the node is tombstoned)

**Neutral:**
- Forces all scene mutations to be CRDT-compatible (which is good for auditability)

**Library choice:** Automerge (over Yjs) because of native Rust support (will matter post-MVP when scene graph moves to Rust).

---

## ADR-005: Rapier Physics (2D + 3D)

**Status**: Accepted

### Context

Aether Studio needs physics for both 2D and 3D games. Options:

- **Cannon.js / Matter.js (JS, 2D) + Ammo.js (JS, 3D)**: Two codebases, two API styles, two determinism profiles. Mismatched.
- **Havok**: Excellent but no WASM build; proprietary license.
- **PhysX (NVIDIA)**: Massive, C++, no easy WASM path.
- **Rapier (Rust)**: Single physics engine with 2D and 3D variants, WASM-native, deterministic, permissive license. Maintained by Dimforge (also maintains Bevy's physics integration).
- **Custom**: Insane scope, no benefit.

### Decision

Use **Rapier 2D + Rapier 3D**, unified under one engine API. Same determinism guarantees, same WASM performance profile.

### Consequences

**Positive:**
- Single physics API across 2D and 3D
- WASM-native (no JS-to-native bridge overhead)
- Deterministic when configured correctly (enables rollback netcode)
- Active maintenance, good documentation
- Permissive license (no commercial restrictions)

**Negative:**
- Smaller community than PhysX or Havok (fewer Stack Overflow answers)
- Rapier 3D is younger than Havok/PhysX — some edge-case features missing
- Determinism requires careful configuration (no `f64` operations that differ across platforms)

**Neutral:**
- Forces the team to learn Rust eventually (which aligns with ADR-001)

---

## ADR-006: "Plan, Don't Stream" AI Architecture

**Status**: Accepted

### Context

AI in game editors can be implemented as:

1. **Direct edits**: AI modifies the scene graph directly, streaming changes as it generates them. Fast, magical, but unpredictable. Hard to undo. Hard to audit.
2. **Suggestions**: AI proposes changes as free-text suggestions; user manually applies. Safe but slow; breaks the "AI as editor" invariant (I1).
3. **Plan-execute**: AI generates a typed plan, user reviews, then plan executes as a batch of commands. Slower than direct edits, but reviewable, undoable, auditable.

For a "Canva of games", predictability beats magic. Canva's design principle is "never surprise the user". Direct AI edits surprise users constantly.

### Decision

Implement the **Plan-Don't-Stream** pattern:

1. AI generates a typed `AIPlan` object (list of `AIAction`s)
2. Plan is shown to user with a diff preview
3. User accepts, rejects, or edits the plan
4. Only on accept does the plan execute as a batch of engine commands (via the command bus — ADR-010)
5. The executed plan is a single undo unit

```typescript
type AIPlan = {
  id: PlanId;
  intent: string;
  steps: AIAction[];
  riskLevel: 'safe' | 'moderate' | 'destructive';
  diffPreview: SceneDiff;
};
```

### Consequences

**Positive:**
- User always sees what AI will do before it happens (Canva principle)
- Plans are undoable as a single unit (clean undo stack)
- Plans are auditable (logged for debugging, fine-tuning, safety review)
- Plans compose — complex tasks break into sub-plans
- Same command bus as human edits — no special "AI edit" codepath

**Negative:**
- Slower than direct edits (adds a review step)
- Some users will want "just do it" mode — we'll need an "auto-execute safe plans" setting (in `settingsStore`)
- Plan generation is harder than direct generation (requires structured output from LLM)

**Neutral:**
- Forces structured LLM output (which is good for reliability)

---

## ADR-007: WASM Plugin Sandbox

**Status**: Accepted

### Context

Aether Studio needs a plugin system for extensibility. Plugins must be able to:
- Add new component types
- Register render passes
- Extend the editor UI (panels, inspector sections)
- Run user code at runtime (in exported games)

Plugin security is critical — Aether Studio is a browser-based product, and a malicious plugin could steal user data, exfiltrate project files, or crash the editor.

Options:
- **JavaScript via `eval`**: Security nightmare, no isolation
- **iframe + postMessage**: Can't call engine APIs efficiently; high latency for every call
- **WASM plugins**: Sandboxed by default (no DOM/network/filesystem access), language-agnostic, near-native performance, portable to browser + desktop + exported games

### Decision

Implement **WASM plugins with capability-based permissions**.

- Plugins compile to WASM (any source language: Rust, C, C++, AssemblyScript, Zig)
- Plugin manifest declares required capabilities (scene read/write, network, filesystem, UI panels, etc.)
- Host enforces capabilities at the WASM import boundary — a plugin without `network` capability literally has no `fetch` import in its WASM module
- Resource quotas (CPU, memory, GPU) enforced per-plugin
- Plugins ship React UI components as a separate JS bundle, loaded into a sandboxed React root with scoped access to the engine bridge

### Consequences

**Positive:**
- Strong security boundary (capabilities enforced at compile time of the WASM module)
- Language-agnostic (plugin authors use any WASM-targeting language)
- Performance (no JS interpretation overhead)
- Portable (same plugin runs in browser editor, desktop editor, and exported games)

**Negative:**
- Plugin authors must compile to WASM (higher barrier than writing JS)
- React UI in a sandboxed root is more complex than shared React
- Resource quota enforcement adds overhead

**Neutral:**
- Forces a clean plugin SDK API (which is good for long-term stability)

---

## ADR-008: Tauri for Native Builds

**Status**: Accepted

### Context

Aether Studio must export games to Windows, macOS, Linux, Android, and iOS. The editor itself must also have a desktop version (for offline use, native file access, real GPU access).

Options for native wrapping:
- **Electron**: Mature, large binaries (~150 MB), includes Chromium, high memory usage
- **Tauri**: Uses native webview (WebKit, WebView2), small binaries (~10 MB), Rust-based, supports mobile (Tauri Mobile in beta)
- **PWA**: Browser-only, no native file access, limited offline
- **Custom native shell**: Maximum effort, no benefit

### Decision

Use **Tauri** for both:
1. Desktop editor shell (wraps the Next.js web app for native file dialogs, real GPU, offline-first)
2. Native game export targets (Windows, macOS, Linux, Android, iOS)

### Consequences

**Positive:**
- Small binary sizes (~10 MB vs Electron's ~150 MB)
- Native webview = better performance, lower memory
- Rust core aligns with ADR-001 (Tauri's backend is Rust)
- Mobile support (Tauri Mobile) covers Android and iOS with the same codebase

**Negative:**
- Tauri Mobile is newer (beta) — may have rough edges for Android/iOS export
- Different webviews across platforms (WebKit on macOS/iOS, WebView2 on Windows, WebKitGTK on Linux) — minor rendering differences
- Smaller ecosystem than Electron (fewer plugins, fewer Stack Overflow answers)

**Neutral:**
- Forces the team to test on all platforms (which is necessary anyway)

---

## ADR-009: Three Discrete State Stores

**Status**: Accepted

### Context

Game editors have multiple types of state with different lifecycles:

1. **UI state**: selection, panel layout, viewport camera — ephemeral, lost on refresh, needs to be reactive for React
2. **Engine state**: scene graph, asset registry, project settings — persistent, serialized to `.aether` file, must be CRDT-mergeable for multiplayer
3. **Runtime state**: ECS world, physics world, script heap — ephemeral during Play, discarded on Stop, must be deterministic

Conflating these is the #1 architectural mistake game editors make. Putting scene graph in React state causes GC pauses. Putting UI state in the engine prevents fast iteration. Putting runtime state in either prevents determinism.

### Decision

Maintain **three discrete state stores** with strict boundaries:

1. **UI State** — Zustand + Immer. Ephemeral. Lives in React.
2. **Engine State** — Rust + CRDT (post-MVP) / TypeScript + CRDT (MVP). Persistent. Source of truth.
3. **Runtime State** — ECS World (`bevy_ecs` post-MVP / custom TS ECS MVP). Ephemeral. Deterministic.

UI talks to engine via the command bus (ADR-010). Engine forks to runtime on Play. Runtime is discarded on Stop.

### Consequences

**Positive:**
- Each store optimizes for its own concerns (UI for reactivity, engine for mergeability, runtime for speed)
- Clear boundaries prevent the "everything is reactive" performance trap
- Determinism is preserved (runtime state is pure, no React effects in the simulation loop)
- Undo/redo is straightforward (command bus records every mutation)

**Negative:**
- Three stores to keep coherent (more code, more potential for drift)
- UI must subscribe to engine events (extra layer of indirection)
- Hot reload (editing while playing) requires careful state syncing

**Neutral:**
- Forces explicit data flow (which is good for debugging)

---

## ADR-010: Typed Command Bus as Sole UI↔Engine Channel

**Status**: Accepted

### Context

With three discrete state stores (ADR-009), there must be a clear protocol for how UI state and engine state communicate. Options:

1. **Direct WASM calls**: UI calls engine functions directly. Fast, but couples UI to engine internals. No audit trail. Hard to undo. Hard to sync over network.
2. **Event bus**: Loose pub/sub. Flexible, but untyped. Hard to trace data flow. No guarantee of ordering.
3. **Command bus**: UI sends typed commands; engine emits typed events. Single channel. Every mutation is recorded. Commands can be undone, replayed, synced over network.

A command bus is the standard pattern in professional editors (Unity, Unreal, Figma all use it internally).

### Decision

Implement a **typed command bus** as the sole communication channel between UI and engine:

- UI → Engine: typed `Command` objects (`{ type: 'scene.addNode'; ... }`)
- Engine → UI: typed `Event` objects (`{ type: 'scene.changed'; patch: CRDTPatch }`)
- Every mutation goes through the bus (no direct engine API calls from UI)
- Commands are recorded for undo/redo
- Commands are the unit of network sync (CRDT operations derived from commands)

```typescript
type Command =
  | { type: 'scene.addNode'; parentId: NodeId; node: NodeSpec }
  | { type: 'scene.setProperty'; nodeId: NodeId; path: string; value: JSONValue }
  | ...
```

### Consequences

**Positive:**
- Undo/redo for free (every command is reversible)
- AI tool-calls map to the same commands (ADR-006)
- Network sync — commands are the unit of replication
- Audit trail for debugging and analytics
- Single place to add cross-cutting concerns (logging, validation, throttling)

**Negative:**
- Indirection (UI can't directly call engine methods)
- Verbose (every operation needs a command type)
- Performance overhead (command object allocation + dispatch)

**Neutral:**
- Forces explicit operation types (which is good for documentation and refactoring)

---

## ADR-011: `.aether` File Format — ZIP + CBOR

**Status**: Accepted

### Context

Aether Studio projects must be saved to a single file that users can share, version-control, and open on any device. The format must:

- Be self-contained (scene + assets + scripts + history)
- Support efficient binary encoding (large projects)
- Be debuggable (developers can inspect contents)
- Support incremental updates (don't rewrite the whole file on every save)
- Use open standards (no proprietary lock-in)

Options:
- **Custom binary format**: Maximum efficiency, zero debuggability, maximum effort
- **JSON**: Debuggable, but huge files (no binary blob support)
- **SQLite**: Powerful, but binary blob, not human-readable, overkill for project files
- **ZIP + JSON**: Debuggable, standard, supports binary blobs (assets), decent compression
- **ZIP + CBOR**: Same as ZIP+JSON but binary (50% smaller, faster to parse)

### Decision

The `.aether` file is a **ZIP archive** containing **CBOR-encoded** scene data plus raw asset files:

```
my-game.aether (ZIP)
├── manifest.json          # Project metadata, version, refs (JSON for debuggability)
├── scene.cbor             # Scene graph (CRDT-encoded, CBOR)
├── assets/
│   ├── textures/
│   ├── meshes/
│   ├── audio/
│   └── index.json
├── scripts/
│   ├── visual/
│   └── ts/
├── plugins/
│   └── installed.json
├── history/               # CRDT op log
└── thumbnails/
```

### Consequences

**Positive:**
- Self-contained (everything in one file)
- Standard ZIP tools can inspect contents (developers can `unzip` and debug)
- CBOR is 50% smaller than JSON with faster parsing
- Supports binary blobs (assets stored as-is, no base64 encoding)
- Open standards (no proprietary format risk)

**Negative:**
- ZIP doesn't support true random access (must read whole file)
- CBOR is less debuggable than JSON (need a CBOR inspector)
- Full save on every persist (no incremental updates within a file)

**Neutral:**
- Forces clean separation of scene data vs. assets (which is good for streaming)

---

## ADR-012: Local + Cloud AI Split

**Status**: Accepted

### Context

AI in Aether Studio has two latency profiles:

1. **Hot loops** (intent classification, code completion, NPC dialogue at runtime): Need sub-100ms latency. Privacy concerns (sending every keystroke to cloud).
2. **Heavy generation** (image, 3D mesh, music): Need significant compute. Specialized models. Latency acceptable (seconds).

Running everything in the cloud is expensive and latency-sensitive. Running everything locally is impossible (browser can't run a 7B LLM well, can't run Stable Diffusion at all).

### Decision

Split AI between **local** and **cloud**:

- **Local** (in browser via ONNX Runtime Web + WebGPU execution provider):
  - Intent classification (Phi-3 small)
  - Code completion (CodeLlama small)
  - In-game NPC behavior (Llama 3 8B quantized)
- **Cloud** (via adapters, model-agnostic):
  - Plan generation (GPT-4-class LLM)
  - Image generation (Flux, SDXL)
  - 3D mesh generation (Meshy, Tripo)
  - Voice (ElevenLabs)
  - Music (Suno)

### Consequences

**Positive:**
- Hot loops are fast (no network round-trip)
- Privacy preserved for sensitive operations (local models never leave the device)
- Offline-first (local AI works without internet)
- Cloud models can be swapped without changing orchestrator (adapter pattern)

**Negative:**
- Initial download of local models (~500 MB) — must be lazy-loaded
- WebGPU not available everywhere — local AI falls back to cloud on unsupported browsers
- Two execution paths to maintain (local + cloud)

**Neutral:**
- Forces a model-agnostic AI architecture (which is good for vendor independence)

---

## ADR-013: `bevy_ecs` as Library

**Status**: Accepted

### Context

Post-MVP, the engine core moves to Rust (ADR-001). The ECS is the heart of the runtime. Options:

- **Custom ECS**: Maximum control, maximum effort, maximum bugs
- **`bevy_ecs` crate**: Mature, parallel system scheduling, good WASM support, used by Bevy engine
- **`specs` crate**: Older, less actively maintained, simpler
- **`hecs` crate**: Even simpler, less features

We don't need the full Bevy engine (renderer, audio, etc.) — just the ECS.

### Decision

Use **`bevy_ecs`** as a library (not the full Bevy engine). Import only the ECS crate; build our own renderer, physics (Rapier), audio, etc. on top.

### Consequences

**Positive:**
- Mature ECS with parallel system scheduling
- Active maintenance, good documentation
- Optional features can be disabled (minimal compile time)
- Future path to full Bevy integration if desired

**Negative:**
- `bevy_ecs` API can change between Bevy versions (pinning required)
- Larger dependency than a minimal custom ECS
- Some Bevy-specific concepts leak (e.g., `Component` trait, `Resource` type)

**Neutral:**
- Forces the team to learn Bevy's ECS patterns (which is good for hiring Bevy devs)

---

## ADR-014: Cloudflare Edge Stack

**Status**: Accepted

### Context

Aether Studio's backend needs:
- Static asset hosting (CDN)
- Edge compute (auth, project metadata)
- Real-time collaboration relay (for CRDT sync)
- Build workers (for cloud builds)
- Durable storage (project files)

Options:
- **AWS (S3 + Lambda + DynamoDB + CloudFront)**: Mature, complex, slow cold starts
- **Vercel + Vercel KV/Postgres**: Simple, but limited to Next.js patterns
- **Cloudflare (Pages + Workers + R2 + Durable Objects + D1)**: Edge-first, fast cold starts, Durable Objects perfect for room-based sync
- **Self-hosted**: Maximum control, maximum ops burden

### Decision

Use **Cloudflare's edge stack**:

- **Cloudflare Pages**: Static hosting for marketing site and web app
- **Cloudflare Workers**: Edge compute for API routes
- **Cloudflare R2**: Object storage for project files and assets (S3-compatible, no egress fees)
- **Cloudflare Durable Objects**: Room-based real-time collaboration (one DO per project room)
- **Cloudflare D1**: Edge SQLite for project metadata
- **Cloudflare Workers AI**: For server-side AI inference (when needed)

### Consequences

**Positive:**
- Edge-first = low latency globally
- Durable Objects are perfect for room-based multiplayer (one DO per room = horizontal scaling for free)
- No egress fees on R2 (major cost savings vs S3)
- Fast cold starts (Workers spin up in <50ms)
- Simpler ops than AWS

**Negative:**
- Vendor lock-in (Cloudflare-specific APIs)
- Durable Objects have a 1 GB storage limit per object (large projects need sharding)
- D1 is newer than DynamoDB — fewer production battle scars

**Neutral:**
- All cloud code lives in adapter modules — can repoint to AWS/GCP in a sprint if needed

---

## ADR-015: Versioned Schema with Bidirectional Migrations

**Status**: Accepted

### Context

Aether Studio's project file format (`.aether`, ADR-011) will evolve. Users will have old project files. We must support:

- Opening old files in new editors (forward compatibility)
- Saving new files in old formats (backward compatibility, within a major version)
- Migrating files explicitly when breaking changes occur

Without versioning, opening a v1.2 file in v1.1 silently corrupts data.

### Decision

Every serializable type implements a `Versioned` trait with a schema version. The `manifest.json` in `.aether` files declares a `SchemaVersion`:

```rust
pub struct SchemaVersion { pub major: u32, pub minor: u32 }

impl SchemaVersion {
    pub const CURRENT: SchemaVersion = SchemaVersion { major: 1, minor: 0 };

    pub fn is_compatible_with(&self, other: &SchemaVersion) -> bool {
        self.major == other.major
    }
}

pub trait Versioned {
    fn schema_version() -> SchemaVersion;
}
```

On load, run a migration chain if the file is older. Migrations are bidirectional (so you can downgrade within a major version).

### Consequences

**Positive:**
- Old projects always open in new editors
- Within a major version, files round-trip cleanly between versions
- Explicit migration code (no silent data corruption)

**Negative:**
- Every schema change requires writing a migration (extra effort)
- Bidirectional migrations are hard for some transformations (e.g., removing a field — what do you put when downgrading?)
- Test matrix grows (must test all migration paths)

**Neutral:**
- Forces explicit schema evolution (which is good for long-term stability)

---

## ADR-016: MVP-First Implementation Strategy

**Status**: Accepted

### Context

The approved architecture (ADRs 001–015) is ambitious — Rust + WASM + CRDT + WebGPU + WASM plugins. Building it all up front means:

- 12–18 months before users see anything
- High risk of building the wrong thing (no user feedback)
- High risk of architecture drift (decisions made without reality checks)

The alternative is MVP-first: build a working product in TypeScript first, then migrate performance-critical systems to Rust + WASM after stability. The architecture stays the same; only the implementation language changes for some systems.

### Decision

Implement Aether Studio in **six MVP milestones** using TypeScript for everything (including the engine core):

1. **M1 — Application Shell**: Dashboard, editor shell, theme system, command palette, settings
2. **M2 — Core Editor**: Scene hierarchy, inspector, viewport, gizmos, asset browser
3. **M3 — Runtime & Rendering**: Runtime, render pipeline, camera, materials, lighting, scene playback
4. **M4 — Animation & Logic**: Timeline, animation, visual scripting, basic physics
5. **M5 — AI**: AI assistant, prompt-to-game, asset/code/script generation
6. **M6 — Build & Export**: Web + Windows + Android export, packaging, deployment

**After MVP stability**, progressively migrate to Rust + WASM (per ADR-001). Introduce CI/CD, ADRs (already started in this document), cross-language contract tests, and enterprise infrastructure.

The architecture stays unchanged. Only the implementation order changes.

### Consequences

**Positive:**
- Working product in weeks, not months
- User feedback drives architecture validation
- Lower upfront risk
- Team can ship and learn before committing to Rust
- TypeScript MVP code is structured to mirror the future Rust API — migration is mechanical refactoring, not redesign

**Negative:**
- TypeScript engine core has GC pauses, lower performance ceiling
- Some features (deterministic physics, GPU compute) harder in TypeScript
- Migration to Rust will require rewriting engine code (but not editor UI)

**Neutral:**
- Forces the team to keep the TS engine API close to the future Rust API (which is good for migration)

---

## ADR-017: Next.js 16 + React 19 for Editor UI

**Status**: Accepted

### Context

The editor UI (Tier 1) must be a complex, interactive, single-page application. Options:

- **Next.js 16 + React 19**: App Router, server components, mature ecosystem, Vercel-grade tooling
- **Vite + React 19**: Pure SPA, faster dev server, no server components
- **Remix**: Full-stack framework, focuses on web standards
- **SvelteKit**: Excellent DX, smaller community, fewer game-dev-relevant libraries

Aether Studio needs:
- Server-side rendering for marketing/docs pages (SEO)
- Client-side rendering for the editor (interactivity)
- File-system routing
- TypeScript-first
- Strong ecosystem (shadcn/ui, Radix, etc.)

### Decision

Use **Next.js 16** with the App Router and **React 19**.

- Marketing site, docs: Server Components (SSR for SEO)
- Editor: Client Components (interactivity)
- Same codebase, same deploy
- Tailwind 4 for styling (ADR-018)
- shadcn/ui + Radix for accessible primitives

### Consequences

**Positive:**
- One framework for marketing, docs, and editor
- Server Components reduce client bundle for marketing pages
- App Router is the future of React (Next.js is the reference implementation)
- Massive ecosystem (Vercel, shadcn/ui, Radix, etc.)

**Negative:**
- Next.js 16 is new (some ecosystem packages not yet updated)
- App Router has a learning curve (Server vs Client components)
- Vercel-centric deployment story (though self-hosting is supported)

**Neutral:**
- Ties us to React's release cadence (which is fine — React is stable)

---

## ADR-018: Tailwind 4 with Semantic CSS Variables

**Status**: Accepted

### Context

The UI_SPECIFICATION.md mandates:
- Three themes (dark/light/high-contrast)
- Six accent colors (user-selectable)
- Three density modes
- No raw hex values in components

Tailwind is the chosen CSS framework (industry standard, excellent DX). Tailwind 4 introduced a new CSS-first config and improved CSS variable support.

### Decision

Use **Tailwind 4** with **semantic CSS variables** as the sole styling approach:

- All colors are CSS variables (`--bg-app`, `--text-primary`, `--accent`, etc.)
- Variables resolve based on `data-theme`, `data-accent`, `data-density` attributes on `<html>`
- Tailwind config maps utility classes to variables (`bg-panel` → `var(--bg-panel)`)
- Components never use raw hex values — always semantic classes
- Theme switching is instant (no re-render, just attribute change)

### Consequences

**Positive:**
- Theme switching is O(1) — just change an attribute
- Single source of truth (`@aether/design-tokens` package, ADR-023)
- No `dark:` prefixes everywhere (theme is data-driven, not class-driven)
- Type-safe via Tailwind config

**Negative:**
- Indirection (developer must learn token names, not just colors)
- CSS variable resolution has a tiny performance cost (negligible in practice)
- Tailwind 4 is new (some plugins not yet compatible)

**Neutral:**
- Forces discipline around semantic naming (which is good for design consistency)

---

## ADR-019: Zustand + Immer for UI State

**Status**: Accepted

### Context

The editor UI has complex state: selection, panel layout, current tool, viewport camera, undo/redo pointers. Options:

- **Redux Toolkit**: Mature, serialize-every-action model, ceremonial
- **Zustand**: Minimal, hook-based, no boilerplate
- **Jotai**: Atomic state, fine-grained
- **React Context**: Built-in, but causes re-render storms without careful splitting

For UI state (ephemeral, not serialized, not multiplayer-synced), Zustand hits the sweet spot.

### Decision

Use **Zustand** with the **Immer middleware** for immutable updates.

- One store per concern (theme, project, workspace, editor, command palette, settings — 6 stores total)
- Selectors prevent re-renders (subscribe to slices, not whole store)
- Immer middleware for ergonomic immutable updates
- `zundo` temporal middleware (future) for undo/redo on editor store

### Consequences

**Positive:**
- Minimal boilerplate (5-line stores, not 50-line)
- Hook-based API fits React 19
- Selectors enable fine-grained subscriptions (no re-render storms)
- Immer makes immutable updates readable
- Works outside React (can call `useStore.getState()` in non-component code)

**Negative:**
- Less structure than Redux (teams must self-impose patterns)
- No built-in devtools as polished as Redux DevTools
- Immer adds a tiny overhead (negligible)

**Neutral:**
- Forces the team to write their own store patterns (which `CODING_STANDARDS.md §6` codifies)

---

## ADR-020: ULID for All IDs

**Status**: Accepted

### Context

Every entity in Aether Studio (projects, nodes, components, assets, peers) needs a unique identifier. Options:

- **UUID v4**: Random, universally unique, not sortable
- **UUID v7**: Time-ordered, newer, less tooling support
- **ULID**: Time-ordered, lexicographically sortable, 26-char string, well-supported
- **NanoID**: Shorter, random, not sortable
- **Sequential integers**: Simple, but not distributed-friendly

Aether Studio needs IDs that are:
- Universally unique (no central authority for multiplayer)
- Time-ordered (for CRDT op log sorting on disk — range-scan by ULID prefix)
- Lexicographically sortable (for indexed lookups)
- String-friendly (URL-safe, no special chars)

### Decision

Use **ULID** (Universally Unique Lexicographically Sortable Identifier) for all IDs:

- 128 bits (16 bytes binary, 26 chars string)
- Time-ordered (48-bit timestamp + 80-bit randomness)
- Lexicographically sortable
- Crockford base32 encoding (URL-safe)

Types: `EntityId`, `NodeId`, `AssetId`, `ComponentId`, `PluginId`, `PeerId`.

### Consequences

**Positive:**
- Time-ordered (CRDT op log sorting is efficient)
- Lexicographically sortable (indexed lookups work)
- URL-safe (no encoding needed in URLs)
- 128 bits = overkill capacity (10^15 IDs/ms for 100 years)

**Negative:**
- Slightly larger than NanoID (26 chars vs 21)
- Less universal tooling than UUID (though `ulid` npm package is solid)

**Neutral:**
- Forces consistent ID format across the codebase (which is good for refactoring)

---

## ADR-021: Lucide Icons

**Status**: Accepted

### Context

UI_SPECIFICATION.md §19.6.1 mandates an icon library. Criteria:
- Open source (ISC or MIT)
- 1500+ icons covering all editor needs
- Consistent stroke width across all icons
- Tree-shakeable (only ship used icons)
- Available as React component

Options:
- **Lucide** (formerly Feather Icons): 1500+ icons, 1.5px stroke, ISC license, `lucide-react` package
- **Heroicons**: 300+ icons, Tailwind team, MIT
- **Phosphor Icons**: 6000+ icons, multiple weights, MIT
- **Tabler Icons**: 4000+ icons, 2px stroke, MIT

### Decision

Use **Lucide** via `lucide-react`.

### Consequences

**Positive:**
- Consistent 1.5px stroke matches the UI_SPECIFICATION.md mandate
- Tree-shakeable (only used icons bundled)
- React-first API (`<Save />`, `<Trash />`, etc.)
- Active maintenance, growing icon set
- ISC license (no commercial restrictions)

**Negative:**
- 1.5px stroke may be too thin for some use cases (we override per-instance when needed)
- Smaller set than Phosphor or Tabler (but covers all our needs)

**Neutral:**
- Forces consistency (no mixing icon libraries)

---

## ADR-022: Inter + JetBrains Mono + Sora Typography

**Status**: Accepted

### Context

UI_SPECIFICATION.md §19.2.1 mandates three font roles:
- UI body: clean sans-serif
- Mono: code, numeric values, axis labels
- Display: page titles, hero text

Options considered for each role:
- UI body: Inter, SF Pro, Roboto, system-ui
- Mono: JetBrains Mono, Fira Code, Menlo, SF Mono
- Display: Sora, Poppins, Inter, Manrope

### Decision

- **UI body**: Inter (open source, designed for screens, variable weight)
- **Mono**: JetBrains Mono (excellent code legibility, tabular numerals)
- **Display**: Sora (geometric, modern, distinctive without being trendy)

Loaded via `next/font/google` for automatic optimization and CSS variable injection.

### Consequences

**Positive:**
- Three distinct roles, each optimized for its purpose
- Open source (no licensing fees)
- Variable fonts (single file, multiple weights)
- Loaded via `next/font` (no FOIT, automatic preloading)

**Negative:**
- Three font families = larger initial download (~150 KB total)
- Sora is less well-known than Inter (slight learning curve for designers)

**Neutral:**
- Forces consistent font usage (no ad-hoc font choices per component)

---

## ADR-023: Single-Source-of-Truth Design Tokens Package

**Status**: Accepted

### Context

UI_SPECIFICATION.md §19 defines the complete design system: colors, typography, spacing, radii, shadows, motion, breakpoints, z-index. These values are needed in multiple places:

- Tailwind config (for utility class generation)
- Global CSS (for CSS variable declarations)
- TypeScript code (for type-safe token references)
- Future Rust code (when engine migrates)

Without a single source, values drift. A color changed in one place but not another causes visual bugs.

### Decision

Create a **`@aether/design-tokens`** workspace package as the single source of truth:

- `packages/design-tokens/src/colors.ts` — all color tokens
- `packages/design-tokens/src/typography.ts` — all typography tokens
- `packages/design-tokens/src/spacing.ts` — all spacing tokens
- ... (one file per category)

Tailwind config and `globals.css` derive from these tokens (currently manual mirroring; future: auto-generate).

### Consequences

**Positive:**
- Single source of truth — change a token in one place
- Type-safe (TypeScript types for every token)
- Future-proof (Rust migration can auto-convert tokens to Rust constants)
- Testable (token completeness can be unit-tested)

**Negative:**
- Indirection (developers must learn token names)
- Manual mirroring in CSS today (until auto-generation is built)

**Neutral:**
- Forces design discipline (no ad-hoc values)

---

## How to Add a New Decision

When making a new architectural decision:

1. **Discuss** in a GitHub issue or PR
2. **Get approval** from the project lead
3. **Add an ADR** to this document using the template below
4. **Reference the ADR** in relevant code comments and docs

### Template

```markdown
## ADR-NNN: <Decision Title>

**Status**: Proposed | Accepted | Superseded by ADR-MMM | Deprecated

### Context

<Why this decision was needed. What forces are at play? What alternatives were considered?>

### Decision

<What was decided. Be specific.>

### Consequences

**Positive:**
- <benefit>

**Negative:**
- <drawback>

**Neutral:**
- <side effect>

<Optional: Migration notes, related ADRs>
```

### Rules

- **Never delete an ADR**. If a decision is overturned, mark it `Superseded by ADR-NNN` and add the new ADR.
- **Number sequentially**. ADR-024 follows ADR-023.
- **One decision per ADR**. Don't bundle unrelated decisions.
- **Be honest about consequences**. Negative consequences are not weakness — they're information for future decisions.

---

## Cross-References

- **`ARCHITECTURE.md`** — Implementation-focused summary of these decisions
- **`PROJECT_STRUCTURE.md`** — Where these decisions manifest in code
- **`CODING_STANDARDS.md`** — How to write code that respects these decisions
- **`UI_SPECIFICATION.md`** — UI-specific decisions (themes, accents, density, etc.)
