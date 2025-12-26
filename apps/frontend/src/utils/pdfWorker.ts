import { pdfjs } from 'react-pdf';

// Configure PDF.js worker to use local file
const workerSrc = '/js/pdf.worker.min.mjs';
console.log('Configuring PDF.js worker with:', workerSrc);
console.log('PDF.js version:', pdfjs.version);

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

// Try to reduce PDF.js verbosity (if available)
try {
  // @ts-ignore - verbosity might not be available in all versions
  pdfjs.verbosity = 1; // Reduce console warnings
} catch (e) {
  // Verbosity setting not available in this version
}

export default pdfjs;
