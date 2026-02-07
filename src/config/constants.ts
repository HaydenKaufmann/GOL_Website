/** Grid dimensions and display */
export const DEFAULT_LINES = 50;
export const DEFAULT_COLS = 100;
export const DEFAULT_TICKER_MILISSECONDS = 100;
export const CELL_SIZE_PX = 10;
export const GRID_GAP_PX = 1;
export const DEFAULT_RANDOM_PROBABILITY_OF_LIFE = 15 / 100;

/** Speed slider (ms per generation) */
export const SPEED_MIN_MS = 16;
export const SPEED_MAX_MS = 400;
export const SPEED_DEFAULT_MS = 90;

/** Cell age palettes (index 0–3 by generations alive) */
export const PALETTES = {
  red: ["#ffcccc", "#ff9999", "#ff6666", "#ff3333"],
  green: ["#ccffcc", "#99ff99", "#66ff66", "#33cc33"],
  blue: ["#5c85af", "#90adc9", "#c5d4e3", "#fafbfc"],
} as const;

export type PaletteKey = keyof typeof PALETTES;

/** Resume panel wheel-reveal */
export const RESUME_REVEAL_MIN = 0.1;
export const ROLL_SENSITIVITY = 0.004;

/** Game options */
export const DEFAULT_BORDER_LIMITED = false;
export const DEFAULT_STOP_WHEN_BLANK = true;
