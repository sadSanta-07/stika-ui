import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function PsyduckSweat({
  alt = "Sweating Psyduck holding its head in confusion",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={100} height={108} outline={outline} {...rest}>
      {/* Tail */}
      <path
        d="M 79 71 L 91 71 L 86 85 L 76 83 Z"
        fill="#b88435"
        stroke="#2b1e16"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Three Dark Brown Hair Feathers */}
      <g fill="#52342a" stroke="#2b1e16" strokeWidth={1.6} strokeLinejoin="round">
        <path d="M 55 17 L 50 7 L 58 6 L 59 17 Z" />
        <path d="M 59 17 L 60 5 L 67 6 L 63 17 Z" />
        <path d="M 63 18 L 71 9 L 74 16 L 65 20 Z" />
      </g>

      {/* Main Round Body & Head */}
      <path
        d="M 54 17
           C 72 17, 81 29, 79 44
           C 85 52, 87 68, 80 82
           C 73 93, 60 96, 47 95
           C 33 94, 24 84, 24 70
           C 24 58, 29 50, 33 44
           C 30 30, 38 17, 54 17 Z"
        fill="#fad972"
        stroke="#2b1e16"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Warm Cell-Shaded Right & Lower Belly Shadow */}
      <path
        d="M 65 20
           C 76 25, 80 35, 78 45
           C 84 54, 86 70, 79 82
           C 72 92, 60 95, 48 94
           C 35 93, 26 85, 25 72
           C 25 65, 28 59, 32 55
           C 46 61, 61 65, 70 63
           C 71 48, 70 31, 65 20 Z"
        fill="#b58034"
      />
      <path
        d="M 27 65 C 38 69, 54 71, 67 69 C 69 78, 64 89, 51 92 C 37 92, 27 83, 27 65 Z"
        fill="#f1bc44"
      />

      {/* Left & Right Wings Holding Head */}
      <path
        d="M 32 59
           C 21 53, 18 39, 27 29
           L 32 26 L 32 30 L 37 28 L 35 33 L 38 35 L 33 38
           C 31 44, 33 50, 36 55 Z"
        fill="#fad972"
        stroke="#2b1e16"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d="M 22 41 C 22 49, 27 55, 34 58 L 35 53 C 29 50, 26 45, 25 39 Z"
        fill="#b58034"
      />

      <path
        d="M 73 58
           C 84 53, 88 39, 79 29
           L 74 26 L 74 30 L 69 28 L 71 33 L 68 35 L 73 38
           C 75 44, 73 50, 70 55 Z"
        fill="#fad972"
        stroke="#2b1e16"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d="M 83 41 C 83 49, 78 55, 71 58 L 70 53 C 76 50, 79 45, 80 39 Z"
        fill="#b58034"
      />

      {/* Stunned White Eyes & Tiny Pupils */}
      <ellipse cx={41.5} cy={29.5} rx={6.2} ry={5.2} transform="rotate(-12 41.5 29.5)" fill="#ffffff" stroke="#2b1e16" strokeWidth={1.8} />
      <circle cx={41.5} cy={29.2} r={1.1} fill="#2b1e16" />

      <ellipse cx={64.5} cy={30.5} rx={6.6} ry={5.4} transform="rotate(10 64.5 30.5)" fill="#ffffff" stroke="#2b1e16" strokeWidth={1.8} />
      <circle cx={64.5} cy={30.2} r={1.1} fill="#2b1e16" />

      {/* Cream Duck Bill */}
      <path
        d="M 45 34
           C 48 31, 53 31, 56 34
           C 60 36, 67 36, 68 41
           C 69 47, 63 54, 52 54
           C 40 54, 30 51, 31 45
           C 32 42, 37 41, 37 37
           C 37 34, 42 34, 45 34 Z"
        fill="#fee9be"
        stroke="#2b1e16"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* Bill Under-Shadow & Nostrils */}
      <path
        d="M 66 39 C 68 45, 62 53, 51 53 C 42 53, 35 51, 33 48 C 43 50, 56 49, 61 43 C 63 41, 64 39, 66 39 Z"
        fill="#c7a37a"
      />
      <path d="M 48 35 L 47 37 M 53 35 L 54 37" stroke="#2b1e16" strokeWidth={1.4} strokeLinecap="round" />

      {/* Webbed Feet */}
      <path
        d="M 33 88 L 20 80 L 14 85 L 21 91 L 19 95 L 29 98 L 37 94 Z"
        fill="#989380"
        stroke="#2b1e16"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d="M 61 91 L 63 82 L 70 84 L 74 79 L 78 85 L 84 85 L 79 97 L 69 102 Z"
        fill="#a8a391"
        stroke="#2b1e16"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Glossy Sweat Drops */}
      <g fill="#fff8dc" stroke="#8a6226" strokeWidth={0.9}>
        <path d="M 51 21 C 49 24, 53 24, 51 21 Z" />
        <path d="M 70 43 C 68 47, 72 47, 70 43 Z" />
        <path d="M 83 45 C 81 50, 85 50, 83 45 Z" />
        <path d="M 56 59 C 54 63, 58 63, 56 59 Z" />
        <path d="M 36 65 C 34 70, 38 70, 36 65 Z" />
        <path d="M 75 68 C 73 73, 77 73, 75 68 Z" />
      </g>
    </Sticker>
  );
}