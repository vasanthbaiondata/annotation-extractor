import type { CellPosition, SelectionState } from "./types";

export function createSelectionStore() {
  let state: SelectionState = {
    activeCell: null,
    selectedRows: {},
  };

  return {
    // -----------------------------
    // Read current state
    // -----------------------------
    getState(): SelectionState {
      return state;
    },

    // -----------------------------
    // Set active cell
    // -----------------------------
    setActiveCell(cell: CellPosition) {
      state = {
        ...state,
        activeCell: cell,
      };
    },

    // -----------------------------
    // Toggle single row selection
    // -----------------------------
    toggleRow(rowId: string) {
      state = {
        ...state,
        selectedRows: {
          ...state.selectedRows,
          [rowId]: !state.selectedRows[rowId],
        },
      };
    },

    // -----------------------------
    // Check if row is selected
    // -----------------------------
    isSelected(rowId: string) {
      return !!state.selectedRows[rowId];
    },

    // -----------------------------
    // Select ALL rows (header checkbox)
    // -----------------------------
    selectAll(rowIds: string[]) {
      const next: Record<string, boolean> = {};

      for (const id of rowIds) {
        next[id] = true;
      }

      state = {
        ...state,
        selectedRows: next,
      };
    },

    // -----------------------------
    // Clear ONLY row selection
    // -----------------------------
    clearSelection() {
      state = {
        ...state,
        selectedRows: {},
      };
    },

    // -----------------------------
    // Full reset (cell + rows)
    // -----------------------------
    clear() {
      state = {
        activeCell: null,
        selectedRows: {},
      };
    },
  };
}
