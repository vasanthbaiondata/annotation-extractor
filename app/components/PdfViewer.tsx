"use client";

import { useState } from "react";
import { PdfCanvas } from "./PdfCanvas";
import { PdfTextOverlay } from "./PdfTextOverlay";
import { extractParagraphs, Paragraph } from "../utils/extractParagraphs";
import { PdfContentBlock } from "../types/pdf";
import { getTextBoxes } from "../utils/getTextBounds";
import { findAnchorBox } from "../utils/findAnchorBox";
import { cropRelative } from "../utils/cropRelative";
import { buildListGroups } from "../utils/buildListGroups";

type Props = {
  onExtracted: (blocks: PdfContentBlock[]) => void;
  onTextSelect: (id: string) => void; // ✅ PASS UP
};

export default function PdfViewer({ onExtracted, onTextSelect }: Props) {
  const [paragraphs, setParagraphs] = useState<Paragraph[]>([]);
  const [pageSize, setPageSize] = useState({ width: 0, height: 0 });

  async function handleRendered({ page, viewport, scale }: any) {
    const textContent = await page.getTextContent();
    const items = textContent.items;

    const lines = extractParagraphs(textContent, viewport, scale);
    setParagraphs(lines);
    setPageSize({ width: viewport.width, height: viewport.height });

    const imageViewport = page.getViewport({ scale: 2 });
    const pageCanvas = document.createElement("canvas");
    pageCanvas.width = imageViewport.width;
    pageCanvas.height = imageViewport.height;

    const ctx = pageCanvas.getContext("2d");
    if (!ctx) return;

    await page.render({
      canvasContext: ctx,
      viewport: imageViewport,
    }).promise;

    const boxes = getTextBoxes(items, viewport.height, scale);

    const header = findAnchorBox(boxes, (t) =>
      t.toLowerCase().includes("interview")
    );

    const rawBlocks: PdfContentBlock[] = [];

    if (header) {
      rawBlocks.push({
        type: "picture",
        page: page.pageNumber,
        src: cropRelative(pageCanvas, header, "left"),
        width: 80,
        height: 80,
      });
    }

    // ✅ TEXT BLOCKS WITH SAME ID
    lines.forEach((p) => {
      rawBlocks.push({
        type: "text",
        id: p.id,
        page: page.pageNumber,
        text: p.text,
      });
    });

    const finalBlocks = buildListGroups(rawBlocks);
    onExtracted(finalBlocks);
  }

  return (
    <div style={{ height: "80vh", overflowY: "auto" }}>
      <div
        className="relative inline-block"
        style={{
          width: pageSize.width,
          height: pageSize.height,
        }}
      >
        <PdfCanvas onRendered={handleRendered} />
        <PdfTextOverlay
          paragraphs={paragraphs}
          pageSize={pageSize}
          onTextClick={onTextSelect} // ✅ CONNECTED
        />
      </div>
    </div>
  );
}
