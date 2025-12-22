import type { GridRow } from "../../interface";

export function numberCellRenderer(row: GridRow, columnId: string) {
  return row.cells[columnId] ?? "";
}
