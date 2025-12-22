import { useState } from "react";
import type { GridRow } from "../../interface";

export function rowControlCellRenderer(
  row: GridRow,
  _columnId: string,
  options?: {
    selected?: boolean;
    onToggle?: () => void;
    rowIndex?: number;
  }
) {
  const [hovered, setHovered] = useState(false);
  const selected = options?.selected ?? false;
  const rowNumber = (options?.rowIndex ?? 0) + 1;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        fontSize: 12,
        color: "#6b7280",
        userSelect: "none",
      }}
    >
      {/* DEFAULT STATE → ROW NUMBER */}
      {!hovered && !selected && (
        <span>{rowNumber}</span>
      )}

      {/* HOVER / SELECTED STATE */}
      {(hovered || selected) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {/* Drag handle */}
          <span
            title="Move row"
            style={{
              cursor: "grab",
              color: "#9aa0a6",
              fontSize: 12,
            }}
          >
            ⠿
          </span>

          {/* Checkbox */}
          <div
            role="checkbox"
            aria-checked={selected}
            onClick={(e) => {
              e.stopPropagation();
              options?.onToggle?.();
            }}
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              border: "1px solid #c4c7cc",
              backgroundColor: selected ? "#2563eb" : "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            {selected && (
              <svg width="8" height="8" viewBox="0 0 12 12">
                <path
                  d="M2 6l2.5 2.5L10 3"
                  stroke="#fff"
                  strokeWidth="1.8"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
