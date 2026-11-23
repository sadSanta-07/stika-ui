import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DrawnStroke } from "@/lib/draw/export";

export type SavedSticker = { id: string; name: string; strokes: DrawnStroke[] };

type LibraryState = {
  saved: SavedSticker[];
  save: (name: string, strokes: DrawnStroke[]) => void;
  remove: (id: string) => void;
};

/** Drawn stickers kept in this browser (localStorage) so the playground can use them. */
export const useLibraryStore = create<LibraryState>()(
  persist(
    (set) => ({
      saved: [],
      save: (name, strokes) =>
        set((s) => ({
          saved: [
            ...s.saved.filter((x) => x.name !== name),
            { id: crypto.randomUUID(), name, strokes },
          ],
        })),
      remove: (id) => set((s) => ({ saved: s.saved.filter((x) => x.id !== id) })),
    }),
    { name: "stika-library", skipHydration: true },
  ),
);

/** Call once in any page that reads or writes the library (avoids SSR hydration mismatch). */
export function useLibraryHydration() {
  useEffect(() => {
    useLibraryStore.persist.rehydrate();
  }, []);
}