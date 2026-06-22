# Level 6 Harness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bring the React portfolio to Level 6 (Harness Engineering) by adding a CLAUDE.md context file and a GitHub Actions CI gate that runs tests and lint on every push/PR.

**Architecture:** CLAUDE.md provides L3/L4 context for agents working in the repo. The existing Vitest suite (`src/tests/portfolioSearch.test.js`, 7 tests) provides L6 part 1. A new `ci.yml` workflow separate from `deploy.yml` provides L6 part 2 — it runs `npm test` and `npm run lint` on every push/PR to every branch and blocks on failure.

**Tech Stack:** React 18, Vite 6, Vitest 4, ESLint 9, GitHub Actions

---

### Task 1: Add CLAUDE.md

**Files:**
- Create: `CLAUDE.md`

- [ ] **Step 1: Write CLAUDE.md at the repo root**

```markdown
# CLAUDE.md — React Portfolio

## Project overview
Personal portfolio built with React 18 + Vite. Content is driven by JSON files under `public/data/`. The core interactive feature is **portfolio search** (`src/hooks/portfolioSearch.js`).

## Stack
- **UI:** React 18, Bootstrap 5, SCSS modules per component
- **Build:** Vite 6 (base path `/react-portfolio-template/`)
- **Tests:** Vitest 4 (`npm test` = `vitest run`, node environment)
- **Lint:** ESLint 9 (`npm run lint`)
- **Deploy:** GitHub Actions → GitHub Pages (push to `main` only)

## Component design
- One component per file. Keep components small and single-purpose.
- Extract reusable logic into custom hooks under `src/hooks/`.
- Use props for component configuration; lift state only when it must be shared.
- Use existing context providers (`DataProvider`, `ThemeProvider`, `NavigationProvider`, etc.) for cross-cutting concerns — do not add new global state without discussion.

## Styling
- Every component has a paired `.scss` file in the same directory.
- No inline styles. No global class overrides outside `src/styles/`.
- Theme variables live in `src/styles/themes/`; use CSS custom properties, not hardcoded colours.

## Data
- All content JSON lives under `public/data/sections/`. Do not hardcode content in components.
- `DataProvider` fetches and parses this data; consume it via the `useData` hook.
- To add a new portfolio item, edit the relevant JSON file — do not touch component code.

## Search feature
- `src/hooks/portfolioSearch.js` exports two pure functions: `filterPortfolioItems` and `stripHtml`.
- These are the canonical search logic. Any change here **must** have a corresponding test update in `src/tests/portfolioSearch.test.js`.
- `filterPortfolioItems(items, query)` matches on title, tags, and HTML-stripped description (case-insensitive).

## Testing rules
- Test pure logic only (hooks, utils). Do not test React component rendering in this suite.
- Tests run with `npm test` (`vitest run`). All tests must pass before committing.
- Test file location: `src/tests/<module-name>.test.js` mirroring the hook path.
- Use `describe` + `it` blocks. Build fixture data with a `makeItem` factory rather than duplicating object literals.

## CI gate
- `npm test` and `npm run lint` run automatically on every push and PR via `.github/workflows/ci.yml`.
- A failing test or lint error blocks the branch. Fix the failure before merging.
- The deploy workflow (`deploy.yml`) is separate and only runs on push to `main`.

## Commit discipline
- Commit after each logical unit of work (one concern per commit).
- Run `npm test` locally before committing changes to `src/hooks/` or `src/tests/`.
```

- [ ] **Step 2: Verify the file exists**

```bash
ls CLAUDE.md
```
Expected: `CLAUDE.md`

- [ ] **Step 3: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: add CLAUDE.md with React best-practice rules for L3/L4 foundation"
```

---

### Task 2: Add CI test gate

**Files:**
- Create: `.github/workflows/ci.yml`

- [ ] **Step 1: Write the CI workflow**

```yaml
name: CI

on:
  push:
  pull_request:

jobs:
  test-and-lint:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Run lint
        run: npm run lint
```

- [ ] **Step 2: Verify tests pass locally before pushing**

```bash
npm test
```
Expected output (all passing):
```
 Test Files  1 passed (1)
      Tests  7 passed (7)
```

- [ ] **Step 3: Verify lint passes locally**

```bash
npm run lint
```
Expected: no errors, exit code 0.

- [ ] **Step 4: Commit and push**

```bash
git add .github/workflows/ci.yml
git commit -m "ci: add CI workflow — runs tests and lint on every push/PR"
git push
```

Expected: the GitHub Actions `CI` workflow triggers, runs both steps, and turns green.

---

### Task 3: Demonstrate backpressure (red → green)

**Files:**
- Modify: `src/tests/portfolioSearch.test.js` (temporarily break, then revert)

- [ ] **Step 1: Intentionally break a test**

In `src/tests/portfolioSearch.test.js`, change line 16:
```js
// Before (correct)
expect(filterPortfolioItems(ITEMS, '')).toHaveLength(3)

// After (intentionally broken)
expect(filterPortfolioItems(ITEMS, '')).toHaveLength(99)
```

- [ ] **Step 2: Verify the test fails locally**

```bash
npm test
```
Expected output includes:
```
AssertionError: expected Array(3) to have a length of 99 but got 3
 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
```

- [ ] **Step 3: Commit and push the broken test**

```bash
git add src/tests/portfolioSearch.test.js
git commit -m "test: intentional break for backpressure demo (RED)"
git push
```

Expected: CI run turns **red** — `Run tests` step fails. Capture a screenshot of the red CI run from the GitHub Actions UI.

- [ ] **Step 4: Revert the break**

Restore line 16 to:
```js
expect(filterPortfolioItems(ITEMS, '')).toHaveLength(3)
```

- [ ] **Step 5: Verify tests pass again locally**

```bash
npm test
```
Expected:
```
 Test Files  1 passed (1)
      Tests  7 passed (7)
```

- [ ] **Step 6: Commit and push the fix**

```bash
git add src/tests/portfolioSearch.test.js
git commit -m "test: fix intentional break — restore correct assertion (GREEN)"
git push
```

Expected: CI run turns **green**. Capture a screenshot of the green CI run.

---

## Self-Review

**Spec coverage:**
- L3/L4 (CLAUDE.md) → Task 1 ✓
- L5 (skills) → already in place, no task needed ✓
- L6 part 1 (tests) → tests pre-exist; Task 2 step 2 verifies them ✓
- L6 part 2 (CI gate) → Task 2 ✓
- Backpressure demo (red → green) → Task 3 ✓
- Bonus lint in gate → Task 2, step 3 and ci.yml ✓

**Placeholder scan:** No TBDs, no vague steps, all commands include expected output.

**Type consistency:** No shared types across tasks — each task is self-contained.
