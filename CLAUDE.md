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
