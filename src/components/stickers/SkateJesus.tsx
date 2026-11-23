import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function SkateJesus({
  alt = "Bold black-and-white doodle of Jesus riding a skateboard",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={104} height={116} outline={outline} {...rest}>
      {/* Solid white base fill for clean sticker outline */}
      <path
        fill="#ffffff"
        d="M 33 23
           C 32 14, 44 11, 51 17
           L 63 26
           L 77 20
           C 81 14, 88 15, 87 21
           C 93 19, 97 24, 92 28
           C 98 28, 99 34, 93 36
           C 96 39, 92 44, 87 40
           L 81 36
           L 77 39
           C 84 45, 85 54, 81 61
           C 87 67, 96 71, 96 76
           C 96 81, 88 86, 85 87
           C 94 89, 98 94, 94 101
           C 90 107, 83 108, 81 105
           C 79 102, 84 97, 85 94
           L 77 92
           C 67 96, 58 93, 52 90
           L 53 98
           L 76 100
           C 80 101, 80 107, 75 108
           L 69 109
           C 69 115, 58 116, 57 109
           L 39 107
           C 38 113, 27 113, 27 106
           C 24 102, 23 94, 27 91
           C 30 89, 33 93, 36 94
           L 45 93
           L 44 86
           C 40 78, 39 68, 43 61
           L 49 55
           L 46 52
           C 40 57, 34 59, 29 57
           C 23 62, 18 60, 20 55
           C 14 55, 13 49, 19 48
           C 13 46, 15 41, 22 42
           L 28 44
           C 34 43, 38 39, 39 36
           C 34 35, 32 29, 33 23
           Z"
      />

      {/* Halo Rays */}
      <g stroke="#0d0d0d" strokeWidth={3.2} strokeLinecap="round">
        <line x1={21} y1={17} x2={26} y2={18.5} />
        <line x1={28} y1={8.5} x2={31} y2={13} />
        <line x1={37} y1={4.5} x2={38.5} y2={9.5} />
        <line x1={47.5} y1={4.5} x2={46.5} y2={9.5} />
        <line x1={56} y1={7.5} x2={53} y2={12} />
      </g>

      {/* Hair & Beard */}
      <path
        fill="#0d0d0d"
        d="M 33 24
           C 31 15, 43 11, 51 17
           C 55 21, 58 24, 65 26
           L 54 30
           C 51 24, 45 19, 39 18
           C 35 20, 34 24, 34 28
           Z"
      />
      <path
        fill="#0d0d0d"
        d="M 33 29
           C 34 37, 45 38, 49 31
           L 47 28
           C 44 33, 38 33, 35 28
           Z"
      />
      <ellipse cx={41} cy={32.5} rx={2.2} ry={1.5} fill="#ffffff" />

      {/* Face Features */}
      <g
        fill="none"
        stroke="#0d0d0d"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 33 22 C 32 30, 35 37, 41 37 C 47 37, 51 31, 51 23" />
        <line x1={35} y1={22} x2={38} y2={22} />
        <line x1={42.5} y1={22} x2={46} y2={22} />
        <path d="M 40 24 L 39 27.5 L 41 27.5" />
      </g>
      <circle cx={37} cy={25.5} r={1.6} fill="#0d0d0d" />
      <circle cx={43.5} cy={25.5} r={1.6} fill="#0d0d0d" />

      {/* Robe, Sash, Arms & Legs */}
      <g
        fill="none"
        stroke="#0d0d0d"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Left Sleeve & Hand */}
        <path d="M 40 36 C 38 41, 34 44, 28 44 L 30 57 C 36 58, 42 55, 47 51" />
        <path d="M 28 45 C 21 42, 15 41, 15 44 C 15 47, 20 48, 22 48 C 16 48, 14 50, 15 52.5 C 16 54.5, 20 54, 22 54 C 19 56, 19 59, 22 60 C 25 60.5, 28 58, 30 56" />

        {/* Right Sleeve & Hand */}
        <path d="M 55 29 C 62 27, 69 25, 76 21 L 81 36 C 75 40, 69 40, 64 38" />
        <path d="M 76 21 C 79 16, 84 14, 86 16.5 C 87.5 18.5, 84 21, 83 22 C 89 20, 94 20, 94.5 23 C 95 25.5, 90 27, 87 27.5 C 93 27.5, 97 29.5, 96.5 32 C 96 34.5, 91 34.5, 87 34 C 92 36, 94 38.5, 92 40.5 C 90 42, 85 39, 81 36" />

        {/* Neckline & Diagonal Sash */}
        <path d="M 44 36 L 49 42 L 55 29" />
        <path d="M 44 43 C 51 51, 63 54, 75 51" />
        <path d="M 51 43 C 58 49, 67 51, 76 49" />

        {/* Robe Outer Silhouette */}
        <path d="M 76 38 C 84 44, 86 53, 81 61 C 86 67, 94 71, 96 76 C 97 81, 86 89, 75 93 C 64 96, 54 91, 45 86 C 41 78, 39 69, 43 61 C 46 57, 50 55, 54 54" />

        {/* Lower Robe Folds */}
        <path d="M 54 68 C 60 76, 68 81, 77 82" />
        <path d="M 63 67 C 68 73, 74 76, 81 76" />
        <path d="M 72 67 C 76 70, 80 72, 84 72" />

        {/* Front & Back Feet */}
        <path d="M 45 86 L 46 93 L 35 94" />
        <path d="M 52 90 L 53 98" />
        <path d="M 86 85 C 94 87, 98 92, 95 99 C 92 105, 86 108, 83 106 C 80 104, 83 100, 86 96 C 87 93, 84 91, 80 90" />
      </g>

      {/* Skateboard Deck & Wheels */}
      <path
        fill="#0d0d0d"
        d="M 26 91
           C 28 89, 32 91, 34 95
           C 45 98, 63 99, 76 100
           C 80 101, 81 106, 76 108
           C 61 109, 41 107, 29 101
           C 24 98, 24 93, 26 91
           Z"
      />
      <circle cx={33} cy={107} r={5.2} fill="#0d0d0d" />
      <circle cx={33} cy={107} r={2} fill="#ffffff" />
      <circle cx={62} cy={110.5} r={5.2} fill="#0d0d0d" />
      <circle cx={62} cy={110.5} r={2} fill="#ffffff" />
    </Sticker>
  );
}