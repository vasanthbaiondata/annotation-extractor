import { UndoIcon, RedoIcon } from "@pdf-grid-icons";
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
        className="toolbar-btn"
        disabled={!canUndo}
        onClick={onUndo}
        title="Undo"
      >
        <UndoIcon />
      </button>

      <button
        className="toolbar-btn"
        disabled={!canRedo}
        onClick={onRedo}
        title="Redo"
      >
        <RedoIcon />
      </button>
    </div>
  );
}
