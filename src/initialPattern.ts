/**
 * 50x100 grid: 1 = ink (alive), 0 = background.
 * "HAYDEN" on first line (rows 21-27), "KAUFMANN" on second line (rows 29-35), centered.
 */

const COLS = 100;
const ROWS = 50;

const LINE1 = [
  "0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1,1,1,0,0,0,1,0,0,0,1,0,0,0,1,1,1,1,0,0,0,1,1,1,1,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,1,1,1,1,1,0,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0",
  "0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,1,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0",
  "0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,0,1,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,0,1,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,0,1,0",
  "0,0,0,0,0,1,1,1,1,1,0,0,0,0,1,1,1,1,1,0,0,0,1,0,1,0,0,1,0,0,0,1,1,1,0,0,0,1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,0,0,1,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,1,1,1,1,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0",
  "0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,1,0",
  "0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,1,0",
  "0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,1,1,1,1,0,0,0,1,1,1,1,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,1,0,0,0,0,0,1,0",
];

function parseRow(s: string): number[] {
  return s.split(",").map(v => (v.trim() === "1" ? 1 : 0));
}

// These are the *slices* inside each composite LINE1 row:
const HAYDEN_SLICE_START = 5;
const HAYDEN_SLICE_LEN = 35;      // your original slice width
const KAUFMANN_SLICE_START = 47;
const KAUFMANN_SLICE_LEN = 47;    // your original slice width

// Pre-slice into independent “word rows”
const HAYDEN_ROWS: number[][] = LINE1.map(r =>
  parseRow(r).slice(HAYDEN_SLICE_START, HAYDEN_SLICE_START + HAYDEN_SLICE_LEN)
);

const KAUFMANN_ROWS: number[][] = LINE1.map(r =>
  parseRow(r).slice(KAUFMANN_SLICE_START, KAUFMANN_SLICE_START + KAUFMANN_SLICE_LEN)
);

function stampCentered(grid: number[][], glyphRows: number[][], rowStart: number) {
  const glyphH = glyphRows.length;
  const glyphW = glyphRows[0]?.length ?? 0;
  const colStart = Math.floor((COLS - glyphW) / 2);

  for (let r = 0; r < glyphH; r++) {
    for (let c = 0; c < glyphW; c++) {
      grid[rowStart + r][colStart + c] = glyphRows[r][c];
    }
  }
}

function buildGrid(): number[][] {
  const grid: number[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(0));

  // Put the names on separate rows
  stampCentered(grid, HAYDEN_ROWS, 21);
  stampCentered(grid, KAUFMANN_ROWS, 29);

  return grid;
}

function gridToCsv(grid: number[][]): string {
  return grid.map(row => row.join(",")).join("\n");
}

export const HAYDEN_KAUFMANN_CSV = gridToCsv(buildGrid());
