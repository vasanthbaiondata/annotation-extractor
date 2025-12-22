import { textCellRenderer } from "./textCellRenderer";
import { numberCellRenderer } from "./numberCellRenderer";
import { selectCellRenderer } from "./selectCellRenderer";
import { loadingCellRenderer } from "./loadingCellRenderer";
import { rowControlCellRenderer } from "./rowControlCellRenderer";

/**
 * columnId → renderer
 */
const CELL_RENDERERS: Record<string, any> = {
  __row__: rowControlCellRenderer,
};

export function getCellRenderer(columnId: string) {
  return CELL_RENDERERS[columnId] ?? textCellRenderer;
}
