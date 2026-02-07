import type { ChangeEvent } from "react";
import { SPEED_MIN_MS, SPEED_MAX_MS } from "../../config/constants";
import "./GameControls.css";

export interface GameControlsProps {
  generation: number;
  livingCellsCount: number[];
  isAutoplay: boolean;
  speedMs: number;
  expanded: boolean;
  onToggleExpand: () => void;
  onSpeedChange: (ms: number) => void;
  onRandom: () => void;
  onAutoGenerate: () => void;
  onNextGeneration: () => void;
  onReset: () => void;
}

/** Game controls: speed, randomize, start/pause, next, reset, and expand/collapse. */
export function GameControls({
  generation,
  livingCellsCount,
  isAutoplay,
  speedMs,
  expanded,
  onToggleExpand,
  onSpeedChange,
  onRandom,
  onAutoGenerate,
  onNextGeneration,
  onReset,
}: GameControlsProps) {
  return (
    <div
      className={`controls-tab ${expanded ? "" : "controls-tab--collapsed"}`}
      role="toolbar"
      aria-label="Game controls"
      aria-expanded={expanded}
    >
      <button
        type="button"
        className="controls-tab__toggle"
        onClick={onToggleExpand}
        aria-label={expanded ? "Collapse game controls" : "Expand game controls"}
        title={expanded ? "Collapse" : "Game controls"}
      >
        {expanded ? "−" : "☰"}
      </button>
      <div className="controls-tab__content">
        <div className="score">
          <span className="generation">Gen: {String(generation).padStart(3, "0")}</span>
          <span className="living-cells">
            Cells: {String(livingCellsCount.at(-1) ?? 0).padStart(3, "0")}
          </span>
        </div>

        <div className="speed-slider-wrap">
          <label className="speed-label" htmlFor="speed-slider">
            Speed
          </label>
          <input
            id="speed-slider"
            type="range"
            min={SPEED_MIN_MS}
            max={SPEED_MAX_MS}
            value={SPEED_MAX_MS + SPEED_MIN_MS - speedMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onSpeedChange(SPEED_MAX_MS + SPEED_MIN_MS - Number(e.target.value))
            }
            className="speed-slider"
            title={`${speedMs} ms per generation (right = faster)`}
          />
        </div>

        <button className="menu-item" onClick={onRandom} disabled={generation !== 0}>
          <span>⇆</span> Randomize
        </button>

        <button
          className="menu-item"
          onClick={onAutoGenerate}
          disabled={livingCellsCount.at(0) === 0}
        >
          {isAutoplay ? (
            <>
              <span>⏸︎</span> Pause
            </>
          ) : (
            <>
              <span>⏵︎</span> Start
            </>
          )}
        </button>

        <button
          className="menu-item"
          onClick={onNextGeneration}
          disabled={isAutoplay || livingCellsCount.at(0) === 0}
        >
          <span>⏯︎</span> Next
        </button>

        <button
          className="menu-item"
          onClick={onReset}
          disabled={generation === 0 && livingCellsCount.at(0) === 0}
        >
          <span>⏹︎</span> Reset
        </button>
      </div>
    </div>
  );
}
