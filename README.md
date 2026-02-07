## About

**Conway's Game of Life** is a zero-player cellular automaton: cells live or die by simple rules, producing complex, emergent patterns.

- **Game:** Click cells to toggle them, adjust speed, randomize, step, and run/pause the simulation.

Built with **React**, **TypeScript**, and **Vite**. Styled for readability and quick local or containerized runs.

---

## Features

| Area | Description |
|------|-------------|
| **Grid** | Click cells to toggle; supports custom patterns (e.g. from `public/start_grid.csv`). |
| **Controls** | Speed slider, Randomize, Start/Pause, Next, Reset; collapsible toolbar (top-right). |
| **Resume panel** | Tabbed content: intro, writeups (EHE report with expandable sections), and resume. |
| **Stack** | React 18, TypeScript, Vite 4; ESLint, Prettier, and type-checked build. |

---

## Tech stack

- **React** 18 + **TypeScript**
- **Vite** (dev server and production build)
- **ESLint** + **Prettier** (code style and formatting)

---

## Getting started

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Then open the URL shown in the terminal (e.g. `http://localhost:5173/`). For repo-root setups, the app may be served under a base path (e.g. `/react-game-of-life/`).

### Build

```bash
npm run build
```

Output is in `dist/`. To preview the production build locally:

```bash
npm run preview
```

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + Vite production build |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | Run ESLint on `src/` |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run prettier` | Check formatting |
| `npm run prettier:fix` | Apply Prettier |
| `npm run format` | Prettier + ESLint fix |

---

## Project structure

```
react-game-of-life/
├── public/           # Static assets, start_grid.csv, report assets
├── src/
│   ├── components/   # GameControls, LifeGrid, Resume (panel, writeups, etc.)
│   ├── config/      # Constants (e.g. grid size, speed bounds)
│   ├── game/        # Grid logic, rules, useGameOfLife hook
│   ├── App.tsx      # Root: grid, controls, resume panel
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
├── Dockerfile        # Optional container build
└── nginx.conf        # Optional nginx config for container
```

---

## Further reading

- **[LionyxML/react-game-of-life](https://github.com/LionyxML/react-game-of-life)** — This repository.
- **[Catagolue](https://catagolue.hatsya.com/home)** — Large-scale database and distributed search for objects in Conway’s Game of Life and related cellular automata; great for exploring patterns and the ecosystem beyond this app.

---

## License

[GPL-2.0](LICENSE)
