"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Header from "./components/Header";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import { PdfContentBlock } from "./types/pdf";

// ⬇️ PdfViewer must be client-only (pdf.js)
const PdfViewer = dynamic(() => import("./components/PdfViewer"), {
  ssr: false,
});

export default function Page() {
  // ✅ Extracted blocks for RightPanel
  const [blocks, setBlocks] = useState<PdfContentBlock[]>([]);

  // ✅ Active text id (clicked in PDF overlay)
  const [activeTextId, setActiveTextId] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="h-screen flex flex-col">
      {/* TOP HEADER */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT PANEL */}
        <div className="w-1/6 border-r">
          <LeftPanel />
        </div>

        {/* CENTER PDF VIEWER */}
        <div className="flex-1 flex justify-center items-center bg-gray-100">
          <PdfViewer
            onExtracted={setBlocks}          // ✅ send extracted content
            onTextSelect={setActiveTextId}   // ✅ receive clicked text id
          />
        </div>

        {/* RIGHT PANEL */}
        <div className="w-1/4 border-l overflow-y-auto">
          <RightPanel
            blocks={blocks}                  // ✅ extracted blocks
            activeId={activeTextId}          // ✅ scroll + highlight target
          />
        </div>
      </div>
    </div>
  );
}
