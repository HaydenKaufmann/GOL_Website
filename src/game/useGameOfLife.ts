import { useState, useEffect, useRef } from "react";
import { assocPath } from "ramda";
import type { LifeGrid } from "./types";
import { generateLifeGrid, parseCsvToLifeGrid, countLiveCells, generateLifeCell } from "./grid";
import { updateLifeGrid } from "./rules";
import {
  SPEED_DEFAULT_MS,
  DEFAULT_BORDER_LIMITED,
  DEFAULT_STOP_WHEN_BLANK,
} from "../config/constants";

/** Served from public/start_grid.csv. To regenerate: use initialPattern.HAYDEN_KAUFMANN_CSV or build from src/initialPattern.ts. */
const INITIAL_GRID_URL = "/start_grid.csv";

export interface UseGameOfLifeOptions {
  borderLimited?: boolean;
  stopWhenBlank?: boolean;
  initialGridUrl?: string;
}

export function useGameOfLife(options: UseGameOfLifeOptions = {}) {
  const {
    borderLimited = DEFAULT_BORDER_LIMITED,
    stopWhenBlank = DEFAULT_STOP_WHEN_BLANK,
    initialGridUrl = INITIAL_GRID_URL,
  } = options;

  const [isAutoplay, setIsAutoplay] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [grid, setGrid] = useState<LifeGrid>(() => generateLifeGrid({}));
  const [livingCellsCount, setLivingCellsCount] = useState([0]);
  const [speedMs, setSpeedMs] = useState(SPEED_DEFAULT_MS);
  const defaultGridRef = useRef<LifeGrid | null>(null);
  const ticker = useRef<ReturnType<typeof setInterval> | number>(0);

  useEffect(() => {
    fetch(initialGridUrl)
      .then((res) =>
        res.ok ? res.text() : Promise.reject(new Error("Failed to load start grid"))
      )
      .then((csv) => {
        const parsed = parseCsvToLifeGrid(csv);
        defaultGridRef.current = parsed;
        setGrid(parsed);
        setLivingCellsCount([countLiveCells(parsed)]);
      })
      .catch(() => {
        const fallback = generateLifeGrid({});
        defaultGridRef.current = fallback;
        setGrid(fallback);
        setLivingCellsCount([countLiveCells(fallback)]);
      });
  }, [initialGridUrl]);

  useEffect(() => {
    const t = setTimeout(() => setIsAutoplay(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const updateLivingCellsCount = (lives: number) => {
    setLivingCellsCount((livingCellsList) => {
      const clone = [...livingCellsList];
      clone[generation] = lives;
      return clone;
    });
  };

  const handleCellToggle = (line: number, col: number) => {
    setGrid((currentGrid) => {
      const cell = currentGrid[line][col];
      const newAlive = !cell.isAlive;
      const newCell = generateLifeCell(line, col, newAlive, newAlive ? 1 : 0);
      const newGrid = assocPath([line, col], newCell, currentGrid);
      updateLivingCellsCount(countLiveCells(newGrid));
      return newGrid;
    });
  };

  const handleNextGeneration = () => setGeneration((g) => g + 1);

  const handleReset = () => {
    setLivingCellsCount(
      defaultGridRef.current ? [countLiveCells(defaultGridRef.current)] : [0]
    );
    setGeneration(0);
    setGrid(defaultGridRef.current ?? generateLifeGrid({}));
    setIsAutoplay(false);
  };

  const handleRandom = () => {
    const newGrid = generateLifeGrid({ randomize: true });
    updateLivingCellsCount(countLiveCells(newGrid));
    setGrid(newGrid);
  };

  const handleAutoGenerate = () => setIsAutoplay((a) => !a);

  useEffect(() => {
    if (isAutoplay) {
      ticker.current = setInterval(() => setGeneration((g) => g + 1), speedMs);
    }
    return () => clearInterval(ticker.current);
  }, [isAutoplay, speedMs]);

  useEffect(() => {
    if (generation === 0) {
      updateLivingCellsCount(countLiveCells(grid));
      return;
    }
    const newGrid = updateLifeGrid(grid, borderLimited);
    const livingCells = countLiveCells(newGrid);
    if (stopWhenBlank && livingCells === 0) setIsAutoplay(false);
    updateLivingCellsCount(livingCells);
    setGrid(newGrid);
  }, [isAutoplay, generation]);

  return {
    grid,
    generation,
    livingCellsCount,
    isAutoplay,
    speedMs,
    setSpeedMs,
    handleCellToggle,
    handleNextGeneration,
    handleReset,
    handleRandom,
    handleAutoGenerate,
  };
}
