export type GridColumn = {
  id: string;
  label: string;
};

export type GridRow = {
  id: string;
  cells: Record<string, string>;
};

export type CellPosition = {
  row: number;
  col: number;
};

export type SelectionRange = {
  start: CellPosition;
  end: CellPosition;
};
