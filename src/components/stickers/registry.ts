import type { ComponentType } from "react";
import type { StickerProps } from "@/components/sticker/sticker";
import { LaptopBuddy } from "./laptop-buddy";
import { ChefBuddy } from "./ChefBuddy";
import { KickDoodle } from "./KickDoodle";
import { Orgy } from "./Orgy";
import { PopCat } from "./PopCat";
import { SkateJesus } from "./SkateJesus";
import { kyodoCat } from "./kyodoCat";
import { fire } from "./fire";

type StickerComponent = ComponentType<
  Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & { alt?: string }
>;

export type StickerEntry = {
  /** Stable id used by the playground. */
  id: string;
  /** Shown in the tray. */
  name: string;
  /** The exact export name, used when generating code. */
  exportName: string;
  Component: StickerComponent;
};

/**
 * Every built-in sticker the playground can place.
 * Add yours here: one line per sticker (and keep it exported from ./index.ts).
 */
export const STICKERS: StickerEntry[] = [
  { id: "laptop-buddy", name: "Laptop Buddy", exportName: "LaptopBuddy", Component: LaptopBuddy },
  { id: "KickDoodle", name: "KickDoodl", exportName: "KickDoodle", Component: KickDoodle },
  { id: "ChefBuddy", name: "ChefBuddy", exportName: "ChefBuddy", Component: ChefBuddy },
  { id: "Orgy", name: "Orgy", exportName: "Orgy", Component: Orgy },
  { id: "PopCat", name: "PopCat", exportName: "PopCat", Component: PopCat },
  { id: "SkateJesus", name: "SkateJesus", exportName: "SkateJesus", Component: SkateJesus },
  { id: "kyodoCat", name: "kyodoCat", exportName: "kyodoCat", Component: kyodoCat },
  { id: "fire", name: "fire", exportName: "fire", Component: fire },
];