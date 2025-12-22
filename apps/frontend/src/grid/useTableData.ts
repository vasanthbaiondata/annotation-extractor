import { useEffect, useState } from "react";
import type { GridColumn, GridRow } from "@pdf-grid";

type TableResponse = {
  columns: string[];
  rows: string[][];
};

export function useTableData() {
  const [columns, setColumns] = useState<GridColumn[]>([]);
  const [rows, setRows] = useState<GridRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("/mock-table.json");
      const data: TableResponse = await res.json();

      const cols: GridColumn[] = [
        { id: "__select__", label: "" },
        ...data.columns.map((label, i) => ({
          id: `col_${i}`,
          label,
        })),
      ];

      const gridRows: GridRow[] = data.rows.map((row, rIdx) => ({
        id: `row_${rIdx}`,
        cells: {
          __select__: "",
          ...row.reduce<Record<string, string>>((acc, cell, cIdx) => {
            acc[`col_${cIdx}`] = cell;
            return acc;
          }, {}),
        },
      }));

      setColumns(cols);
      setRows(gridRows);
      setLoading(false);
    }

    load();
  }, []);

  return { columns, rows, setRows, loading };
}
