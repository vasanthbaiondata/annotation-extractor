import { useEffect, useState } from "react";
import { Grid } from "@pdf-grid";
import type { GridColumn, GridRow } from "@pdf-grid";
import { GridToolbar } from "@pdf-grid-ui";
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

interface TableViewProps {
  extractedData?: any;
}

export default function TableView({ extractedData }: TableViewProps) {
  const [columns, setColumns] = useState<GridColumn[]>([]);
  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: [],
    future: [],
  });
  const [loading, setLoading] = useState(true);

  const rows = history.present;

  const PAGE_LIMIT = 50;

  // -------------------------------
  // Load data
  // -------------------------------
  useEffect(() => {
    async function loadMockData() {
      const res = await fetch("/mock-table.json");
      const data: TableResponse = await res.json();
      return data;
    }

    async function load() {
      let data: TableResponse;

      if (extractedData) {
        // Use extracted data from PDF upload
        data = processExtractedData(extractedData);
      } else {
        // Fall back to mock data
        data = await loadMockData();
      }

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
  }, [extractedData]);

  // Function to process extracted data into the expected format
  const processExtractedData = (data: any): TableResponse => {
    if (Array.isArray(data) && data.length > 0) {
      // Handle array of objects
      if (typeof data[0] === 'object' && data[0] !== null) {
        const columns = Object.keys(data[0]);
        const rows = data.map(item => columns.map(col => String(item[col] || '')));
        return { columns, rows };
      }
      // Handle array of arrays
      if (Array.isArray(data[0])) {
        const columns = data[0].map((_, index) => `Column ${index + 1}`);
        const rows = data.slice(1).map(row => row.map((cell: any) => String(cell || '')));
        return { columns, rows };
      }
    } else if (typeof data === 'object' && data !== null) {
      // Handle single object - convert to table format
      const columns = ['Property', 'Value'];
      const rows = Object.entries(data).map(([key, value]) => [
        key,
        typeof value === 'object' ? JSON.stringify(value) : String(value)
      ]);
      return { columns, rows };
    }

    // Default fallback
    return {
      columns: ['Data'],
      rows: [[typeof data === 'string' ? data : JSON.stringify(data)]]
    };
  };

  // -------------------------------
  // Cell edit
  // -------------------------------
  const onCellEdited = (
    rowIndex: number,
    columnId: string,
    value: string
  ) => {
    const currentRow = rows[rowIndex];
    if (!currentRow) return;

    // The Grid component handles row selection (__row__ column) internally
    // So we only need to handle regular cell edits
    if (columnId === "__row__") {
      // Row selection is handled by the Grid component itself
      return;
    }

    // Handle cell value change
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

  const visibleRows =
    rows.length > PAGE_LIMIT ? rows.slice(0, PAGE_LIMIT) : rows;

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {loading ? (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <p>Loading table data...</p>
        </div>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
