import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function LuffySmile({
  alt = "Monkey D. Luffy wide grinning smile under his straw hat",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={120} height={86} outline={outline} {...rest}>
      {/* Ears */}
      <path
        d="M 28 60 C 20 58, 19 72, 29 73 Z"
        fill="#f1b874"
        stroke="#14110f"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        d="M 92 60 C 100 58, 101 72, 91 73 Z"
        fill="#f1b874"
        stroke="#14110f"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      {/* Lower Face & Chin */}
      <path
        d="M 27 56 C 26 74, 41 83, 60 83 C 79 83, 94 74, 93 56 Z"
        fill="#f1b874"
        stroke="#14110f"
        strokeWidth={2.6}
        strokeLinejoin="round"
      />

      {/* Left Cheek & Jaw Shadow */}
      <path
        d="M 28 57 C 28 68, 34 76, 44 80 C 37 74, 34 66, 35 57 Z"
        fill="#d79552"
      />

      {/* Wide Toothy Smile */}
      <path
        d="M 29 61 C 42 71, 78 71, 91 61 C 87 77, 74 82, 60 82 C 46 82, 33 77, 29 61 Z"
        fill="#fbefb8"
        stroke="#14110f"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      {/* Teeth Dividers */}
      <g stroke="#14110f" strokeWidth={2.1} strokeLinecap="round">
        <path d="M 38 66 L 39 76" />
        <path d="M 49 69 L 50 81" />
        <path d="M 60 70 L 60 82" />
        <path d="M 71 69 L 70 81" />
        <path d="M 82 66 L 81 76" />
      </g>

      {/* Happy Squinting Eyes & Eye Scar */}
      <g fill="none" stroke="#14110f" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M 38 58 L 51 62 L 39 64" />
        <path d="M 82 58 L 69 62 L 81 64" />
        {/* Scar under left eye */}
        <path d="M 72 67 C 76 67, 81 65, 84 62" strokeWidth={1.8} />
        <path d="M 75 65 L 76 69" strokeWidth={1.6} />
        <path d="M 80 63 L 81 67" strokeWidth={1.6} />
      </g>

      {/* Spiky Black Hair Tufts */}
      <path
        d="M 26 55 L 28 63 L 33 58 L 35 66 L 40 58 L 51 58 L 55 64 L 59 58 L 63 65 L 68 58 L 81 58 L 85 65 L 88 59 L 92 64 L 94 55 Z"
        fill="#14110f"
      />
      <path d="M 31 73 L 35 80 L 38 75 Z" fill="#14110f" />
      <path d="M 89 73 L 85 80 L 82 75 Z" fill="#14110f" />

      {/* Straw Hat Brim */}
      <path
        d="M 5 49 C 5 41, 115 41, 115 49 L 115 53 C 115 62, 5 62, 5 53 Z"
        fill="#e5ad3f"
        stroke="#14110f"
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      {/* Brim Left Warm Shadow & Right Rim Highlight */}
      <path
        d="M 6 49 C 6 55, 25 58, 42 58 L 42 54 C 24 54, 8 51, 6 47 Z"
        fill="#c77d19"
      />
      <path
        d="M 88 45 C 103 46, 113 48, 113 50 C 113 52, 102 54, 90 55 C 100 52, 104 49, 88 45 Z"
        fill="#fff18c"
      />

      {/* Straw Hat Dome */}
      <path
        d="M 29 44 C 29 19, 43 8, 60 8 C 77 8, 91 19, 91 44 Z"
        fill="#e6ad37"
        stroke="#14110f"
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      {/* Dome Shading & Highlight */}
      <path
        d="M 30 43 C 30 22, 41 11, 54 9 C 44 14, 39 26, 40 43 Z"
        fill="#b6784a"
        opacity={0.55}
      />
      <path
        d="M 66 10 C 79 13, 88 23, 89 41 C 85 26, 78 16, 66 10 Z"
        fill="#fff18c"
      />

      {/* Red Ribbon Band */}
      <path
        d="M 27 38 C 27 46, 93 46, 93 38 L 94 44 C 94 53, 26 53, 26 44 Z"
        fill="#c34e2b"
        stroke="#14110f"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M 28 43 C 42 49, 78 49, 92 43 L 92 46 C 78 51, 42 51, 28 46 Z"
        fill="#8a1811"
      />

      {/* Fine Straw Texture Hatching */}
      <g fill="none" stroke="#14110f" strokeWidth={1.1} strokeLinecap="round" opacity={0.75}>
        <path d="M 48 16 C 46 21, 46 26, 48 30" />
        <path d="M 36 25 C 34 30, 34 34, 36 37" />
        <path d="M 81 24 C 83 29, 83 34, 81 37" />
        <path d="M 17 48 C 14 50, 16 53, 24 54" />
        <path d="M 38 53 L 47 54" />
        <path d="M 41 51 L 43 56" />
        <path d="M 96 49 L 103 46" />
        <path d="M 98 51 L 104 49" />
      </g>
    </Sticker>
  );
}