import { Sticker } from "./sticker";
import { getArtBox, outlineFor, type DrawnStroke } from "@/lib/draw/export";

type Props = {
  strokes: DrawnStroke[];
  /** Rendered width in px. */
  size?: number;
  /** Fit inside a square of this many px instead (for thumbnails). Overrides size. */
  fit?: number;
  peel?: boolean;
  alt?: string;
};

/** Renders saved editor strokes as a sticker (round die-cut). */
export function DrawnSticker({ strokes, size = 140, fit, peel, alt = "Hand-drawn sticker" }: Props) {
  const box = getArtBox(strokes);
  if (!box) return null;
  const width = fit ? fit * Math.min(1, box.width / box.height) : size;
  return (
    <Sticker
      alt={alt}
      width={box.width}
      height={box.height}
      outline={outlineFor(box)}
      outlineShape="round"
      size={width}
      peel={peel}
    >
      <g transform={`translate(${-box.x} ${-box.y})`}>
        {strokes.map((s) => (
          <path key={s.id} d={s.d} fill={s.color} />
        ))}
      </g>
    </Sticker>
  );
}