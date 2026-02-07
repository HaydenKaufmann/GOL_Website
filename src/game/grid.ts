import type { ILifeGridCell, LifeGrid, ILifeGridProps } from "./types";
import {
  DEFAULT_LINES,
  DEFAULT_COLS,
  DEFAULT_RANDOM_PROBABILITY_OF_LIFE,
} from "../config/constants";

export function generateLifeCell(
  line: number,
  col: number,
  isAlive: boolean,
  generationsAlive: number = isAlive ? 1 : 0,
): ILifeGridCell {
  return {
    line,
    col,
    key: `cell-${line}-${col}`,
    isAlive,
    generationsAlive,
  };
}

export function generateLifeGrid({
  lines = DEFAULT_LINES,
  columns = DEFAULT_COLS,
  randomize = false,
}: ILifeGridProps): LifeGrid {
  return Array.from(Array(lines).fill(null), () => Array(columns).fill(null)).map(
    (line, lineIndex) =>
      line.map((_col, colIndex) => {
        const isAlive = randomize
          ? Math.random() < DEFAULT_RANDOM_PROBABILITY_OF_LIFE
          : false;
        return generateLifeCell(lineIndex, colIndex, isAlive, isAlive ? 1 : 0);
      }),
  );
}

/** Parse a CSV grid (1=alive, 0=dead) into a LifeGrid. Strips BOM and normalizes line endings. */
export function parseCsvToLifeGrid(csv: string): LifeGrid {
  const normalized = csv.replace(/^\uFEFF/, "").trim();
  const lines = normalized.split(/\r?\n/).filter((line) => line.length > 0);
  return lines.map((row, lineIndex) =>
    row.split(",").map((val, colIndex) => {
      const isAlive = val.trim() === "1";
      return generateLifeCell(lineIndex, colIndex, isAlive, isAlive ? 1 : 0);
    }),
  );
}

export function countLiveCells(lifeGrid: LifeGrid): number {
  return lifeGrid
    .map((line) => line.map((cell) => cell?.isAlive))
    .flat()
    .filter(Boolean).length;
}
