import { Sticker } from "./sticker";
import type { StickerArt } from "@/lib/stickers/types";

type Props = {
  art: StickerArt;
  alt: string;
  size?: number;
  peel?: boolean;
  rotate?: number;
  color?: string;
  className?: string;
};

/** Renders a published sticker from its stored art. Used by the gallery and by CommunitySticker. */
export function ArtSticker({ art, alt, size = 96, peel, rotate, color, className }: Props) {
  return (
    <Sticker
      alt={alt}
      width={art.box.width}
      height={art.box.height}
      outline={art.outline}
      outlineShape="round"
      size={size}
      peel={peel}
      rotate={rotate}
      color={color}
      className={className}
    >
      <g transform={`translate(${-art.box.x} ${-art.box.y})`}>
        {art.paths.map((p, i) => (
          <path key={i} d={p.d} fill={p.fill} />
        ))}
      </g>
    </Sticker>
  );
}