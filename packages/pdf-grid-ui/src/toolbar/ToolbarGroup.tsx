import { Undo2, Redo2 } from "@pdf-grid-icons";
import "./GridToolbar.css";

export interface GridToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export const GridToolbar: React.FC<GridToolbarProps> = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}) => {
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
};
