# AGENTS.md

## Commands
- Install: `npm install` (npm is the package manager: CI runs `npm ci` from `package-lock.json`)
- Run: `npm run dev` (Vite, port 5173, page at `/tetris-js/`)
- Test: `npm test` (Vitest, watch mode) or `npm run test:run` / `npm run coverage` (one-off). There are no test files yet: these exit with "No test files found" until a `src/**/*.test.js` exists. Once tests exist, they must pass before every commit.
- Lint / format: `npm run lint` / `npm run lint:fix` (ESLint 9)

## Stack and layout
- Vanilla JavaScript, HTML canvas, CSS; Vite for the dev server, Vitest + jsdom + `@vitest/coverage-v8` for tests.
- `index.html` loads the scripts in `src/` as classic `<script>` tags (no ES modules), in dependency order: `core/` → `storage/` → `ui/` → `app.js`.
- `src/core/`: pieces, board, game engine. `src/ui/`: renderer, controls, screens. `src/storage/highscores.js`: `localStorage`.
- CI: `.github/workflows/ci.yml` runs lint and build on pushes to `dev` and on pull requests. The default branch is `dev`.
- Deploy: `.github/workflows/deploy-gh-pages.yml` publishes `index.html`, `src/`, `styles/` and `assets/` unbundled. Any new top-level folder the page loads must be added to its copy step. `npm run build` output is not deployed (it drops the classic scripts).

## Conventions
- Conventional Commits, one topic per PR, PRs against `dev`.
- No new dependency without a reason in the PR.
- Tests go next to the code as `src/**/*.test.js`.

## Don't
- Don't remove the Hub badge from the README: it lists the repo on the Hub.
- Don't commit secrets.
- Don't commit `coverage/` or `dist/`.

## Verification
- After a UI change: refresh `screenshots/` (1280x800 PNGs of the home screen and a game in progress).
