import { useState } from "react";
import { pdfService } from "../services/api";

interface ExtractResponse {
  data?: any;
  message?: string;
  error?: string;
}

interface PdfUploaderProps {
  onDataExtracted: (data: any) => void;
  onPdfUploaded: (file: File) => void;
}

export default function PdfUploader({ onDataExtracted, onPdfUploaded }: PdfUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>("");

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || file.type !== "application/pdf") {
      setUploadStatus("Please select a valid PDF file");
      return;
    }

    setIsUploading(true);
    setUploadStatus("Uploading and extracting data...");

    try {
      // Pass the uploaded file to the PDF viewer first
      onPdfUploaded(file);

      // Use the PDF service to extract data
      const result: ExtractResponse = await pdfService.extractData(file);
      
      // Pass the extracted data to the table
      onDataExtracted(result.data || result);
      
      setUploadStatus("Data extracted successfully!");
    } catch (error) {
      console.error("Upload failed:", error);
      
      let errorMessage = "Unknown error";
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as any;
        if (axiosError.response) {
          errorMessage = `Server error: ${axiosError.response.status} - ${axiosError.response.data?.message || axiosError.response.statusText}`;
        } else if (axiosError.request) {
          errorMessage = "Network error: No response from server";
        } else {
          errorMessage = `Request error: ${axiosError.message}`;
        }
      }
      
      setUploadStatus(`Upload failed: ${errorMessage}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="pdf-uploader">
      <div className="upload-section">
        <label htmlFor="pdf-upload" className="upload-button">
          {isUploading ? "Processing..." : "Upload PDF"}
        </label>
        <input
          id="pdf-upload"
          type="file"
          accept=".pdf"
          onChange={handleFileUpload}
          disabled={isUploading}
          style={{ display: "none" }}
        />
      </div>
      {uploadStatus && (
        <div className={`upload-status ${uploadStatus.includes("failed") ? "error" : "success"}`}>
          {uploadStatus}
        </div>
      )}
    </div>
  );
}
