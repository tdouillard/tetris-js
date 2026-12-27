# Contributing

## Setup

```sh
npm install
npm run dev      # http://localhost:5173/tetris-js/
```

Use npm (CI installs with `npm ci` from `package-lock.json`).

## Workflow

1. Branch from `dev`: `feat/<topic>`, `fix/<topic>`, `docs/<topic>` or `chore/<topic>`.
2. Keep one topic per PR.
3. Run `npm run lint` and fix any errors.
4. Add Vitest tests for new game logic as `src/**/*.test.js`, and run `npm run coverage`. Coverage must not drop once tests exist.
5. For UI changes, update the PNGs in `screenshots/` (1280x800) and attach a screenshot to the PR.
6. Open the PR against `dev` with a short description of what changed and why.

## Versions

Every change players can notice adds a version at the top of [CHANGELOG.md](CHANGELOG.md) in the same PR: a feature bumps the minor version, a fix bumps the patch. Set the same version in `package.json` and `package-lock.json`. Docs, CI and internal changes need no version. CI checks the changelog.

## Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`, `refactor:`.

## Dependencies

Don't add a dependency without explaining why in the PR.

## Don't

- Remove the Hub badge from the README.
- Commit secrets, `coverage/` or `dist/`.
