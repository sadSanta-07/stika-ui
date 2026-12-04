import { DrawnSticker } from "./drawn-sticker";
import { Sticker } from "./sticker";
import { outlineFor } from "@/lib/draw/export";
import type { SavedSticker } from "@/store/library-store";

type Props = {
  sticker: SavedSticker;
  size?: number;
  fit?: number;
  peel?: boolean;
};

export function SavedStickerView({
  sticker,
  size = 140,
  fit,
  peel,
}: Props) {
  if (sticker.type === "svg") {
    const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sticker.svg)}`;
    const { width, height } = sticker;

    const displayWidth = fit
      ? fit * Math.min(1, width / height)
      : size;

    return (
      <Sticker
        src={src}
        alt={sticker.name}
        width={width}
        height={height}
        outline={outlineFor({ x: 0, y: 0, width, height })}
        outlineShape="round"
        size={displayWidth}
        peel={peel}
      />
    );
  }

  return (
    <DrawnSticker
      strokes={sticker.strokes}
      size={size}
      fit={fit}
      peel={peel}
      alt={sticker.name}
    />
  );
}