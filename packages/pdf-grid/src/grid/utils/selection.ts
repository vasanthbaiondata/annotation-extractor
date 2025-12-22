import type { CellPosition, SelectionRange } from "../interface";

export function normalizeSelection(
  start: CellPosition,
  end: CellPosition
): SelectionRange {
  return {
    start: {
      row: Math.min(start.row, end.row),
      col: Math.min(start.col, end.col),
    },
    end: {
      row: Math.max(start.row, end.row),
      col: Math.max(start.col, end.col),
    },
  };
}

export function isCellInSelection(
  row: number,
  col: number,
  selection: SelectionRange | null
): boolean {
  if (!selection) return false;

  return (
    row >= selection.start.row &&
    row <= selection.end.row &&
    col >= selection.start.col &&
    col <= selection.end.col
  );
}
