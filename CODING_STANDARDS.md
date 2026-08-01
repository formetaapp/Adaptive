# Aether Studio — Coding Standards

> **Status**: Enforced
> **Last updated**: 2026-07-28
> **Enforcement**: TypeScript strict mode + ESLint (max-warnings 0) + code review

This document defines the rules every contributor must follow. Rules are **enforced** by TypeScript, ESLint, or code review. A PR that violates any enforced rule cannot be merged.

---

## Table of Contents

1. [TypeScript Rules](#1-typescript-rules)
2. [React Conventions](#2-react-conventions)
3. [Folder Conventions](#3-folder-conventions)
4. [Naming Conventions](#4-naming-conventions)
5. [Component Architecture](#5-component-architecture)
6. [State Management Rules](#6-state-management-rules)
7. [Performance Guidelines](#7-performance-guidelines)
8. [Accessibility Requirements](#8-accessibility-requirements)

---

## 1. TypeScript Rules

### 1.1 Strict Mode (Enforced by `tsconfig.base.json`)

All workspace TS configs extend `tsconfig.base.json`, which enables:

- `"strict": true` — all strict type checks
- `"noUnusedLocals": true` — no unused variables
- `"noUnusedParameters": true` — no unused function parameters
- `"noFallthroughCasesInSwitch": true` — switch cases must break or return
- `"noUncheckedIndexedAccess": true` — `arr[0]` is `T | undefined`, not `T`
- `"noImplicitOverride": true` — overriding methods must use `override` keyword
- `"verbatimModuleSyntax": true` — type-only imports must use `import type`
- `"exactOptionalPropertyTypes": false` — disabled intentionally (too restrictive for React props)

### 1.2 Type Imports (Enforced by ESLint)

Use `import type` for type-only imports. Inline syntax preferred.

```typescript
// ✅ Correct — inline type imports
import { type ReactNode, useState } from 'react';
import { Button, type ButtonProps } from '@/components/ui/button';

// ❌ Wrong — mixed default/type imports
import Button, { ButtonProps } from '@/components/ui/button';

// ❌ Wrong — separate type import line when not needed
import { Button } from '@/components/ui/button';
import type { ButtonProps } from '@/components/ui/button';
```

### 1.3 No `any` (Enforced by ESLint)

`any` is forbidden. Use `unknown` and narrow:

```typescript
// ✅ Correct
function parseValue(raw: unknown): string {
  if (typeof raw === 'string') return raw;
  throw new Error(`Expected string, got ${typeof raw}`);
}

// ❌ Wrong
function parseValue(raw: any): string {
  return raw.toString();
}
```

**Exceptions** (require a comment explaining why):
- Third-party library types that genuinely lack type definitions
- Generic escape hatches in test utilities

### 1.4 No `console.log` in Production Code (Enforced by ESLint)

`console.log` is forbidden. Use `console.warn` or `console.error` for warnings/errors.

For debugging during development, use `console.warn` (allowed) and remove before commit.

### 1.5 No `TODO` / `FIXME` / `XXX` Without an Issue

Every `TODO`, `FIXME`, or `XXX` comment must reference a GitHub issue:

```typescript
// ✅ Correct
// TODO(#42): Implement cloud sync — see https://github.com/.../issues/42
function syncToCloud() {
  throw new Error('Not implemented');
}

// ❌ Wrong — no issue reference
// TODO: implement this later
function syncToCloud() {
  throw new Error('Not implemented');
}
```

### 1.6 Intentional Discards Use `_` Prefix

When you must discard a variable (e.g., destructuring), prefix with `_`:

```typescript
// ✅ Correct — _-prefix marks intentional discard
const { id, ...rest } = project;
void id; // or use rest only

const [_first, ...rest] = items;

// ❌ Wrong — pollutes unused-vars lint
const { id, ...rest } = project; // if id is unused, lint fails
```

This convention is enforced by ESLint (`argsIgnorePattern: '^_'`).

### 1.7 No Empty Function Bodies (Enforced by ESLint)

Empty function bodies are forbidden unless they're arrow functions with an explanatory comment:

```typescript
// ✅ Correct — arrow function with explanation
const noop = () => {
  // Intentionally empty — used as default handler
};

// ✅ Correct — has a body
function handleClick() {
  setSelected(true);
}

// ❌ Wrong — empty body without explanation
function handleClick() {}
```

### 1.7 No `require` (Enforced by ESLint)

ESM only. Use `import` statements.

### 1.8 Explicit Return Types on Public APIs

Public functions and React components should have explicit return types:

```typescript
// ✅ Correct
export function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function Button({ label }: ButtonProps): ReactNode {
  return <button>{label}</button>;
}

// ❌ Wrong — implicit return type on exported function
export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
```

Internal helpers may omit return types when TypeScript can infer them trivially.

### 1.9 Prefer `interface` for Object Types, `type` for Unions

```typescript
// ✅ Correct — interface for object shapes
interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'sm' | 'md' | 'lg';
  onClick: () => void;
}

// ✅ Correct — type alias for unions and primitives
type ThemeMode = 'dark' | 'light' | 'high-contrast' | 'system';
type AccentName = 'teal' | 'blue' | 'violet' | 'magenta' | 'emerald' | 'amber';
```

### 1.10 Use `as const` for Literal Collections

```typescript
// ✅ Correct — readonly tuple, narrows to exact values
const VALID_THEMES = ['dark', 'light', 'high-contrast'] as const;
type ThemeName = (typeof VALID_THEMES)[number]; // 'dark' | 'light' | 'high-contrast'

// ❌ Wrong — widens to string[]
const VALID_THEMES = ['dark', 'light', 'high-contrast'];
```

---

## 2. React Conventions

### 2.1 Function Components Only

No class components. No `React.createClass`.

```typescript
// ✅ Correct
export function Button({ label, onClick }: ButtonProps): ReactNode {
  return <button onClick={onClick}>{label}</button>;
}

// ❌ Wrong
export class Button extends React.Component<ButtonProps> {
  render() {
    return <button>{this.props.label}</button>;
  }
}
```

### 2.2 Server Components by Default

Next.js 16 App Router uses Server Components by default. Add `'use client'` only when the component needs:
- State (`useState`, `useReducer`)
- Effects (`useEffect`, `useLayoutEffect`)
- Browser APIs (`window`, `document`, `matchMedia`)
- Event handlers (`onClick`, `onChange`)

```typescript
// ✅ Correct — server component (default)
// No 'use client' directive
import { getProjects } from '@/lib/project/api';

export default async function DashboardPage() {
  const projects = await getProjects();
  return <ProjectGrid projects={projects} />;
}

// ✅ Correct — client component (needs state)
'use client';
import { useState } from 'react';

export function SettingsContent() {
  const [mode, setMode] = useState('dark');
  // ...
}
```

### 2.3 One Component Per File

A file may export one primary component (named after the file) plus small helper sub-components. Avoid "barrel" component files.

```typescript
// ✅ Correct — Button.tsx exports Button
export function Button({ ... }: ButtonProps) { ... }

// ❌ Wrong — multiple unrelated components in one file
export function Button() { ... }
export function Input() { ... }
export function Dialog() { ... }
```

### 2.4 Props Interface Naming

Props interfaces are named `<ComponentName>Props` and exported alongside the component:

```typescript
// Button.tsx
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ variant = 'primary', size = 'md', ...props }: ButtonProps): ReactNode {
  // ...
}
```

### 2.5 `forwardRef` for Primitive Components

UI primitives (Button, Input, Dialog) use `forwardRef` so consumers can attach refs:

```typescript
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', ...props }, ref) => {
    return <button ref={ref} {...props} />;
  }
);
Button.displayName = 'Button';
```

### 2.6 No Inline Styles for Themeable Values

Use Tailwind classes that reference CSS variables. Inline styles are allowed only for truly dynamic values (e.g., computed positions, user-defined colors).

```typescript
// ✅ Correct — Tailwind classes reference CSS variables
<button className="bg-accent text-text-primary hover:bg-accent-hover" />

// ✅ Correct — inline style for dynamic value
<div style={{ left: `${position.x}px`, top: `${position.y}px` }} />

// ❌ Wrong — hardcoded color that should theme
<button style={{ backgroundColor: '#00D2A0', color: '#FFFFFF' }} />
```

### 2.7 No `useEffect` for Derived State

If state can be derived from props or other state, derive it during render:

```typescript
// ✅ Correct — derived during render
function PriceDisplay({ items }: { items: Item[] }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return <div>Total: ${total}</div>;
}

// ❌ Wrong — sync to state via effect
function PriceDisplay({ items }: { items: Item[] }) {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    setTotal(items.reduce((sum, item) => sum + item.price, 0));
  }, [items]);
  return <div>Total: ${total}</div>;
}
```

### 2.8 Keys in Lists

Always provide stable, unique keys:

```typescript
// ✅ Correct — stable ID as key
{projects.map((project) => (
  <ProjectCard key={project.id} project={project} />
))}

// ❌ Wrong — index as key (breaks on reorder)
{projects.map((project, index) => (
  <ProjectCard key={index} project={project} />
))}
```

### 2.9 Event Handler Naming

- `on<Action>` for props (e.g., `onClose`, `onSubmit`)
- `handle<Action>` for local handlers (e.g., `handleSubmit`, `handleClick`)

```typescript
interface DialogProps {
  onClose: () => void;
}

function Dialog({ onClose }: DialogProps) {
  const handleClose = () => {
    log('Dialog closed');
    onClose();
  };

  return <button onClick={handleClose}>Close</button>;
}
```

---

## 3. Folder Conventions

See `PROJECT_STRUCTURE.md` for the complete folder reference. Key rules:

### 3.1 One Concern Per Directory

Each directory holds files that share a single concern. Don't mix:

- UI components with business logic
- Stores with React hooks
- Type definitions with implementations

### 3.2 `index.ts` for Public APIs

Every `lib/<domain>/` directory exports its public API via `index.ts`:

```typescript
// lib/utils/index.ts
export { cn } from './cn';
export { formatTime } from './time';
export { downloadFile } from './file';
```

Consumers import from the directory, not from individual files:

```typescript
// ✅ Correct
import { cn, formatTime } from '@/lib/utils';

// ❌ Wrong — bypassing the index
import { cn } from '@/lib/utils/cn';
import { formatTime } from '@/lib/utils/time';
```

### 3.3 No Deeply Nested Folders

Maximum 3 levels of nesting within `src/`:

```
src/                          # Level 1
  components/                 # Level 2
    ui/                       # Level 3
      button.tsx              # File (level 4 = file itself, not folder)
```

If you need more, restructure.

### 3.4 Co-locate Tests (Future)

When tests are added, co-locate them with the code they test:

```
components/ui/
  button.tsx
  button.test.tsx
```

End-to-end tests live in a top-level `tests/e2e/` directory.

---

## 4. Naming Conventions

### 4.1 Files

| Type | Convention | Example |
|---|---|---|
| React component | PascalCase | `Button.tsx`, `ProjectCard.tsx` |
| TypeScript module | camelCase or kebab-case | `themeManager.ts`, `project-store.ts` |
| Type definition | camelCase | `theme.ts`, `project.ts` |
| Test file | `<name>.test.ts` | `button.test.tsx` |
| Story file | `<name>.stories.tsx` | `button.stories.tsx` |
| Config file | kebab-case or per tool convention | `tailwind.config.ts`, `eslint.config.mjs` |

### 4.2 Identifiers

| Type | Convention | Example |
|---|---|---|
| Component | PascalCase | `Button`, `ProjectCard` |
| Function | camelCase | `formatTime`, `createProject` |
| Variable | camelCase | `projectId`, `selectedNodes` |
| Constant (top-level) | camelCase | `validThemes`, `defaultSettings` |
| Constant (truly global) | SCREAMING_SNAKE_CASE | `MAX_PROJECTS`, `API_BASE_URL` |
| Type / Interface | PascalCase | `ButtonProps`, `ProjectMeta` |
| Enum | PascalCase (type), PascalCase (values) | `ThemeMode.Dark` |
| Hook | camelCase, starts with `use` | `useTheme`, `useProject` |
| Store hook | camelCase, starts with `use` | `useThemeStore`, `useProjectStore` |
| CSS class | kebab-case | `panel-header`, `skip-link` |
| CSS variable | kebab-case, prefixed | `--bg-app`, `--text-primary`, `--accent` |
| Event handler | `handle<Action>` | `handleSubmit`, `handleClose` |
| Prop callback | `on<Action>` | `onClose`, `onSubmit` |

### 4.3 Boolean Variables

Prefix with `is`, `has`, `should`, or `can`:

```typescript
// ✅ Correct
const isOpen = true;
const hasUnsavedChanges = false;
const shouldAutoSave = true;
const canEdit = user.role === 'editor';

// ❌ Wrong
const open = true;
const unsavedChanges = false;
const autoSave = true;
const edit = user.role === 'editor';
```

### 4.4 Constants Collections

For collections of related constants, use a single object with `as const`:

```typescript
// ✅ Correct
export const ACCENT_NAMES = ['teal', 'blue', 'violet', 'magenta', 'emerald', 'amber'] as const;
export type AccentName = (typeof ACCENT_NAMES)[number];

// ❌ Wrong — separate enum
enum AccentName {
  Teal = 'teal',
  Blue = 'blue',
  // ...
}
```

---

## 5. Component Architecture

### 5.1 Component Categories

| Category | Lives In | Examples |
|---|---|---|
| Primitive | `components/ui/` | Button, Input, Dialog, Tabs |
| Layout | `components/<feature>/` or `components/common/` | EditorShell, PanelFrame, DockableLayout |
| Feature | `components/<feature>/` | DashboardHeader, ProjectCard, EditorTopBar |
| Page | `app/<route>/page.tsx` | DashboardPage, EditorPage |

### 5.2 Component Composition Rules

1. **Props in, events out** — components don't fetch their own data; they receive it via props and emit changes via callbacks
2. **No prop drilling beyond 2 levels** — if data passes through more than 2 components, use context or a store
3. **Children for composition** — use `children` prop for layout components, not for content

```typescript
// ✅ Correct — children for composition
function PanelFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <header>{title}</header>
      <main>{children}</main>
    </div>
  );
}

// ❌ Wrong — content as prop
function PanelFrame({ title, content }: { title: string; content: ReactNode }) {
  return (
    <div>
      <header>{title}</header>
      <main>{content}</main>
    </div>
  );
}
```

### 5.3 Component File Structure

A component file follows this order:

```typescript
// 1. Imports
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

// 2. Types (props interface)
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

// 3. Variants (if using CVA)
const buttonVariants = cva('...', { variants: { ... } });

// 4. Component
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', className, ...props }, ref) => {
    return <button ref={ref} className={cn(buttonVariants({ variant }), className)} {...props} />;
  }
);

// 5. Display name (for forwardRef)
Button.displayName = 'Button';

// 6. Exports
export { Button, buttonVariants };
```

### 5.4 No Business Logic in Components

Components render UI. Business logic lives in `lib/`:

```typescript
// ✅ Correct — component delegates to lib
function NewProjectDialog() {
  const createProject = useProjectStore((s) => s.createProject);

  const handleCreate = async (input: NewProjectInput) => {
    await createProject(input); // lib function called via store action
    onClose();
  };

  return <form onSubmit={handleCreate}>...</form>;
}

// ❌ Wrong — business logic inline
function NewProjectDialog() {
  const handleCreate = async (input: NewProjectInput) => {
    const id = generateUlid();
    const project = { ...input, id, createdAt: Date.now() };
    localStorage.setItem(`project:${id}`, JSON.stringify(project));
    // ... 50 lines of business logic
  };
  return <form onSubmit={handleCreate}>...</form>;
}
```

---

## 6. State Management Rules

### 6.1 Zustand Store Conventions

All stores follow this pattern:

```typescript
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface ThemeStore extends ThemeState, ThemeActions {
  hydrated: boolean;
  hydrate: () => () => void;
}

export const useThemeStore = create<ThemeStore>()(
  immer((set, get) => ({
    // Initial state
    ...initialState,
    hydrated: false,

    // Actions
    setMode: (mode) => {
      set((state) => {
        state.mode = mode;
      });
      // Side effects outside the set() call
      persistTheme({ ...get() });
    },

    // Hydrate function (for stores that load from localStorage)
    hydrate: () => {
      // ... load from localStorage, subscribe to changes
      return () => {
        // ... cleanup subscriptions
      };
    },
  }))
);
```

### 6.2 Selectors to Prevent Re-renders

Always select the minimum slice of state needed:

```typescript
// ✅ Correct — selects only what's needed
const mode = useThemeStore((s) => s.mode);
const setMode = useThemeStore((s) => s.setMode);

// ❌ Wrong — subscribes to entire store, re-renders on any change
const store = useThemeStore();
const mode = store.mode;
```

### 6.3 No Derived State in Stores

Stores hold raw state. Derive in selectors or components:

```typescript
// ✅ Correct — derive in selector
const isDark = useThemeStore((s) => s.resolvedMode === 'dark');

// ❌ Wrong — store derived state
interface ThemeStore {
  mode: ThemeMode;
  isDark: boolean; // derived, must be kept in sync manually
}
```

### 6.4 No Cross-Store Coupling

Stores don't import other stores. Cross-store coordination happens in components or via explicit event subscriptions:

```typescript
// ✅ Correct — component coordinates multiple stores
function EditorShell() {
  const projectId = useProjectStore((s) => s.currentProjectId);
  const activeWorkspace = useWorkspaceStore((s) => s.activeWorkspaceId);
  // ...
}

// ❌ Wrong — store imports store
import { useProjectStore } from './projectStore';
export const useWorkspaceStore = create((set) => ({
  loadWorkspace: () => {
    const projectId = useProjectStore.getState().currentProjectId; // coupling
    // ...
  }
}));
```

### 6.5 Persistence is Explicit

Persistence is a side effect, not a state concern. Call `persist*` functions explicitly in actions:

```typescript
// ✅ Correct
setMode: (mode) => {
  set((state) => { state.mode = mode; });
  persistTheme({ ...get() }); // explicit side effect
},

// ❌ Wrong — automatic persistence via middleware
// (we avoid zustand/middleware/persist for control over serialization)
```

---

## 7. Performance Guidelines

### 7.1 Avoid Re-renders

- Use selectors (see §6.2)
- Memoize expensive computations with `useMemo`
- Memoize callback references with `useCallback` only when passing to memoized children

```typescript
// ✅ Correct — memoize expensive computation
const sortedProjects = useMemo(
  () => [...projects].sort((a, b) => b.updatedAt - a.updatedAt),
  [projects]
);

// ❌ Wrong — recompute every render
const sortedProjects = [...projects].sort((a, b) => b.updatedAt - a.updatedAt);
```

### 7.2 Virtualize Long Lists

Lists with >100 items must use virtualization:

```typescript
// Use a virtualization library (e.g., @tanstack/react-virtual)
import { useVirtualizer } from '@tanstack/react-virtual';

function LongList({ items }: { items: Item[] }) {
  const parentRef = useRef(null);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 32,
  });
  // ...
}
```

### 7.3 Lazy Load Heavy Components

Components that are not needed on initial load should be lazy-loaded:

```typescript
import { lazy, Suspense } from 'react';

const BuildPublishDialog = lazy(() => import('./BuildPublishDialog'));

function EditorShell() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <BuildPublishDialog />
    </Suspense>
  );
}
```

### 7.4 No Layout Thrash

Avoid reading from the DOM then writing in the same effect — causes layout recalculation:

```typescript
// ❌ Wrong — read then write
useEffect(() => {
  const height = element.offsetHeight; // read
  element.style.height = `${height + 100}px`; // write — triggers reflow
}, []);

// ✅ Correct — use ResizeObserver or CSS
useEffect(() => {
  const observer = new ResizeObserver((entries) => {
    // react to size changes
  });
  observer.observe(element);
  return () => observer.disconnect();
}, []);
```

### 7.5 Image Optimization

Use `next/image` for all images. Specify `width` and `height` to prevent layout shift:

```typescript
import Image from 'next/image';

<Image
  src="/thumbnail.png"
  alt="Project thumbnail"
  width={220}
  height={140}
  priority={false} // true only for above-the-fold images
/>
```

### 7.6 Bundle Size Budgets

- Initial JS bundle for `/` (dashboard): < 200 KB gzipped
- Initial JS bundle for `/editor/[id]`: < 400 KB gzipped
- Per-route lazy-loaded chunks: < 100 KB gzipped each

(Enforced via Next.js bundle analyzer when added.)

---

## 8. Accessibility Requirements

### 8.1 WCAG 2.1 Level AA (Enforced)

All UI must meet WCAG 2.1 Level AA. See `UI_SPECIFICATION.md §22` for the complete spec.

### 8.2 Semantic HTML (Enforced by Code Review)

Use the right HTML element for the job:

```typescript
// ✅ Correct
<button onClick={onClick}>Save</button>
<nav>...</nav>
<main>...</main>

// ❌ Wrong — div with click handler
<div onClick={onClick}>Save</div>
```

### 8.3 All Interactive Elements Keyboard-Accessible

Every interactive element must work with keyboard:
- Buttons: `Enter` and `Space` activate
- Links: `Enter` activates
- Custom widgets: implement full keyboard support (arrow keys, etc.)

### 8.4 Focus Management (Enforced by Code Review)

- Every interactive element must have a visible focus ring
- Focus ring uses `*:focus-visible` selector, never `*:focus` (preserves mouse-click no-focus behavior)
- Modals trap focus while open
- Returning focus to the trigger on close

### 8.5 ARIA Labels on Icon-Only Buttons

```typescript
// ✅ Correct
<button aria-label="Save project (Ctrl+S)">
  <SaveIcon />
</button>

// ❌ Wrong — no accessible name
<button>
  <SaveIcon />
</button>
```

### 8.6 Live Regions for Dynamic Content

```typescript
// Toasts — polite live region
<div aria-live="polite" role="status">
  {toastMessage}
</div>

// Errors — assertive live region
<div aria-live="assertive" role="alert">
  {errorMessage}
</div>
```

### 8.7 Skip Link (Already Implemented)

The root layout includes a skip link — first focusable element on every page:

```html
<a href="#main-content" className="skip-link">Skip to main content</a>
```

### 8.8 Color Contrast

All text/background combinations must meet WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text). The design system enforces this — see `UI_SPECIFICATION.md §22.2` for the audit table.

### 8.9 Reduced Motion

All animations respect `prefers-reduced-motion: reduce` (enforced in `globals.css`). User can also explicitly enable reduced motion in Settings.

### 8.10 No Information by Color Alone

Never convey information using only color. Always pair color with text, icon, or shape:

```typescript
// ✅ Correct — color + icon + text
<div className="text-destructive">
  <ErrorIcon /> Error: Failed to save
</div>

// ❌ Wrong — color alone
<div className="text-destructive">Failed to save</div>
```

---

## Cross-References

- **`CONTRIBUTING.md`** — How to contribute code that follows these standards
- **`PROJECT_STRUCTURE.md`** — Where code following these standards lives
- **`UI_SPECIFICATION.md §22`** — Full accessibility specification
- **`tsconfig.base.json`** — TypeScript enforcement
- **`apps/web/eslint.config.mjs`** — ESLint enforcement
