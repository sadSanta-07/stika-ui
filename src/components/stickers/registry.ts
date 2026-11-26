import type { ComponentType } from "react";
import type { StickerProps } from "@/components/sticker/sticker";

// Sticker imports
import { LaptopBuddy } from "./laptop-buddy";
import { KickDoodle } from "./KickDoodle";
import { ChefBuddy } from "./ChefBuddy";
import { Orgy } from "./Orgy";
import { PopCat } from "./PopCat";
import { SkateJesus } from "./SkateJesus";
import { KYODO_CATS } from "./kyodoCat";
import { fire } from "./fire";
import { SoapHatCat } from "./SoapHatCat";
import { ScruffyWhiteCat } from "./ScruffyWhiteCat";
import { SniffingCat } from "./SniffingCat";
import { ComicBurst } from "./comic-burst";
import { MONSTER_CANS } from "./monster";
import { NerdCatFinger } from "./nerd-cat-finger";
import { OmgBurst } from "./omg-burst";
import { PixelCrown } from "./pixel-crown";
import { PixelCursor } from "./pixel-cursor";
import { SmirkNerdCat } from "./smirk-nerd-cat";
import { openfolder } from "./openfolder";
import { Clock } from "./Clock";
import { Discord } from "./Discord";
import { closefolder } from "./closefolder";
import { LinkedIn } from "./LinkedIn";
import { LocationPin } from "./LocationPin";
import { PointerHand } from "./PointerHand";
import { Spotify } from "./Spotify";

// Types
type StickerComponent = ComponentType<
  Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
    alt?: string;
  }
>;

export const STICKER_CATEGORIES = [
  { id: "cats", label: "Cats" },
  { id: "characters", label: "Characters" },
  { id: "pixel", label: "Pixel" },
  { id: "reactions", label: "Reactions & Objects" },
  { id: "Socials", label: "Socials" },
] as const;

export type StickerCategory = (typeof STICKER_CATEGORIES)[number]["id"];

export type StickerEntry = {
  id: string;
  name: string;
  exportName: string;
  category: StickerCategory;
  Component: StickerComponent;
};

// Add stickers inside their respective categories.
// The component name is used to generate the ID and display name.
const STICKER_GROUPS = {
  cats: {
    PopCat,
    ...KYODO_CATS,
    SoapHatCat,
    ScruffyWhiteCat,
    SniffingCat,
    NerdCatFinger,
    SmirkNerdCat,
  },

  characters: {
    LaptopBuddy,
    KickDoodle,
    ChefBuddy,
    SkateJesus,
    Orgy,
  },

  pixel: {
    PixelCrown,
    PixelCursor,
    openfolder,
    Clock,
    LocationPin,
    PointerHand,
    closefolder,
  },

  reactions: {
    fire,
    ComicBurst,
    OmgBurst,
    ...MONSTER_CANS,
  },

  Socials: {
    Spotify,
    LinkedIn,
    Discord,
  },
} satisfies Record<StickerCategory, Record<string, StickerComponent>>;

// Convert component names to kebab-case IDs.
function toKebabCase(value: string): string {
  return value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

// Convert component names to readable labels.
function toDisplayName(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (char) => char.toUpperCase());
}

// Automatically generate the complete sticker registry.
export const STICKERS: StickerEntry[] = (
  Object.entries(STICKER_GROUPS) as [
    StickerCategory,
    Record<string, StickerComponent>,
  ][]
).flatMap(([category, stickers]) =>
  Object.entries(stickers).map(([exportName, Component]) => ({
    id: toKebabCase(exportName),
    name: toDisplayName(exportName),
    exportName,
    category,
    Component,
  })),
);