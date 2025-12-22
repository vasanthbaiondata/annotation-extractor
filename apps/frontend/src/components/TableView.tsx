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

  // HARD LIMIT (GRID ONLY)
  const PAGE_LIMIT = 50;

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
      setHistory({ past: [], present: gridRows, future: [] });
      setLoading(false);
    }

    load();
  }, []);

  const onCellEdited = (
    rowIndex: number,
    columnId: string,
    value: string
  ) => {
    if (columnId === "__row__") {
      toggleRow(rows[rowIndex].id);
      return;
    }

    setHistory((prev) => ({
      ...prev,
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
    }));
  };

  if (loading) return null;

  // ✅ SINGLE SOURCE OF TRUTH
  const visibleRows =
    rows.length > PAGE_LIMIT
      ? rows.slice(0, PAGE_LIMIT)
      : rows;

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <GridToolbar
        canUndo={false}
        canRedo={false}
        onUndo={() => {}}
        onRedo={() => {}}
      />

      <div style={{ flex: 1, overflow: "auto" }}>
        <Grid
          columns={columns}
          rows={visibleRows}
          onCellEdited={onCellEdited}
        />
      </div>

      {/* ✅ Footer reads ONLY what Grid renders */}
      <GridFooter visibleCount={visibleRows.length} />
    </div>
  );
}
