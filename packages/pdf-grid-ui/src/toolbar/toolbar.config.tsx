import React from "react";
import {
  Undo2,
  Redo2,
  Plus,
  Copy,
} from "@pdf-grid-icons";

export type ToolbarItem = {
  key: string;
  label: string;
  icon: React.ReactNode;
};

export const toolbarConfig: {
  left: ToolbarItem[];
  middle: ToolbarItem[];
  right: ToolbarItem[];
} = {
  left: [
    { key: "undo", label: "Undo", icon: <Undo2 /> },
    { key: "redo", label: "Redo", icon: <Redo2 /> },
    { key: "add", label: "Add row", icon: <Plus /> },
  ],

  middle: [
    { key: "copy", label: "Copy", icon: <Copy /> },
  ],

  right: [],
};
