import { useId } from "react";
import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function SameShitLogo({
  alt = "Tilted royal blue oval parody logo reading SAMESHIT",
  outline = 3,
  ...rest
}: Props) {
  const maskId = useId();

  return (
    <Sticker alt={alt} width={140} height={68} outline={outline} {...rest}>
      <defs>
        <mask id={maskId}>
          <rect x={0} y={0} width={140} height={68} fill="#ffffff" />
          {/* Condensed Bold Geometric "SAMESHIT" Knockout */}
          <g fill="#000000">
            {/* S */}
            <path d="M 25 32 C 25 27, 35 27, 35 32 L 31.5 32 C 31.5 30, 28.5 30, 28.5 32 C 28.5 34.5, 35 34.5, 35 39.5 C 35 44.5, 24.5 44.5, 24.5 39 L 28 39 C 28 41.2, 31.5 41.2, 31.5 39.2 C 31.5 36.8, 25 36.8, 25 32 Z" />
            {/* A (Signature crossbar-less apex) */}
            <path d="M 38.5 43.5 L 42.3 28 L 45.7 28 L 49.5 43.5 L 45.9 43.5 L 44 34.2 L 42.1 43.5 Z" />
            {/* M */}
            <path d="M 52.5 43.5 L 52.5 28 L 56.5 28 L 58.8 37.5 L 61.1 28 L 65.1 28 L 65.1 43.5 L 61.9 43.5 L 61.9 33.2 L 59.8 41.8 L 57.8 41.8 L 55.7 33.2 L 55.7 43.5 Z" />
            {/* E */}
            <path d="M 69 28 L 78 28 L 78 31.2 L 72.5 31.2 L 72.5 34.2 L 77.2 34.2 L 77.2 37.2 L 72.5 37.2 L 72.5 40.3 L 78.2 40.3 L 78.2 43.5 L 69 43.5 Z" />
            {/* S */}
            <path d="M 81.5 32 C 81.5 27, 91.5 27, 91.5 32 L 88 32 C 88 30, 85 30, 85 32 C 85 34.5, 91.5 34.5, 91.5 39.5 C 91.5 44.5, 81 44.5, 81 39 L 84.5 39 C 84.5 41.2, 88 41.2, 88 39.2 C 88 36.8, 81.5 36.8, 81.5 32 Z" />
            {/* H */}
            <path d="M 95 28 L 98.5 28 L 98.5 34.1 L 102.5 34.1 L 102.5 28 L 106 28 L 106 43.5 L 102.5 43.5 L 102.5 37.3 L 98.5 37.3 L 98.5 43.5 L 95 43.5 Z" />
            {/* I */}
            <rect x={110} y={28} width={3.6} height={15.5} />
            {/* T */}
            <path d="M 116.5 28 L 126.5 28 L 126.5 31.3 L 123.3 31.3 L 123.3 43.5 L 119.7 43.5 L 119.7 31.3 L 116.5 31.3 Z" />
          </g>
        </mask>
      </defs>

      {/* Tilted Royal Blue Ellipse */}
      <ellipse
        cx={70}
        cy={34}
        rx={65}
        ry={21.5}
        transform="rotate(-11.7 70 34)"
        fill="#084f98"
        mask={`url(#${maskId})`}
      />
    </Sticker>
  );
}