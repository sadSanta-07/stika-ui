import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function PerryCool({
  alt = "Perry the Platypus wearing a brown fedora and reflective sunglasses",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={100} height={106} outline={outline} {...rest}>
      {/* Teal Platypus Body */}
      <path
        d="M 35 37 L 83 37 C 86 58, 83 84, 80 103 L 31 103 C 31 82, 33 58, 35 37 Z"
        fill="#226877"
      />
      {/* Bright Cyan-Teal Left Side Highlight */}
      <path
        d="M 35 37 L 45 37 C 44 58, 43 82, 42 103 L 31 103 C 31 82, 33 58, 35 37 Z"
        fill="#32cdcf"
      />

      {/* Brown Fedora Hat */}
      <path
        d="M 36 31
           L 47 13
           C 51 8, 58 7, 63 11
           C 66 14, 68 14, 72 13
           C 76 12, 79 16, 81 23
           L 84 35
           L 36 33 Z"
        fill="#943318"
      />
      {/* Fedora Right-Side Shadow */}
      <path
        d="M 63 11 C 66 14, 68 14, 72 13 C 76 12, 79 16, 81 23 L 84 35 L 47 33 L 55 18 C 58 14, 61 12, 63 11 Z"
        fill="#752410"
      />
      {/* Dark Fedora Ribbon Band */}
      <path
        d="M 43 21 C 56 24, 70 27, 83 28 L 84 35 C 69 34, 53 32, 37 31 Z"
        fill="#4f1b10"
      />
      {/* Fedora Brim */}
      <path
        d="M 11 31
           C 28 31, 56 35, 84 34
           C 95 34, 100 37, 99 43
           C 98 48, 91 51, 83 53
           L 83 41
           C 58 41, 28 39, 11 31 Z"
        fill="#943318"
      />
      <path
        d="M 83 37 C 94 37, 99 39, 98 43 C 97 48, 91 51, 83 53 L 83 41 Z"
        fill="#5c1b0c"
      />

      {/* Orange & Yellow Duck Bill */}
      <path
        d="M 55 44
           C 52 44, 46 53, 41 58
           C 25 57, 10 61, 7 68
           C 6 70, 9 71, 14 71
           L 39 70
           C 46 76, 56 78, 65 77
           C 71 75, 74 68, 72 62
           C 69 60, 62 61, 58 60
           C 56 54, 56 45, 55 44 Z"
        fill="#e45519"
      />
      {/* Golden-Yellow Outer Bill Rim */}
      <path
        d="M 55 44
           C 52 44, 46 53, 41 58
           C 25 57, 10 61, 7 68
           C 6 70, 9 71, 14 71
           L 39 70
           C 44 74, 49 76, 55 77
           C 48 74, 44 71, 41 68
           L 18 67
           C 23 62, 34 61, 45 61
           C 49 55, 53 48, 55 44 Z"
        fill="#ffc718"
      />

      {/* Confident White Smirk */}
      <path
        d="M 48 67 C 55 66, 63 63, 68 63 C 70 63, 69 70, 64 72 C 58 74, 52 70, 48 67 Z"
        fill="#ffffff"
      />

      {/* Reflective Dark Sunglasses */}
      <path
        d="M 31 41
           C 36 39, 45 40, 49 43
           L 56 43
           C 61 39, 71 39, 77 42
           L 84 48
           C 84 56, 78 62, 68 62
           C 60 62, 56 56, 55 47
           L 50 47
           C 48 56, 44 61, 37 61
           C 31 61, 30 53, 31 41 Z"
        fill="#0d131a"
      />

      {/* Diagonal Glass Reflection Stripes */}
      <g fill="#ffffff">
        <polygon points="36,40 40,40 31,51 31,46" />
        <polygon points="44,41 48,42 36,60 32,57" />
        <polygon points="62,40 67,40 56,54 55,49" />
        <polygon points="71,41 76,42 64,61 59,60" />
      </g>
    </Sticker>
  );
}