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
    // Toggle row selection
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
    // Clear all selection
    // -----------------------------
    clear() {
      state = {
        activeCell: null,
        selectedRows: {},
      };
    },
  };
}
