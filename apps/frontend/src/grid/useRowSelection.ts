import { useState } from "react";

export function useRowSelection() {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  function toggleRow(rowId: string) {
    setSelected((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  }

  function isSelected(rowId: string) {
    return !!selected[rowId];
  }

  function clear() {
    setSelected({});
  }

  return {
    toggleRow,
    isSelected,
    selected,
    clear,
  };
}
