import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DrawnStroke } from "@/lib/draw/export";

export type SavedSticker =
  | {
      id: string;
      name: string;
      type: "drawing";
      strokes: DrawnStroke[];
    }
  | {
      id: string;
      name: string;
      type: "svg";
      svg: string;
      width: number;
      height: number;
    };

type LibraryState = {
  saved: SavedSticker[];
  save: (name: string, strokes: DrawnStroke[]) => void;
  saveSvg: (name: string, svg: string, width: number, height: number) => void;
  remove: (id: string) => void;
};

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set) => ({
      saved: [],

      save: (name, strokes) =>
        set((s) => ({
          saved: [
            ...s.saved.filter((x) => x.name !== name),
            {
              id: crypto.randomUUID(),
              name,
              type: "drawing",
              strokes,
            },
          ],
        })),

      saveSvg: (name, svg, width, height) =>
        set((s) => ({
          saved: [
            ...s.saved.filter((x) => x.name !== name),
            {
              id: crypto.randomUUID(),
              name,
              type: "svg",
              svg,
              width,
              height,
            },
          ],
        })),

      remove: (id) =>
        set((s) => ({
          saved: s.saved.filter((x) => x.id !== id),
        })),
    }),
    { name: "stika-library", skipHydration: true },
  ),
);

export function useLibraryHydration() {
  useEffect(() => {
    useLibraryStore.persist.rehydrate();
  }, []);
}