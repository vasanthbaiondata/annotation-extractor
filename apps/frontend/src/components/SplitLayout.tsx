import { useEffect, useRef, useState } from "react";
import Split from "split.js";
import ImageNav from "./ImageNav";
import TableView from "./TableView";
import PdfUploader from "./PdfUploader";
import "../styles/split.css";

export default function SplitLayout() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [uploadedPdf, setUploadedPdf] = useState<File | null>(null);
  const [pageImages, setPageImages] = useState<any[]>([]);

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
    // Convert PDF to images here and set pageImages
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
          <ImageNav 
            images={pageImages}
            onPageSelect={(pageNumber) => console.log("Selected page:", pageNumber)}
          />
        </div>
        <div ref={rightRef} className="pane">
          <TableView extractedData={extractedData} />
        </div>
      </div>
    </div>
  );
}