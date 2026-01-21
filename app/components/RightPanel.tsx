"use client";

import { useEffect, useRef } from "react";
import { PdfContentBlock } from "../types/pdf";

type RightPanelProps = {
  blocks: PdfContentBlock[];
  activeId?: string;
};

export default function RightPanel({ blocks, activeId }: RightPanelProps) {
  const refs = useRef<Record<string, HTMLParagraphElement | null>>({});

  useEffect(() => {
    if (!activeId) return;

    const el = refs.current[activeId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("bg-yellow-200");

      setTimeout(() => {
        el.classList.remove("bg-yellow-200");
      }, 1200);
    }
  }, [activeId]);

  return (
    <div className="p-3 space-y-3 overflow-y-auto h-full">
      {blocks.map((block, index) => {
        if (block.type === "picture") {
          return (
            <div
              key={index}
              className="border rounded p-2 flex justify-center bg-white"
            >
              <img
                src={block.src}
                alt="Extracted visual"
                style={{
                  maxWidth: block.width,
                  maxHeight: block.height,
                  objectFit: "contain",
                }}
              />
            </div>
          );
        }

        if (block.type === "listgroup") {
          return (
            <div key={index} className="bg-teal-50 p-3 rounded">
              {block.items.map((item, i) => (
                <div key={i} className="text-sm leading-relaxed">
                  {item}
                </div>
              ))}
            </div>
          );
        }

        // ✅ TEXT BLOCK
        return (
          <p
            key={block.id}
            ref={(el) => {
              refs.current[block.id] = el; // ✅ VOID RETURN
            }}
            className="text-sm leading-relaxed transition-colors"
          >
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
