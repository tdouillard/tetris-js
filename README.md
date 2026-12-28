# Tetris JS

[![Hub](https://img.shields.io/badge/listed%20on-Hub-5b6cff)](https://tdouillard.github.io/hub/)
[![CI](https://github.com/tdouillard/tetris-js/actions/workflows/ci.yml/badge.svg)](https://github.com/tdouillard/tetris-js/actions/workflows/ci.yml)

<!-- hub: kind=game icon=blocks en="Falling-block puzzle game with touch controls and local high scores" fr="Jeu de blocs qui tombent, avec commandes tactiles et meilleurs scores locaux" de="Fallende-Blöcke-Puzzlespiel mit Touch-Steuerung und lokalen Highscores" -->

A responsive Tetris game in vanilla JavaScript for desktop and mobile browsers. It has keyboard and touch controls, a ghost piece and a top-10 high score table kept in the browser.

**Live:** https://tdouillard.github.io/tetris-js/

## Screenshots

| Home | Playing |
|---|---|
| ![Home](screenshots/home.png) | ![Playing](screenshots/play.png) |

## Features

- The 7 classic pieces, line clearing, levels every 10 lines, speed that rises with the level
- Ghost piece that shows where the current piece will land
- Keyboard controls, on-screen touch buttons and swipe gestures
- Top-10 high scores (score, lines, level, date) saved in `localStorage`
- Pause and resume at any time, with background music (placeholder track)
- The version at the bottom of the start screen opens a "What's new" panel with the changes of each version

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move left / right | `←` / `→` | Swipe left / right, or the arrow buttons |
| Soft drop | `↓` | Swipe down, or `↓` |
| Rotate | `↑` | Tap, or `↻` |
| Hard drop | `Space` | Swipe up, or `DROP` |
| Pause / resume | `P` or `Esc` | `PAUSE` |

Scoring: 100 / 300 / 500 / 800 × level for 1 / 2 / 3 / 4 lines, plus 2 points per cell on a hard drop.

## Getting started

### Prerequisites

- Node 22+ and npm

### Setup

```sh
git clone https://github.com/tdouillard/tetris-js.git
cd tetris-js
npm install
```

### Run

```sh
npm run dev      # http://localhost:5173/tetris-js/
```

### Test

Vitest is set up (jsdom, v8 coverage, files matching `src/**/*.test.js`), but the repo has no test files yet, so `npm test` and `npm run coverage` stop with "No test files found".

Once tests exist, add the Hub tests and coverage badges (see the Hub README, *Test badges*).

### Lint

```sh
npm run lint     # ESLint, warnings only for now
```

### Deploy

Pushes to `dev` deploy the source files as they are (`index.html`, `package.json`, `CHANGELOG.md`, `src/`, `styles/`, `assets/`, `vendor/`) with GitHub Pages (Actions). The page reads its version from `package.json` and the "What's new" panel reads `CHANGELOG.md`. There is no bundling: the scripts are classic scripts sharing globals, which `npm run build` cannot bundle (its `dist/` has no game code). The game is served at https://tdouillard.github.io/tetris-js/.

## Project structure

```
index.html            page with the menu, game, high score and game-over screens
CHANGELOG.md          versions and what changed for players
src/app.js            starts the app and runs the game loop
src/core/             pieces, board and game engine (scoring, levels)
src/ui/               canvas rendering, keyboard/touch input, screen switching
src/storage/          high scores in localStorage
src/ui/whats-new.js   registers the version line and its "What's new" panel
vendor/hub-kit/       copies of the Hub kit's changelog panel (not edited by hand)
styles/main.css       responsive styles
assets/               background music (placeholder)
screenshots/          README screenshots
```

To customize it, piece colors are in `src/core/pieces.js`, scoring in `src/core/game.js`, key bindings in `src/ui/controls.js` and styles in `styles/main.css`.

## Contributing

1. Create a branch: `feat/<topic>` or `fix/<topic>`.
2. `npm run lint` reports no errors. Add tests under `src/` (`*.test.js`) for new logic.
3. Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. Open a PR against `dev` with a short description, and a screenshot for UI changes.

Details in [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents: see [AGENTS.md](AGENTS.md).

## License

The repo has no license file.
