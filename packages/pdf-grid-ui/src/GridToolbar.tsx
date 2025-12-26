import { Undo2, Redo2 } from "@pdf-grid-icons";
import "./grid-toolbar.css";

export interface GridToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export function GridToolbar({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: GridToolbarProps) {
  return (
    <div className="grid-toolbar">
      <button
        type="button"
        className="toolbar-btn"
        disabled={!canUndo}
        onClick={onUndo}
        title="Undo"
      >
        <Undo2 />
      </button>

      <button
        type="button"
        className="toolbar-btn"
        disabled={!canRedo}
        onClick={onRedo}
        title="Redo"
      >
        <Redo2 />
      </button>
    </div>
  );
}
