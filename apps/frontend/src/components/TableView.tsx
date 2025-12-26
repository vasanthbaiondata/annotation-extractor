import { useEffect, useState } from "react";
import { Grid } from "@pdf-grid";
import type { GridColumn, GridRow } from "@pdf-grid";
import { GridToolbar } from "@pdf-grid-ui";
import { useRowSelection } from "../grid/useRowSelection";
import { GridFooter } from "./grid-footer/GridFooter";

type TableResponse = {
  columns: string[];
  rows: string[][];
};

type HistoryState = {
  past: GridRow[][];
  present: GridRow[];
  future: GridRow[][];
};

export default function TableView() {
  const [columns, setColumns] = useState<GridColumn[]>([]);
  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: [],
    future: [],
  });
  const [loading, setLoading] = useState(true);

  const rows = history.present;
  const { toggleRow } = useRowSelection();

  const PAGE_LIMIT = 50;

  // -------------------------------
  // Load data
  // -------------------------------
  useEffect(() => {
    async function load() {
      const res = await fetch("/mock-table.json");
      const data: TableResponse = await res.json();

      const cols: GridColumn[] = [
        { id: "__row__", label: "" },
        ...data.columns.map((label, i) => ({
          id: `col_${i}`,
          label,
        })),
      ];

      const gridRows: GridRow[] = data.rows.map((row, i) => ({
        id: `row_${i}`,
        cells: {
          __row__: "",
          ...row.reduce<Record<string, string>>((acc, cell, cIdx) => {
            acc[`col_${cIdx}`] = cell;
            return acc;
          }, {}),
        },
      }));

      setColumns(cols);
      setHistory({
        past: [],
        present: gridRows,
        future: [],
      });
      setLoading(false);
    }

    load();
  }, []);

  // -------------------------------
  // Cell edit
  // -------------------------------
  const onCellEdited = (
    rowIndex: number,
    columnId: string,
    value: string
  ) => {
    if (!rows[rowIndex]) return;

    if (columnId === "__row__") {
      toggleRow(rows[rowIndex].id);
      return;
    }

    setHistory((prev) => ({
      past: [...prev.past, [...prev.present]],
      present: prev.present.map((row, idx) =>
        idx === rowIndex
          ? {
              ...row,
              cells: {
                ...row.cells,
                [columnId]: value,
              },
            }
          : row
      ),
      future: [],
    }));
  };

  // -------------------------------
  // Undo / Redo
  // -------------------------------
  const undo = () => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;

      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  };

  const redo = () => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;

      const next = prev.future[0];
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: prev.future.slice(1),
      };
    });
  };

  if (loading) return null;

  const visibleRows =
    rows.length > PAGE_LIMIT ? rows.slice(0, PAGE_LIMIT) : rows;

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header bar (INLINE toolbar like Excel/Airtable) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "6px 8px",
          borderBottom: "1px solid #e5e7eb",
          background: "#fff",
        }}
      >
        <GridToolbar
          canUndo={history.past.length > 0}
          canRedo={history.future.length > 0}
          onUndo={undo}
          onRedo={redo}
        />
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <Grid
          columns={columns}
          rows={visibleRows}
          onCellEdited={onCellEdited}
        />
      </div>

      {/* Footer */}
      <GridFooter visibleCount={visibleRows.length} />
    </div>
  );
}
