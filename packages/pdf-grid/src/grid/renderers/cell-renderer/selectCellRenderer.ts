import type { GridRow } from "../../interface";

export function selectCellRenderer(row: GridRow, columnId: string) {
  return row.cells[columnId] ?? "";
}
