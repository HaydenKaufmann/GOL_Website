# Refactor Plan: React Game of Life

## Current Problems

- **Single 584-line `App.tsx`** mixes:
  - Game-of-Life **engine** (grid creation, neighbor counting, next generation)
  - **Types and constants** (palettes, speeds, dimensions)
  - **UI components** (GameControls, grid cells, resume panel)
  - **App state and side effects** (fetch, timers, resize, wheel)
  - **Resume content** (large inline JSX)
- **No separation of concerns**: engine logic is testable but buried in the UI file.
- **Unused module**: `initialPattern.ts` exists (HAYDEN/KAUFMANN grid) but the app loads `/start_grid.csv` instead; no single source of "initial grid".
- **Monolithic CSS**: `App.css` holds layout, controls, grid, and resume styles in one file.
- **Tight coupling**: Handlers and state live in `App`; changing one concern risks breaking others.

---

## Target Architecture

**Status:** Done: all 8 items. Left: none.

```text
src/
├── main.tsx
├── App.tsx                    # Thin shell: layout + composition only
├── App.css                    # App-level layout only
│
├── config/
│   └── constants.ts           # All numeric/visual constants in one place
│
├── game/
│   ├── types.ts               # ILifeGridCell, LifeGrid, grid options
│   ├── grid.ts                # Pure grid ops: create, parse CSV, count live
│   ├── rules.ts               # Pure rules: neighbors, next state, update grid
│   └── useGameOfLife.ts       # Hook: grid state, generation, tick, controls
│
├── components/
│   ├── GameControls/
│   │   ├── GameControls.tsx
│   │   └── GameControls.css
│   ├── LifeGrid/
│   │   ├── LifeGrid.tsx       # Grid wrapper + scale
│   │   ├── LifeGridCell.tsx    # Single cell (optional for clarity)
│   │   └── LifeGrid.css
│   └── Resume/
│       ├── ResumePanel.tsx    # Structure + wheel reveal
│       ├── ResumeContent.tsx  # Sections only (or data-driven)
│       └── Resume.css
│
├── data/
│   └── resumeData.ts          # Resume copy as data (optional)
│
└── initialPattern.ts          # Keep or integrate with grid loading
```

---

## 1. Constants & Config

**Status:** Done

**File:** `src/config/constants.ts`

**Responsibility:** Single place for all magic numbers and visual config.

**Move here:**
- Grid: `DEFAULT_LINES`, `DEFAULT_COLS`, `CELL_SIZE_PX`, `GRID_GAP_PX`, `DEFAULT_RANDOM_PROBABILITY_OF_LIFE`, `DEFAULT_TICKER_MILISSECONDS`
- Speed: `SPEED_MIN_MS`, `SPEED_MAX_MS`, `SPEED_DEFAULT_MS`
- Palettes: `PALETTES` and `PaletteKey` (or keep type next to game types)
- Resume: `RESUME_REVEAL_MIN`, `ROLL_SENSITIVITY`
- Game options: e.g. `DEFAULT_BORDER_LIMITED`, `DEFAULT_STOP_WHEN_BLANK`

**Benefits:** Easier to tune and test; no hunting through components.

---

## 2. Game Engine (Pure Logic)

**Status:** Done

**Files:** `src/game/types.ts`, `src/game/grid.ts`, `src/game/rules.ts`

**Separation:**

| File    | Contents |
|---------|----------|
| `types.ts` | `ILifeGridCell`, `LifeGrid`, `ILifeGridProps` (or `GridOptions`), any shared game types. |
| `grid.ts`  | `generateLifeCell`, `generateLifeGrid`, `parseCsvToLifeGrid`, `countLiveCells`. All pure functions; no React, no DOM. |
| `rules.ts` | `countCellNeighbors`, `generateFutureAliviness`, `updateLifeGrid`. Pure Conway rules and border mode. |

**Dependencies:**  
`grid.ts` and `rules.ts` use `types.ts`. No dependency on React or UI.

**Benefits:**  
- Engine is unit-testable without React.  
- Rules (wrapping, stop-when-blank) stay in one place.  
- Easy to swap or extend rules later.

---

## 3. Game State Hook

**Status:** Done

**File:** `src/game/useGameOfLife.ts`

**Responsibility:** Own all game state and control logic that currently lives in `App`.

**State:**
- `grid`, `generation`, `livingCellsCount`, `isAutoplay`, `speedMs`
- Refs: `defaultGridRef`, `ticker` (interval handle)

**Effects:**
- Initial load: fetch `/start_grid.csv` (or use `initialPattern`), parse, set grid and living count.
- Optional: â€œstart autoplay after 1.5sâ€ (or move this to `App` if considered UX, not game logic).
- Ticker: when `isAutoplay`, setInterval that increments generation.
- On generation change: compute next grid via `updateLifeGrid`, update live count, optionally stop when blank.

**Handlers (returned from hook):**
- `setGrid`, `handleCellToggle(line, col)`, `handleNextGeneration`, `handleReset`, `handleRandom`, `handleAutoGenerate`, `setSpeedMs`
- Optionally: `defaultGrid` (for reset) so App doesnâ€™t need the ref.

**Parameters:**  
Options object: `borderLimited`, `stopWhenBlank`, maybe `initialGridUrl` or `initialCsv`. Constants come from `config/constants.ts`.

**Benefits:**  
- App and controls only call the hook; no game logic in UI.  
- Same hook could drive a different UI (e.g. headless or CLI).  
- Easier to add features (e.g. presets, undo) in one place.

---

## 4. UI Components

**Status:** Done

### 4.1 GameControls

**Dir:** `src/components/GameControls/`

- **GameControls.tsx:**  
  Props: `generation`, `livingCellsCount`, `isAutoplay`, `speedMs`, `expanded`, and all `on*` handlers.  
  No game logic; only render and callbacks.  
  Use constants from `config/constants.ts` for speed min/max/default.
- **GameControls.css:**  
  Move from `App.css` everything that belongs to the controls tab (`.controls-tab`, `.score`, `.speed-*`, `.menu-item` for controls).

### 4.2 LifeGrid

**Dir:** `src/components/LifeGrid/`

- **LifeGrid.tsx:**  
  Receives `grid`, `palette`, `onCellClick`, and (from parent) dimensions or a ref for the container.  
  Uses `gameAreaRef` (or a ref passed in) and ResizeObserver to compute `scale` so the grid fits.  
  Renders the wrapper div and the grid of cells; uses `CELL_SIZE_PX`, `GRID_GAP_PX` from config.
- **LifeGridCell.tsx (optional):**  
  One cell: `line`, `col`, `isAlive`, `generationsAlive`, `palette`, `onClick`.  
  Keeps `App.tsx` from inlining cell logic and improves readability.
- **LifeGrid.css:**  
  `.game-area`, `.grid-wrapper`, `.grid`, `.gridCell`, `.dead`, `.alive` (and any grid-specific overrides).

**Benefits:**  
- Grid and scaling live in one component.  
- Cell rendering (and any future animation) is isolated.

### 4.3 Resume

**Dir:** `src/components/Resume/`

- **ResumePanel.tsx:**  
  Owns resume visibility state or receives `resumeReveal` and `onWheel` from App.  
  Renders the outer structure (`.resume-tab`, `.resume-tab__paper`, `.resume-tab__inner`) and `ResumeContent` inside.  
  Handles scroll containment (e.g. `resumeInnerRef`) so wheel doesnâ€™t affect reveal when scrolling inside.
- **ResumeContent.tsx:**  
  Pure presentational: sections (Summary, Skills, Projects, Experience, Education, etc.).  
  Either static JSX or map over data from `resumeData.ts`.
- **Resume.css:**  
  All `.resume-*` styles from `App.css`.

**Benefits:**  
- Resume copy can be edited in one place (or from data).  
- Panel behavior (reveal, scroll) is separate from content.

---

## 5. App.tsx (Thin Shell)

**Status:** Done

**Responsibility:** Compose layout and wire hook to components.

- Import `useGameOfLife` and pass options (border limited, stop when blank, etc.).
- Local UI state only: `controlsExpanded`, `resumeReveal`, `handleWheel` (or pass to ResumePanel).
- Render:  
  `GameControls` (with props from hook + expand state),  
  `LifeGrid` (grid, palette, onCellClick, container ref),  
  `ResumePanel` (resume reveal, wheel handler, inner content).
- No game logic, no grid math, no resume copy.

**App.css:**  
Only `.App` and any root-level layout (e.g. flex, overflow).  
Import or rely on component-level CSS for the rest.

---

## 6. Data & Initial Grid

**Status:** Done

- **Resume:**  
  Optionally add `src/data/resumeData.ts` (sections, items, contact) and have `ResumeContent` render from it.  
  Reduces JSX in components and makes copy editable in one place.
- **Initial grid:**  
  - Either: keep loading `/start_grid.csv` in `useGameOfLife` and document that `initialPattern.ts` is for generating that file.  
  - Or: have the hook accept an optional initial grid (or CSV string) and use `initialPattern.HAYDEN_KAUFMANN_CSV` when no CSV is provided.  
  Unifying this removes the split between â€œbuilt-in patternâ€ and â€œfetched CSVâ€.

---

## 7. CSS Strategy

**Status:** Done

- **One CSS file per feature component** (GameControls, LifeGrid, Resume).  
- **Naming:** Keep BEM-like names (e.g. `resume-tab__inner`) to avoid clashes.  
- **App.css:** Only layout that spans the whole app (e.g. `.App`).  
- **index.css:** Keep global resets and base styles.

---

## 8. Practices to Follow

**Status:** Done

- **Pure engine:** `grid.ts` and `rules.ts` have no React, no DOM, no side effects.  
- **Single responsibility:** Each file does one thing (types, grid ops, rules, state, one UI area).  
- **Explicit dependencies:** Hook takes options (border mode, stop when blank); constants from config.  
- **Controlled components:** Game state lives in `useGameOfLife`; components receive data and callbacks.  
- **No business logic in JSX:** Handlers and calculations live in the hook or engine, not in render.  
- **Accessibility:** Keep existing ARIA and roles (toolbar, region, labels) when extracting components.

---

## 9. Suggested Refactor Order

- [x] 1. **Config** – Add `config/constants.ts` and move all constants; update imports in `App.tsx`.
- [x] 2. **Engine** – Add `game/types.ts`, `game/grid.ts`, `game/rules.ts`; move types and pure functions; update `App.tsx` to import from them.
- [x] 3. **Hook** – Add `useGameOfLife.ts`; move state and effects from `App` into the hook; wire App to the hook.
- [x] 4. **GameControls** – Extract component and CSS; pass props from hook + local expand state.
- [x] 5. **LifeGrid** – Extract grid + scaling and cell rendering; move grid CSS.
- [x] 6. **Resume** – Extract ResumePanel and ResumeContent; move resume CSS; optionally add `resumeData.ts`.
- [x] 7. **App** – Strip down to layout and composition; trim `App.css` to layout only.
- [x] 8. **Initial grid** – Decide how `initialPattern.ts` and `start_grid.csv` should work and document or integrate.

After this, `App.tsx` should be short and readable, the game engine should be testable in isolation, and each UI area should be in its own component and CSS file.

