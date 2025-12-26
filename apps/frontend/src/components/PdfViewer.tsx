import { Document, Page } from "react-pdf";
import { useState, useEffect } from "react";
import '../utils/pdfWorker'; // Import PDF.js worker configuration

// Configure react-pdf options - use correct import paths
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

interface PdfViewerProps {
  uploadedFile?: File | null;
}

export default function PdfViewer({ uploadedFile }: PdfViewerProps) {
  const [pages, setPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null); // Changed to null initially

  // Create object URL when file is uploaded
  useEffect(() => {
    if (uploadedFile) {
      const url = URL.createObjectURL(uploadedFile);
      setPdfUrl(url);
      setPageNumber(1);
      
      // Cleanup previous URL
      return () => {
        URL.revokeObjectURL(url);
      };
    }
  }, [uploadedFile]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setPages(numPages);
    setPageNumber(1);
  };

  if (!pdfUrl) {
    return (
      <>
        <div className="pane-header">PDF Preview</div>
        <div className="pane-body pdf-viewer-placeholder">
          <p>Upload a PDF file to view it here</p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="pane-header">
        PDF Preview
        {pages > 1 && (
          <div className="pdf-controls">
            <button
              onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
              disabled={pageNumber <= 1}
            >
              ←
            </button>
            <span style={{ margin: "0 8px", fontSize: "12px" }}>
              {pageNumber} / {pages}
            </span>
            <button
              onClick={() => setPageNumber(Math.min(pages, pageNumber + 1))}
              disabled={pageNumber >= pages}
            >
              →
            </button>
          </div>
        )}
      </div>

      <div className="pane-body">
        <Document
          file={pdfUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={(error) => {
            console.error('Failed to load PDF:', error);
            // Don't show error for missing sample PDF
            if (!uploadedFile && pdfUrl === '/sample.pdf') {
              console.log('No sample PDF available - this is normal');
              return;
            }
          }}
          loading="Loading PDF..."
          error="Failed to load PDF. Please try uploading a different file."
        >
          {pages <= 1 ? (
            // Show single page or all pages if only one
            Array.from({ length: pages }, (_, i) => (
              <Page key={i} pageNumber={i + 1} width={620} />
            ))
          ) : (
            // Show current page for multi-page documents
            <Page pageNumber={pageNumber} width={620} />
          )}
        </Document>
      </div>
    </>
  );
}
