import type { GridRow } from "../../interface";

export function textCellRenderer(row: GridRow, columnId: string) {
  return row.cells[columnId] ?? "";
}
