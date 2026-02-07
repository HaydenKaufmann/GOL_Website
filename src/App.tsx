import { useState } from "react";
import "./App.css";
import type { PaletteKey } from "./config/constants";
import { useGameOfLife } from "./game/useGameOfLife";
import { GameControls } from "./components/GameControls/GameControls";
import { LifeGridComponent } from "./components/LifeGrid/LifeGrid";
import { ResumePanel } from "./components/Resume/ResumePanel";

/** Root app: Game of Life grid, controls, and resume panel. */
function App() {
  const [controlsExpanded, setControlsExpanded] = useState(false);
  const palette: PaletteKey = "blue";

  const {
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
  } = useGameOfLife({});

  return (
    <div className="App" role="main">
      <section className="game-viewport" aria-label="Game">
        <LifeGridComponent
          grid={grid}
          palette={palette}
          onCellClick={handleCellToggle}
        />
      </section>

      <GameControls
        generation={generation}
        livingCellsCount={livingCellsCount}
        isAutoplay={isAutoplay}
        speedMs={speedMs}
        expanded={controlsExpanded}
        onToggleExpand={() => setControlsExpanded((prev: boolean) => !prev)}
        onSpeedChange={setSpeedMs}
        onRandom={handleRandom}
        onAutoGenerate={handleAutoGenerate}
        onNextGeneration={handleNextGeneration}
        onReset={handleReset}
      />

      <div className="scroll-spacer" aria-hidden="true" />
      <ResumePanel />
    </div>
  );
}

export default App;
