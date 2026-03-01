# CLAUDE.md — AI Assistant Guide for HelloWorld

This file provides context for AI assistants (Claude Code and similar tools) working in this repository.

## Project Overview

**HelloWorld** is a browser-based Tic Tac Toe game built with vanilla HTML, CSS, and JavaScript. It runs directly in the browser with no build step, no dependencies, and no server required.

- **Entry point**: `index.html` — open in any modern browser to play
- **Game logic**: `game.js`
- **Styles**: `style.css`

## Repository Structure

```
HelloWorld/
├── index.html    # UI markup: scoreboard, 3×3 grid, control buttons
├── style.css     # Dark-theme styling, CSS Grid layout, animations
├── game.js       # All game logic (state, rendering, event handling)
└── CLAUDE.md     # This file
```

No build artifacts, no `node_modules`, no generated files — what you see is what ships.

## Architecture

### State Management (`game.js`)

All mutable state lives in a single `state` object:

```js
const state = {
  board: Array(9).fill(null),   // null | 'X' | 'O' for each of the 9 cells
  currentPlayer: 'X',           // whose turn it is
  gameOver: false,              // blocks further moves when true
  scores: { X: 0, O: 0, draw: 0 },
};
```

The UI is always derived from `state` — never set DOM values directly; call `render()` instead.

### Key Functions

| Function | Responsibility |
|---|---|
| `render()` | Syncs the entire DOM to `state` (cells, scores, disabled states) |
| `setStatus(text, cls)` | Updates the status bar text and CSS class |
| `checkWinner()` | Returns `{ winner, combo }` on win, `{ winner: null }` on draw, or `null` if game continues |
| `handleCellClick(e)` | Main game loop: validate move → update state → re-render → check result → advance turn |
| `restartGame()` | Resets `board`, `currentPlayer`, `gameOver`; preserves scores |
| `resetScores()` | Resets `scores` then calls `restartGame()` |

### DOM ↔ Logic Coupling

Cell elements carry `data-index` attributes (0–8) that map directly to `state.board` indices. `handleCellClick` reads `e.currentTarget.dataset.index` to identify which cell was clicked.

CSS classes drive visual state:
- `.cell.x` / `.cell.o` — color the mark
- `.cell.winning` — highlights the winning trio with a pulse animation
- `.status.x-turn` / `.status.o-turn` / `.status.win` / `.status.draw` — colors the status text

## Styling Conventions (`style.css`)

- **Theme**: Dark blue-purple gradient background (`#1a1a2e → #16213e → #0f3460`)
- **Player colors**: X = red `#e94560`, O = cyan `#53d8fb`, draws = gray `#a0a0b0`
- **Layout**: CSS Grid (`repeat(3, 1fr)`) for the board; Flexbox for scoreboard and controls
- **Responsive**: A single breakpoint at `max-width: 420px` shrinks the board and heading
- **Animations**: `@keyframes pulse` used on `.cell.winning` for the win highlight

Keep new styles consistent with the existing dark theme and color palette.

## Development Workflow

### Running the App

No build step needed. Open `index.html` directly:

```bash
# macOS / Linux
open index.html
# or simply drag index.html into a browser
```

For live-reload during development, any simple static file server works:

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .
```

### Making Changes

1. Edit `index.html`, `style.css`, or `game.js`
2. Refresh the browser — changes are live immediately
3. No compilation, transpilation, or bundling required

## Coding Conventions

- **Strict mode**: `game.js` uses `'use strict'` — keep this
- **No external libraries**: the project intentionally has zero dependencies; do not add npm packages or CDN imports without explicit discussion
- **State is the source of truth**: always mutate `state` first, then call `render()` — never write directly to DOM text/attributes for game data
- **ES6+**: arrow functions, `const`/`let`, template literals, destructuring, `Array` methods — all fine; avoid IE-era patterns
- **Accessibility**: HTML buttons have `aria-label` attributes; preserve these when modifying markup

## Testing

There is currently no automated test framework. Manual testing steps:

1. Open `index.html` in a browser
2. Play a full game to completion (X win, O win, draw — test all three outcomes)
3. Verify the scoreboard increments correctly
4. Click "Restart Game" — board clears, scores persist
5. Click "Reset Scores" — board and scores both reset
6. Verify responsive layout at narrow viewport (≤ 420 px)

When adding features, consider whether the `checkWinner` logic or `state` shape changes require additional manual test cases.

## Git Conventions

- **Main branch**: `master`
- **Feature branches**: use the `claude/` prefix for AI-generated branches (e.g., `claude/add-claude-documentation-Uww15`)
- **Commit messages**: imperative mood, short summary line (e.g., `Add win-streak tracking`)
- There are no pre-commit hooks or lint checks at this time

## Known Limitations / Future Work

- No AI opponent — two-player local only
- Scores are in-memory and reset on page reload (no localStorage persistence)
- No automated tests
- No linting or formatting tooling configured
