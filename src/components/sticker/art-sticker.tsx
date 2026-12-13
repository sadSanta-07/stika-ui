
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
  spinOnClick?: boolean;
};

export function ArtSticker({
  art,
  alt,
  size = 96,
  peel,
  rotate,
  color,
  className,
  spinOnClick,
}: Props) {
  const isSvg = art.type === "svg";

  const svgSrc = undefined;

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
      spinOnClick={spinOnClick}
      src={svgSrc}
    >
      {isSvg && (
        <g
          transform={`translate(${-art.box.x} ${-art.box.y})`}
          dangerouslySetInnerHTML={{
            __html: art.svg
              .replace(/<svg[^>]*>/, "")
              .replace(/<\/svg>\s*$/, ""),
          }}
        />
      )}

      {!isSvg && (
        <g transform={`translate(${-art.box.x} ${-art.box.y})`}>
          {art.paths.map((p, i) => (
            <path key={i} d={p.d} fill={p.fill} />
          ))}
        </g>
      )}
    </Sticker>
  );
}
