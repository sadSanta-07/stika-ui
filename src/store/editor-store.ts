import { create } from "zustand";
import type { DrawnStroke } from "@/lib/draw/export";

export const SWATCHES = [
  { name: "Ink", hex: "#1b1b1b" },
  { name: "Pink", hex: "#ff4f9a" },
  { name: "Yellow", hex: "#fff04d" },
  { name: "Sky", hex: "#3cc8ff" },
  { name: "Orange", hex: "#ff8a3d" },
  { name: "Green", hex: "#2fbf71" },
  { name: "Purple", hex: "#8b5cf6" },
  { name: "Red", hex: "#e5334b" },
] as const;

type EditorState = {
  strokes: DrawnStroke[];
  redoStack: DrawnStroke[];
  color: string;
  size: number;
  commit: (stroke: DrawnStroke) => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
  setColor: (color: string) => void;
  setSize: (size: number) => void;
};

export const useEditorStore = create<EditorState>()((set) => ({
  strokes: [],
  redoStack: [],
  color: SWATCHES[0].hex,
  size: 10,
  commit: (stroke) =>
    set((s) => ({ strokes: [...s.strokes, stroke], redoStack: [] })),
  undo: () =>
    set((s) =>
      s.strokes.length
        ? {
            strokes: s.strokes.slice(0, -1),
            redoStack: [...s.redoStack, s.strokes[s.strokes.length - 1]],
          }
        : s,
    ),
  redo: () =>
    set((s) =>
      s.redoStack.length
        ? {
            strokes: [...s.strokes, s.redoStack[s.redoStack.length - 1]],
            redoStack: s.redoStack.slice(0, -1),
          }
        : s,
    ),
  clear: () => set({ strokes: [], redoStack: [] }),
  setColor: (color) => set({ color }),
  setSize: (size) => set({ size }),
}));