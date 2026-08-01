# Aether Studio — Contributing

> **Status**: Active
> **Last updated**: 2026-07-28

This document explains how to contribute to Aether Studio. It covers the workflow, branch strategy, commit format, PR rules, code review, and testing expectations.

---

## Table of Contents

1. [Coding Workflow](#1-coding-workflow)
2. [Branch Strategy](#2-branch-strategy)
3. [Commit Message Format](#3-commit-message-format)
4. [Pull Request Rules](#4-pull-request-rules)
5. [Code Review Guidelines](#5-code-review-guidelines)
6. [Testing Expectations](#6-testing-expectations)
7. [Pre-Commit Checklist](#7-pre-commit-checklist)

---

## 1. Coding Workflow

### 1.1 Prerequisites

- **Node.js** ≥ 20.0.0
- **pnpm** ≥ 9.0.0 (install: `npm install -g pnpm`)
- **Git** ≥ 2.30

Verify your setup:

```bash
git clone <repo-url>
cd aether-studio
pnpm install
pnpm dev   # should start Next.js at http://localhost:3000
```

### 1.2 Daily Workflow

```
1. Sync main:        git checkout main && git pull
2. Create branch:    git checkout -b <type>/<scope>-<short-description>
3. Code:             implement, test locally
4. Verify:           pnpm typecheck && pnpm lint && pnpm build
5. Commit:           git commit -m "<type>(<scope>): <description>"
6. Push:             git push -u origin <branch>
7. Open PR:          against `main`
8. Address review:   push fixes; reviewer re-approves
9. Merge:            squash-merge to main
10. Delete branch:   git branch -d <branch>
```

### 1.3 Keeping Your Branch Fresh

If `main` advances while your PR is open, rebase (don't merge `main` into your branch):

```bash
git fetch origin
git rebase origin/main
# resolve conflicts, then:
git push --force-with-lease
```

Use `--force-with-lease` (not `--force`) to avoid clobbering others' work.

### 1.4 Work in Progress

If you want early feedback, open a **Draft PR**. Prefix the title with `WIP:`. Draft PRs don't need to pass CI.

When ready, click "Ready for Review" and remove the `WIP:` prefix.

---

## 2. Branch Strategy

### 2.1 Branch Model

We use a **trunk-based development** model with a single long-lived branch (`main`) and short-lived feature branches.

| Branch | Lifetime | Purpose |
|---|---|---|
| `main` | Permanent | Always shippable. Latest approved code. |
| `feature/*` or `feat/*` | Days to weeks | New features |
| `fix/*` | Days | Bug fixes |
| `refactor/*` | Days | Code restructuring, no behavior change |
| `docs/*` | Hours to days | Documentation only |
| `chore/*` | Hours | Tooling, deps, config (no user-facing change) |
| `release/*` | Temporary | Release preparation (post-MVP) |

### 2.2 Branch Naming

```
<type>/<scope>-<short-description>
```

Examples:
```
feature/editor-dockable-layout
fix/theme-persistence-on-reload
refactor/project-store-types
docs/update-architecture-page
chore/upgrade-next-to-16.3
```

Rules:
- Lowercase, kebab-case
- Max 60 characters
- Description must be specific (`feature/editor` is bad; `feature/editor-dockable-layout` is good)
- One concern per branch

### 2.3 Branch Lifetime

- **Feature branches**: ≤ 2 weeks. If longer, break into smaller PRs.
- **Fix branches**: ≤ 3 days.
- **No long-lived branches** other than `main`. If you need a long-running effort, use feature flags and merge to `main` in small increments.

### 2.4 Protected Branches

- `main` is protected:
  - No direct pushes (must go through PR)
  - Must pass CI (when CI is added)
  - Must have at least 1 approval
  - Must be up to date with `main` before merge

---

## 3. Commit Message Format

We follow a simplified **Conventional Commits** format. Every commit message must match:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### 3.1 Types

| Type | When to use |
|---|---|
| `feat` | New feature (user-facing) |
| `fix` | Bug fix (user-facing) |
| `refactor` | Code restructuring, no behavior change |
| `perf` | Performance improvement |
| `docs` | Documentation only |
| `test` | Adding or fixing tests |
| `chore` | Tooling, deps, config (no user-facing change) |
| `style` | Formatting, whitespace (no code change) |
| `ci` | CI/CD changes |
| `build` | Build system changes |

### 3.2 Scope (Optional)

The scope identifies the part of the codebase affected:

```
feat(editor): add dockable layout
fix(theme): persist accent color across reloads
docs(architecture): update rendering section
chore(deps): upgrade Next.js to 16.3
```

Common scopes: `editor`, `dashboard`, `theme`, `settings`, `command-palette`, `assets`, `architecture`, `deps`, `ci`.

### 3.3 Description

- Imperative mood: "add", not "added" or "adds"
- Lowercase first letter
- No trailing period
- Max 72 characters
- Specific: "add dockable layout" not "update editor"

### 3.4 Body (Optional)

- Blank line after the description
- Wrap at 80 characters
- Explain **what** and **why** (not **how** — the code shows that)
- Use bullet points (`-`) for lists

### 3.5 Footer (Optional)

- Blank line before footer
- Reference issues: `Fixes #123`, `Refs #456`
- Breaking changes: `BREAKING CHANGE: <description>`

### 3.6 Examples

**Good:**
```
feat(editor): add dockable panel layout

Implements the dockable panel system per UI_SPECIFICATION.md §5 and §6.
Supports 5 dock zones (top/bottom/left/right/center), floating panels,
and tabbed panel stacking. Layout persists per workspace.

Refs #42
```

**Good (short):**
```
fix(theme): persist accent color across reloads
```

**Bad:**
```
updated stuff
```

**Bad:**
```
feat: Added a new feature that lets users do things with the editor
                ^^^^
            past tense, not imperative
```

### 3.7 Milestone Commits

For milestone completions, use this format:

```
Milestone N · Step M: <step name>

<body describing what was accomplished>

Verification:
- pnpm typecheck: PASS
- pnpm lint: PASS
- pnpm build: PASS
```

---

## 4. Pull Request Rules

### 4.1 PR Template

Every PR description must include:

```markdown
## Summary

<1-3 sentences explaining what this PR does and why>

## Changes

- <bullet list of specific changes>

## Verification

- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] `pnpm build` passes
- [ ] Manual testing: <describe what was tested>

## Screenshots / Recordings

<if UI changes — before/after screenshots or screen recordings>

## Checklist

- [ ] Code follows `CODING_STANDARDS.md`
- [ ] UI follows `UI_SPECIFICATION.md` (if UI change)
- [ ] No `console.log` in production code
- [ ] No `TODO` without an issue reference
- [ ] Tests added/updated (if behavior change)
- [ ] Docs updated (if architectural change)

## Related Issues

Fixes #<issue>
Refs #<issue>
```

### 4.2 PR Size Limits

| Metric | Target | Hard Limit |
|---|---|---|
| Lines changed | < 500 | < 1000 |
| Files changed | < 15 | < 30 |
| Commits | < 10 (squash-merged) | < 20 |

PRs exceeding hard limits must be broken into smaller PRs.

### 4.3 One Concern Per PR

A PR does **one thing**. If you find yourself writing "and also..." in the description, split the PR.

Examples of one concern:
- "Add dockable layout"
- "Fix theme persistence"
- "Upgrade Next.js to 16.3"

Examples of multiple concerns (split these):
- "Add dockable layout and fix theme persistence and upgrade Next.js"

### 4.4 CI Must Pass

When CI is added (post-MVP), all checks must pass:
- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`
- `pnpm test` (when tests exist)

If a check is failing, the PR cannot merge. Fix the failure or revert the offending change.

### 4.5 Merge Strategy

- **Squash and merge** to `main`
- Squash commit message = PR title (must follow commit format)
- Delete the branch after merge

---

## 5. Code Review Guidelines

### 5.1 For Authors

Before requesting review:

1. **Self-review your PR**. Read every line of the diff. You'll catch 80% of issues yourself.
2. **Run all verification gates locally**: `pnpm typecheck && pnpm lint && pnpm build`
3. **Test manually** if UI is affected. Take screenshots.
4. **Write a clear PR description**. Reviewers shouldn't have to guess your intent.
5. **Keep PRs small**. Smaller PRs review faster and more thoroughly.
6. **Comment on your own code** to highlight tricky areas or decisions you're unsure about.

### 5.2 For Reviewers

#### Review for:

1. **Correctness** — Does the code do what it claims? Are edge cases handled?
2. **Architecture** — Does it follow `ARCHITECTURE.md`? Are boundaries respected?
3. **Standards** — Does it follow `CODING_STANDARDS.md`?
4. **UI compliance** — Does it follow `UI_SPECIFICATION.md` (if UI)?
5. **Tests** — Are tests adequate? Do they cover failure paths?
6. **Performance** — Are there obvious performance issues (re-renders, layout thrash, N+1 queries)?
7. **Accessibility** — Does it meet WCAG AA? Keyboard accessible? Screen reader friendly?
8. **Security** — Input validation, no `eval`, no `dangerouslySetInnerHTML` without need.

#### Review style:

- **Be kind**. Critique the code, not the person.
- **Be specific**. "This is wrong" is unhelpful. "This will throw if `props.value` is null because..." is helpful.
- **Ask, don't tell**. "Did you consider using a Map here?" rather than "Use a Map."
- **Distinguish blocking from non-blocking**. Use comments:
  - `Blocking: <must fix before merge>`
  - `Suggestion: <optional improvement>`
  - `Question: <clarification>`
- **Approve explicitly**. Don't leave reviewers guessing. Use GitHub's approve / request changes / comment buttons.
- **Review in a timely manner**. Aim for < 24 hours on weekdays.

### 5.3 Approval Rules

- **1 approval required** for PRs < 100 lines changed
- **2 approvals required** for PRs ≥ 100 lines changed or touching `ARCHITECTURE.md`, `UI_SPECIFICATION.md`, or `DECISIONS.md`
- **Architect approval required** for changes to `DECISIONS.md` (architectural decisions are immutable once approved)

### 5.4 Resolving Disagreements

1. Discuss in the PR comments
2. If unresolved, sync over chat or call
3. If still unresolved, escalate to the project lead
4. The project lead's decision is final

---

## 6. Testing Expectations

### 6.1 Current State (M1)

No automated tests yet. Verification is via:
- TypeScript strict mode (catches type errors)
- ESLint with `max-warnings 0` (catches code quality issues)
- `pnpm build` (catches build-time issues)
- Manual testing per `UI_SPECIFICATION.md`

### 6.2 Future Test Strategy (Post-M1)

When tests are added (Step 2+), the strategy is:

| Layer | Tool | Coverage Target |
|---|---|---|
| Unit | Vitest | 80% on `lib/`, 70% on `stores/` |
| Component | Vitest + React Testing Library | Critical paths |
| E2E | Playwright | 6 spec files per milestone |
| Visual regression | Playwright screenshots | 3 themes × key screens |

### 6.3 What Must Be Tested

- **Project lifecycle**: create → save → close → reopen → verify state
- **Workspace persistence**: rearrange panels → save → reload → layout restored
- **Theme application**: switch theme → CSS variables update → persisted across reload
- **Command palette**: open → search → execute → result
- **Keyboard shortcuts**: every default keybinding fires the right command
- **Migration logic**: project file with older schema version loads correctly

### 6.4 Test File Location

Co-locate tests with the code they test:

```
components/ui/
  button.tsx
  button.test.tsx        ← unit/component test

lib/theme/
  themeManager.ts
  themeManager.test.ts   ← unit test

tests/e2e/
  dashboard.spec.ts      ← e2e test
  theme-switching.spec.ts
```

### 6.5 Test Naming

```
<subject>.<condition>.<expected-result>
```

Examples:
```
themeManager.applyTheme() sets data-theme attribute on documentElement
themeStore.setMode() persists to localStorage
ProjectGrid renders empty state when no projects
```

### 6.6 Test Structure (AAA)

```typescript
it('themeStore.setMode() persists to localStorage', () => {
  // Arrange
  const store = useThemeStore.getState();

  // Act
  store.setMode('light');

  // Assert
  expect(localStorage.getItem('aether:theme')).toContain('"mode":"light"');
});
```

---

## 7. Pre-Commit Checklist

Before committing, verify:

- [ ] `pnpm typecheck` passes with zero errors
- [ ] `pnpm lint` passes with zero warnings
- [ ] `pnpm build` succeeds
- [ ] No `console.log` in production code
- [ ] No `TODO` / `FIXME` / `XXX` without an issue reference
- [ ] No commented-out code
- [ ] No `any` type (use `unknown` and narrow)
- [ ] UI follows `UI_SPECIFICATION.md` (if UI change)
- [ ] Code follows `CODING_STANDARDS.md`
- [ ] Commit message follows §3 format
- [ ] PR description follows §4.1 template
- [ ] Branch name follows §2.2 format
- [ ] All conflicts with `main` resolved

---

## Cross-References

- **`CODING_STANDARDS.md`** — The rules every PR must follow
- **`PROJECT_STRUCTURE.md`** — Where new code should go
- **`ARCHITECTURE.md`** — Architectural boundaries PRs must respect
- **`UI_SPECIFICATION.md`** — UI requirements PRs must implement
- **`DECISIONS.md`** — Architectural decisions PRs must not silently overturn
- **`CHANGELOG.md`** — Released changes (updated on merge to `main`)
