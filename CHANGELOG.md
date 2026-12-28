# Changelog

One version per change that users can notice, newest first. A feature bumps the minor version (x.0.0 to x.1.0), a fix bumps the patch version (x.1.0 to x.1.1). Documentation, CI and other internal changes have no version. The version at the top is the one in `package.json` and `package-lock.json`; the game shows it at the bottom of the start screen, and that opens a "What's new" panel with this file.

Versions were numbered afterwards from the commit history, starting at 1.0.0: that is the version `package.json` has had since it was created.

## 1.3.0 - 2026-12-28

### Minor Changes

- The version opens a What's new panel with the changes of each version.

## 1.2.0 - 2026-12-27

### Minor Changes

- The version of the game is shown at the bottom of the start screen.

## 1.1.0 - 2026-12-21

### Minor Changes

- Links to the game show a preview with a title, a description and a banner when they are shared, and the browser tab shows a Tetris icon. (`98ea3fb`)

## 1.0.0 - 2025-09-17

### Major Changes

- Falling-block puzzle game with the 7 classic pieces, line clearing, a level every 10 lines with a faster fall, a ghost piece that shows where the piece will land, keyboard, touch buttons and swipe controls, pause, and a top-10 high score table kept in the browser. The game board is drawn at the right size when a game starts. (`46ffe8a`, `64114b5`)
