import type { ComponentType } from "react";
import type { StickerProps } from "@/components/sticker/sticker";

// Sticker imports
import { LaptopBuddy } from "./Laptopbuddy";
import { KickDoodle } from "./KickDoodle";
import { ChefBuddy } from "./ChefBuddy";
import { Orgy } from "./Orgy";
import { PopCat } from "./PopCat";
import { SkateJesus } from "./SkateJesus";
import { KyodoCats } from "./KyodoCat";
import { Fire } from "./Fire";
import { SoapHatCat } from "./SoapHatCat";
import { ScruffyWhiteCat } from "./ScruffyWhiteCat";
import { SniffingCat } from "./SniffingCat";
import { ComicBurst } from "./ComicBurst";
import { MONSTER_CANS } from "./Monster";
import { NerdCatFinger } from "./Nerd-cat-finger";
import { OmgBurst } from "./Omg-burst";
import { PixelCrown } from "./Pixel-crown";
import { PixelCursor } from "./Pixel-cursor";
import { SmirkNerdCat } from "./Smirk-nerd-cat";
import { OpenFolder } from "./Openfolder";
import { Clock } from "./Clock";
import { Discord } from "./Discord";
import { CloseFolder } from "./CloseFolder";
import { LinkedIn } from "./LinkedIn";
import { LocationPin } from "./LocationPin";
import { PointerHand } from "./PointerHand";
import { Spotify } from "./Spotify";
import { LuffySmile } from "./LuffySmile";
import { PsyduckSweat } from "./PsyduckSweat";
import { SameShitLogo } from "./SameShitLogo";
import { Harrymohara } from "./Harrymohara";
import { PerryCool } from "./PerryCool";
import { PixelEarth } from "./PixelEarth";
import { CartoonEarth } from "./CartoonEarth";
import { FighterCat } from "./FighterCat"; //isssue hai isme
import { BuriBuriZaemon } from "./BuriBuriZaemon";
import { Weekend } from "./weekend";
import { AmongUsVent } from "./AmongUsVent";
import { KermitFire } from "./KermitFire";
import { FormulaOne } from "./FormulaOne";
import { BananaCat } from "./bananacat";
import { TREES } from "./trees";
import { Leopard } from "./leopard";
import { Ostrich } from "./ostrich";
import { Lion } from "./lion";
import { Elephant } from "./elephant";
import { Giraffe } from "./giraffe";
import { Zebra } from "./zebra";
import { Crocodile } from "./crocodile";
import { Monkey } from "./monkey";
import { Buffalo } from "./buffalo";
import { AppBadge } from "./appbadge";
import { Cone } from "./cone";
import { Bunny } from "./bunny";
import { Nazar } from "./nazar";
import { CatSit } from "./catsit";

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
  { id: "misc", label: "Misc" },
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
    ...KyodoCats,
    SoapHatCat,
    ScruffyWhiteCat,
    SniffingCat,
    NerdCatFinger,
    SmirkNerdCat,
    FighterCat,
    BananaCat,
    CatSit,
  },

  characters: {
    LaptopBuddy,
    KickDoodle,
    ChefBuddy,
    SkateJesus,
    Orgy,
    Harrymohara,
    PerryCool,
    PsyduckSweat,
    LuffySmile,
    BuriBuriZaemon,
    Weekend,
    Leopard,
    Ostrich,
    Lion,
    Elephant,
    Giraffe,
    Zebra,
    Crocodile,
    Monkey,
    Buffalo,
    Bunny,
  },

  pixel: {
    PixelCrown,
    PixelCursor,
    OpenFolder,
    Clock,
    LocationPin,
    PointerHand,
    CloseFolder,
    PixelEarth,
    ...TREES,
  },

  reactions: {
    Fire,
    ComicBurst,
    OmgBurst,
    ...MONSTER_CANS,
    CartoonEarth,
    AmongUsVent,
    KermitFire,
    Cone,
    Nazar,
  },

  misc: {
    Spotify,
    LinkedIn,
    Discord,
    SameShitLogo,
    FormulaOne,
    AppBadge,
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
