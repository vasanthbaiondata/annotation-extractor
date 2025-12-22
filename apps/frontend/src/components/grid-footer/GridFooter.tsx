import "./grid-footer.css";

interface GridFooterProps {
  visibleCount: number;
}

export function GridFooter({ visibleCount }: GridFooterProps) {
  return (
    <div className="grid-footer">
      <div className="grid-footer-left">
        <span className="page-size-btn">
          {visibleCount} records
        </span>
      </div>

      <div className="grid-footer-right">
        <span className="grid-footer-hint">
          over to select…
        </span>
      </div>
    </div>
  );
}
