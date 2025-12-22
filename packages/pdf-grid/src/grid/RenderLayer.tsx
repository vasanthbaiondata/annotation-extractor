import { memo } from "react";
import type { GridColumn, GridRow } from "./interface";
import { getCellRenderer } from "./renderers/cell-renderer";

interface RenderLayerProps {
  columns: GridColumn[];
  rows: GridRow[];
}

export const RenderLayer = memo(function RenderLayer({
  columns,
  rows,
}: RenderLayerProps) {
  return (
    <div className="grid-render-layer">
      {rows.map((row) => (
        <div key={row.id} className="grid-row">
          {columns.map((column) => {
            const CellRenderer = getCellRenderer(column.id);

            return (
              <div
                key={column.id}
                className="grid-cell"
                style={{ padding: 0 }}
              >
                {CellRenderer(row, column.id)}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
});
