export interface CellPosition {
  row: number;
  columnId: string;
}

export interface SelectionState {
  activeCell: CellPosition | null;
  selectedRows: Record<string, boolean>;
}
