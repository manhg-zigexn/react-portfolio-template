# Level 6 Harness — Design Spec

## Context

**Project:** React portfolio (Week 2, Path A)  
**Goal:** Reach Level 6 (Harness Engineering) on the Agentic Engineering ladder.  
**Starting level:** 5 — Superpowers skills wired up, no automated test gate.

## Foundation Evidence (Levels 3–5)

- **L3/L4 — Context & Compounding:** Add `CLAUDE.md` to the repo root with React best-practice rules, project structure notes, and search-feature context. This is the context layer every agent in this project will consult.
- **L5 — MCPs & Skills:** Superpowers skills active via `.claude/settings.json` (brainstorming, writing-plans, verification, TDD, systematic-debugging, etc.).

## Harness Design (Level 6)

### Part 1 — Test suite

**Framework:** Vitest (already installed, `npm test` runs `vitest run`)  
**Location:** `src/tests/portfolioSearch.test.js`  
**Coverage:**
- `filterPortfolioItems` — empty query returns all, title match, tag match, description match (strips HTML), no-match returns empty
- `stripHtml` — removes tags, handles null/undefined

All 7 tests pass today. No new tests need to be written; the suite is the artifact.

### Part 2 — CI gate

**File:** `.github/workflows/ci.yml` (separate from the existing `deploy.yml`)  
**Trigger:** `push` and `pull_request` on every branch  
**Steps:**
1. Checkout
2. Setup Node 20
3. `npm ci`
4. `npm test` — blocks on failure
5. `npm run lint` — ESLint, blocks on failure (bonus: type-checked lint)

The existing `deploy.yml` stays unchanged (deploys to Pages on push to `main` only).

### CLAUDE.md — React best practices

The file will cover:
- Component design: small, single-purpose, composable
- State: lift only when shared; prefer local state; use context for cross-cutting concerns (theme, language, navigation)
- Hooks: extract logic into custom hooks; keep components declarative
- Data: keep JSON data files in `public/data/`; use `DataProvider` to fetch/parse
- Styling: SCSS modules per component; no inline styles
- Testing: Vitest + node environment; test pure logic in `src/hooks/`; keep tests close to their modules
- Search feature: `portfolioSearch.js` is the canonical search logic — pure functions, no side effects, always test changes here

## Backpressure Demo

1. Intentionally break one test (e.g. change `toHaveLength(3)` → `toHaveLength(99)` in the empty-query case)
2. Commit and push — CI run goes red
3. Revert the break and push — CI run goes green
4. Capture both states (screenshots / CI URL) as evidence

## Acceptance Criteria

- [ ] `CLAUDE.md` present at repo root with React best-practice rules
- [ ] `npm test` passes (7/7) locally
- [ ] `.github/workflows/ci.yml` runs test + lint on every push/PR
- [ ] Backpressure demo: red CI run captured, then green CI run captured
- [ ] (Bonus) `npm run lint` step included in the gate
