import type { ComponentType } from "react";
import type { StickerProps } from "@/components/sticker/sticker";
import { LaptopBuddy } from "./laptop-buddy";
import { KickDoodle } from "./KickDoodle";
import { ChefBuddy } from "./ChefBuddy";
import { Orgy } from "./Orgy";
import { PopCat } from "./PopCat";
import { SkateJesus } from "./SkateJesus";
import { kyodoCat } from "./kyodoCat";
import { fire } from "./fire";
import { SoapHatCat } from "./SoapHatCat";
import { ScruffyWhiteCat } from "./ScruffyWhiteCat";
import { SniffingCat } from "./SniffingCat";
import { ComicBurst } from "./comic-burst";
import { MonsterWhiteCan } from "./monster-white-can";
import { NerdCatFinger } from "./nerd-cat-finger";
import { OmgBurst } from "./omg-burst";
import { PixelCrown } from "./pixel-crown";
import { PixelCursor } from "./pixel-cursor";
import { PixelFolder } from "./pixel-folder";
import { SmirkNerdCat } from "./smirk-nerd-cat";

type StickerComponent = ComponentType<
  Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & { alt?: string }
>;

export const STICKER_CATEGORIES = [
  { id: "cats", label: "Cats" },
  { id: "characters", label: "Characters" },
  { id: "pixel", label: "Pixel" },
  { id: "reactions", label: "Reactions & Objects" },
] as const;

export type StickerCategory = (typeof STICKER_CATEGORIES)[number]["id"];

export type StickerEntry = {
  /** Stable id used by the playground. */
  id: string;
  /** Shown in the tray. */
  name: string;
  /** The exact export name, used when generating code. */
  exportName: string;
  /** Category used to group and filter stickers in the library. */
  category: StickerCategory;
  Component: StickerComponent;
};

/**
 * Every built-in sticker the playground can place.
 * Add yours here: one line per sticker (and keep it exported from ./index.ts).
 */
export const STICKERS: StickerEntry[] = [
  { id: "PopCat", name: "PopCat", exportName: "PopCat", category: "cats", Component: PopCat },
  { id: "kyodoCat", name: "kyodoCat", exportName: "kyodoCat", category: "cats", Component: kyodoCat },
  { id: "SoapHatCat", name: "SoapHatCat", exportName: "SoapHatCat", category: "cats", Component: SoapHatCat },
  { id: "ScruffyWhiteCat", name: "ScruffyWhiteCat", exportName: "ScruffyWhiteCat", category: "cats", Component: ScruffyWhiteCat },
  { id: "SniffingCat", name: "SniffingCat", exportName: "SniffingCat", category: "cats", Component: SniffingCat },
  { id: "nerd-cat-finger", name: "Nerd Cat Finger", exportName: "NerdCatFinger", category: "cats", Component: NerdCatFinger },
  { id: "smirk-nerd-cat", name: "Smirk Nerd Cat", exportName: "SmirkNerdCat", category: "cats", Component: SmirkNerdCat },

  { id: "laptop-buddy", name: "Laptop Buddy", exportName: "LaptopBuddy", category: "characters", Component: LaptopBuddy },
  { id: "KickDoodle", name: "KickDoodl", exportName: "KickDoodle", category: "characters", Component: KickDoodle },
  { id: "ChefBuddy", name: "ChefBuddy", exportName: "ChefBuddy", category: "characters", Component: ChefBuddy },
  { id: "SkateJesus", name: "SkateJesus", exportName: "SkateJesus", category: "characters", Component: SkateJesus },
  { id: "Orgy", name: "Orgy", exportName: "Orgy", category: "characters", Component: Orgy },

  { id: "pixel-crown", name: "Pixel Crown", exportName: "PixelCrown", category: "pixel", Component: PixelCrown },
  { id: "pixel-cursor", name: "Pixel Cursor", exportName: "PixelCursor", category: "pixel", Component: PixelCursor },
  { id: "pixel-folder", name: "Pixel Folder", exportName: "PixelFolder", category: "pixel", Component: PixelFolder },

  { id: "fire", name: "fire", exportName: "fire", category: "reactions", Component: fire },
  { id: "comic-burst", name: "Comic Burst", exportName: "ComicBurst", category: "reactions", Component: ComicBurst },
  { id: "omg-burst", name: "OMG Burst", exportName: "OmgBurst", category: "reactions", Component: OmgBurst },
  { id: "monster-white-can", name: "Monster White Can", exportName: "MonsterWhiteCan", category: "reactions", Component: MonsterWhiteCan },
];