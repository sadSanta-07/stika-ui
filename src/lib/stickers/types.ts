export type DrawingStickerArt = {
  type?: "drawing";
  box: { x: number; y: number; width: number; height: number };
  outline: number;
  paths: { d: string; fill: string }[];
};

export type SvgStickerArt = {
  type: "svg";
  box: { x: number; y: number; width: number; height: number };
  outline: number;
  svg: string;
};

export type StickerArt = DrawingStickerArt | SvgStickerArt;

export type StickerRecord = {
  handle: string;
  slug: string;
  version: number;
  name: string;
  art: StickerArt;
  createdAt: string;
};