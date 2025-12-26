import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { GridColumn, GridRow } from "./interface";
import { createSelectionStore } from "@pdf-grid-core";
import { getCellRenderer } from "./renderers/cell-renderer";

export interface GridProps {
  columns: GridColumn[];
  rows: GridRow[];
  onCellEdited?: (
    rowIndex: number,
    columnId: string,
    value: string
  ) => void;
  style?: CSSProperties;
}

export function Grid({
  columns,
  rows,
  onCellEdited,
  style,
}: GridProps) {
  // Create selection store once per Grid instance using useState
  const [selectionStore] = useState(() => createSelectionStore());
  const [, forceRender] = useState(0);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const { activeCell, selectedRows } = selectionStore.getState();

  // Focus active input
  useEffect(() => {
    if (!activeCell) return;
    const key = `${activeCell.row}-${activeCell.columnId}`;
    inputRefs.current[key]?.focus();
  }, [activeCell]);

  function handleCellClick(row: number, columnId: string) {
    selectionStore.setActiveCell({ row, columnId });
    forceRender((n) => n + 1);
  }

  // ---------- HEADER CHECKBOX STATE ----------
  const rowIds = rows.map((r) => r.id);
  const allSelected =
    rowIds.length > 0 &&
    rowIds.every((id) => selectedRows?.[id]);

  return (
    <div
      className="pdf-grid"
      tabIndex={0}
      style={{
        ...style,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* SCROLL CONTAINER */}
      <div
        className="pdf-grid-scroll"
        style={{
          flex: 1,
          overflow: "auto",
        }}
      >
        <table className="pdf-grid-table">
          {/* ================= HEADER ================= */}
          <thead>
            <tr>
              {columns.map((col) => {
                // ---------- ROW CONTROL HEADER ----------
                if (col.id === "__row__") {
                  return (
                    <th
                      key={col.id}
                      className="pdf-grid-header row-control-header"
                      style={{
                        width: 42,
                        minWidth: 42,
                        maxWidth: 42,
                        position: "sticky",
                        left: 0,
                        top: 0,
                        zIndex: 4,
                        background: "#fff",
                        textAlign: "center",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={(e) => {
                          if (e.target.checked) {
                            selectionStore.selectAll?.(rowIds);
                          } else {
                            selectionStore.clearSelection?.();
                          }
                          forceRender((n) => n + 1);
                        }}
                      />
                    </th>
                  );
                }

                // ---------- NORMAL HEADER ----------
                return (
                  <th
                    key={col.id}
                    className="pdf-grid-header"
                    style={{
                      position: "sticky",
                      top: 0,
                      zIndex: 2,
                      background: "#fff",
                    }}
                  >
                    {col.label}
                  </th>
                );
              })}
            </tr>
          </thead>

          {/* ================= BODY ================= */}
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row.id}>
                {columns.map((col) => {
                  const key = `${rowIndex}-${col.id}`;
                  const isActive =
                    activeCell?.row === rowIndex &&
                    activeCell?.columnId === col.id;

                  // ---------- ROW CONTROL CELL ----------
                  if (col.id === "__row__") {
                    const CellRenderer = getCellRenderer(col.id);

                    return (
                      <td
                        key={col.id}
                        className="pdf-grid-cell row-control-cell"
                        style={{
                          width: 42,
                          minWidth: 42,
                          maxWidth: 42,
                          position: "sticky",
                          left: 0,
                          zIndex: 1,
                          background: "#fff",
                        }}
                      >
                        {CellRenderer(row, col.id, {
                          rowIndex,
                          selected:
                            selectionStore.isSelected?.(row.id) ??
                            false,
                          onToggle: () => {
                            selectionStore.toggleRow?.(row.id);
                            forceRender((n) => n + 1);
                          },
                        })}
                      </td>
                    );
                  }

                  // ---------- NORMAL CELL ----------
                  return (
                    <td
                      key={col.id}
                      className={`pdf-grid-cell ${
                        isActive ? "active" : ""
                      }`}
                      onClick={() =>
                        handleCellClick(rowIndex, col.id)
                      }
                    >
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        value={row.cells[col.id] ?? ""}
                        onChange={(e) =>
                          onCellEdited?.(
                            rowIndex,
                            col.id,
                            e.target.value
                          )
                        }
                        className="pdf-grid-input"
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
