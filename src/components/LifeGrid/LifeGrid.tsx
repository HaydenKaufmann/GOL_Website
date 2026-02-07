import { useEffect, useState, useRef } from "react";
import type { LifeGrid } from "../../game/types";
import type { PaletteKey } from "../../config/constants";
import { CELL_SIZE_PX, GRID_GAP_PX, PALETTES } from "../../config/constants";
import "./LifeGrid.css";

interface LifeGridProps {
  grid: LifeGrid;
  palette: PaletteKey;
  onCellClick: (line: number, col: number) => void;
}

export function LifeGridComponent({ grid, palette, onCellClick }: LifeGridProps) {
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const gridWidthPx = cols * CELL_SIZE_PX + (cols - 1) * GRID_GAP_PX;
  const gridHeightPx = rows * CELL_SIZE_PX + (rows - 1) * GRID_GAP_PX;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || cols === 0 || rows === 0) return;
    const updateScale = () => {
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const s = Math.max(w / gridWidthPx, h / gridHeightPx);
      setScale(s);
    };
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    updateScale();
    return () => observer.disconnect();
  }, [cols, rows, gridWidthPx, gridHeightPx]);

  return (
    <div ref={containerRef} className="game-area">
      <div
        className="grid-wrapper"
        style={{
          width: gridWidthPx,
          height: gridHeightPx,
          transform: `scale(${scale})`,
        }}
      >
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${cols}, ${CELL_SIZE_PX}px)`,
            gridTemplateRows: `repeat(${rows}, ${CELL_SIZE_PX}px)`,
            gap: GRID_GAP_PX,
          }}
        >
          {grid.map((line) =>
            line.map((cell) => {
              const ageIndex = cell.isAlive
                ? Math.min(3, cell.generationsAlive - 1)
                : 0;
              const backgroundColor = cell.isAlive
                ? PALETTES[palette][ageIndex]
                : undefined;
              return (
                <div
                  key={cell.key}
                  className="gridCell dead"
                  style={backgroundColor ? { backgroundColor } : undefined}
                  onClick={() => onCellClick(cell.line, cell.col)}
                />
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
