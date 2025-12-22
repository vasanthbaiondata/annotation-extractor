import { useEffect, useRef } from "react";
import Split from "split.js";
import PdfViewer from "./PdfViewer";
import TableView from "./TableView";
import "../styles/split.css";

export default function SplitLayout() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!leftRef.current || !rightRef.current) return;

    Split([leftRef.current, rightRef.current], {
      sizes: [50, 50],
      minSize: 320,
      gutterSize: 6,
    });
  }, []);

  return (
    <div className="split-container">
      <div ref={leftRef} className="pane">
        <PdfViewer />
      </div>
      <div ref={rightRef} className="pane">
        <TableView />
      </div>
    </div>
  );
}
