import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

export default function PdfViewer() {
  const [pages, setPages] = useState<number>(0);

  return (
    <>
      <div className="pane-header">PDF Preview</div>

      <div className="pane-body">
        <Document
          file="/sample.pdf"
          onLoadSuccess={(pdf) => setPages(pdf.numPages)}
        >
          {Array.from({ length: pages }, (_, i) => (
            <Page key={i} pageNumber={i + 1} width={620} />
          ))}
        </Document>
      </div>
    </>
  );
}
