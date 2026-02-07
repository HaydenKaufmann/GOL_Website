export interface ILifeGridCell {
  line: number;
  col: number;
  key: string;
  isAlive: boolean;
  generationsAlive: number;
}

export type LifeGrid = Array<Array<ILifeGridCell>>;

export interface ILifeGridProps {
  lines?: number;
  columns?: number;
  randomize?: boolean;
}
