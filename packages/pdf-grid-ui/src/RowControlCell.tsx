import { memo } from "react";

interface RowControlCellProps {
  selected: boolean;
  onToggle: () => void;
}

export const RowControlCell = memo(function RowControlCell({
  selected,
  onToggle,
}: RowControlCellProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        paddingLeft: 6,
      }}
    >
      {/* Drag handle (visual only for now) */}
      <span
        style={{
          cursor: "grab",
          color: "#9aa0a6",
          userSelect: "none",
        }}
        title="Move row"
      >
        ⠿
      </span>

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggle}
      />
    </div>
  );
});
