import { create } from "zustand";

/** key is "b:<id>" for built-in stickers or "d:<savedId>" for drawn ones. */
export type PlacedItem = {
  uid: string;
  key: string;
  x: number; // % of stage width, center of the sticker
  y: number; // % of stage height
  size: number; // px width
  rot: number; // degrees
  z: number;
};

type PlaygroundState = {
  items: PlacedItem[];
  selectedId: string | null;
  zTop: number;
  add: (key: string, x: number, y: number) => string;
  update: (uid: string, patch: Partial<Pick<PlacedItem, "key" | "x" | "y" | "size" | "rot">>) => void;
  select: (uid: string | null) => void;
  remove: (uid: string) => void;
  clearAll: () => void;
};

export const usePlaygroundStore = create<PlaygroundState>()((set, get) => ({
  items: [],
  selectedId: null,
  zTop: 1,
  add: (key, x, y) => {
    const uid = crypto.randomUUID();
    const z = get().zTop + 1;
    set((s) => ({
      items: [...s.items, { uid, key, x, y, size: 140, rot: 0, z }],
      selectedId: uid,
      zTop: z,
    }));
    return uid;
  },
  update: (uid, patch) =>
    set((s) => ({ items: s.items.map((i) => (i.uid === uid ? { ...i, ...patch } : i)) })),
  select: (uid) =>
    set((s) => {
      if (!uid) return { selectedId: null };
      const z = s.zTop + 1; // selecting brings it to the front
      return {
        selectedId: uid,
        zTop: z,
        items: s.items.map((i) => (i.uid === uid ? { ...i, z } : i)),
      };
    }),
  remove: (uid) =>
    set((s) => ({
      items: s.items.filter((i) => i.uid !== uid),
      selectedId: s.selectedId === uid ? null : s.selectedId,
    })),
  clearAll: () => set({ items: [], selectedId: null }),
}));