import { useEffect, useRef, useState } from "react";
import Split from "split.js";
import PdfViewer from "./PdfViewer";
import TableView from "./TableView";
import PdfUploader from "./PdfUploader";
import "../styles/split.css";

export default function SplitLayout() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [uploadedPdf, setUploadedPdf] = useState<File | null>(null);

  useEffect(() => {
    if (!leftRef.current || !rightRef.current) return;

    Split([leftRef.current, rightRef.current], {
      sizes: [50, 50],
      minSize: 320,
      gutterSize: 6,
    });
  }, []);

  const handleDataExtracted = (data: any) => {
    setExtractedData(data);
  };

  const handlePdfUploaded = (file: File) => {
    setUploadedPdf(file);
  };

  return (
    <div className="split-container">
      <div className="upload-header">
        <PdfUploader 
          onDataExtracted={handleDataExtracted}
          onPdfUploaded={handlePdfUploaded}
        />
      </div>
      <div className="split-content">
        <div ref={leftRef} className="pane">
          <PdfViewer uploadedFile={uploadedPdf} />
        </div>
        <div ref={rightRef} className="pane">
          <TableView extractedData={extractedData} />
        </div>
      </div>
    </div>
  );
}
