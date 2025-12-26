# PDF Upload and Data Extraction Feature

This implementation adds PDF upload functionality with data extraction and table visualization to your application.

## Features

- 📄 **PDF Upload**: Upload PDF files through a user-friendly interface
- 🔄 **Data Extraction**: Send files to backend API for processing
- 📊 **Table View**: Display extracted data in an Excel-like grid
- 👁️ **PDF Preview**: View uploaded PDF files with page navigation
- ⚡ **Proxy Configuration**: Development proxy to backend API

## Architecture

### Components

1. **PdfUploader** (`src/components/PdfUploader.tsx`)
   - Handles file selection and upload
   - Integrates with backend API via axios
   - Provides upload status feedback

2. **PdfViewer** (`src/components/PdfViewer.tsx`)
   - Displays uploaded PDF files
   - Supports multi-page navigation
   - Uses react-pdf for rendering

3. **TableView** (`src/components/TableView.tsx`)
   - Shows extracted data in grid format
   - Processes various data formats (arrays, objects)
   - Uses the existing PDF Grid component

4. **SplitLayout** (`src/components/SplitLayout.tsx`)
   - Main layout component
   - Manages state between components
   - Implements split-pane interface

### API Service

**API Service** (`src/services/api.ts`)
- Centralized axios configuration
- Request/response interceptors
- Error handling and logging
- Type-safe PDF extraction service

## Configuration

### Vite Proxy (vite.config.ts)
```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true,
      secure: false,
    },
  },
}
```

This proxy forwards `/api/*` requests to your backend at `localhost:8000`.

### Backend Integration

The frontend expects the backend to be running on `http://localhost:8000` with the endpoint:
```
POST /api/v1/extract-direct
Content-Type: multipart/form-data
Body: file (PDF file)
```

## Usage

1. **Start the Development Server**:
   ```bash
   cd apps/frontend
   pnpm run dev
   ```

2. **Ensure Backend is Running**:
   Your backend should be accessible at `http://localhost:8000`

3. **Upload a PDF**:
   - Click the "Upload PDF" button
   - Select a PDF file
   - The file will be sent to the backend for processing
   - The PDF will display in the left pane
   - Extracted data will appear in the right pane

## Data Format Handling

The TableView component can handle various data formats:

- **Array of Objects**: Converts to table with object keys as columns
- **Array of Arrays**: Uses first row as headers, remaining as data
- **Single Object**: Creates Property/Value table
- **Raw Data**: Displays as single cell with JSON string

## Error Handling

- Network errors (server unreachable)
- HTTP errors (4xx, 5xx status codes)
- File validation (PDF only)
- Timeout handling (30 seconds)

## Styling

The components use the existing Excel-like styling from `split.css` with additional styles for:
- Upload button and status indicators
- PDF navigation controls
- Placeholder states
- Error/success messages

## Dependencies Added

- `axios`: HTTP client for API communication
- Existing: `react-pdf`, `split.js`

## Testing

To test the functionality:

1. Ensure your backend is running on port 8000
2. Start the frontend development server
3. Open http://localhost:5174
4. Upload a PDF file and verify:
   - PDF displays in left pane
   - Data extraction request is sent to backend
   - Extracted data appears in right pane table
