import type { GridRow } from "@pdf-grid";

export function useGridHistory(initialRows: GridRow[]) {
  let past: GridRow[][] = [];
  let present: GridRow[] = initialRows;
  let future: GridRow[][] = [];

  function set(rows: GridRow[]) {
    past = [...past, present];
    present = rows;
    future = [];
    return present;
  }

  function undo() {
    if (past.length === 0) return present;
    const previous = past[past.length - 1];
    past = past.slice(0, -1);
    future = [present, ...future];
    present = previous;
    return present;
  }

  function redo() {
    if (future.length === 0) return present;
    const next = future[0];
    future = future.slice(1);
    past = [...past, present];
    present = next;
    return present;
  }

  return {
    get rows() {
      return present;
    },
    set,
    undo,
    redo,
    canUndo: () => past.length > 0,
    canRedo: () => future.length > 0,
  };
}
