import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function KickDoodle({
  alt = "Hand-drawn doodle character doing a high kick with a raised middle toe",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={92} height={116} outline={outline} {...rest}>
      {/* Solid white interior base for clean sticker outline */}
      <path
        fill="#ffffff"
        d="M 35 12
           C 25 12, 23 32, 36 32
           L 42 32
           L 33 44
           L 19 57
           C 18 59, 20 60, 22 58
           L 33 48
           C 30 55, 29 67, 36 72
           L 25 112
           C 25 114, 28 113, 30 108
           L 30 105
           L 48 73
           L 70 73
           C 81 73, 84 60, 84 46
           L 88 26
           C 93 26, 94 18, 86 18
           C 85 15, 81 15, 80 17
           L 80 6
           C 80 3, 75 3, 75 6
           L 75 16
           C 73 14, 69 15, 69 18
           C 66 15, 61 17, 61 23
           L 60 44
           L 54 49
           L 54 22
           C 54 14, 46 12, 35 12
           Z"
      />

      {/* Doodle Line Art */}
      <g
        fill="none"
        stroke="#141414"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Head & Back */}
        <path d="M 46 32 L 36 32 C 23 32, 24 12, 36 12 C 47 12, 54 14, 54 22 L 54 49" />

        {/* Eyes & Smile */}
        <circle cx={33} cy={20} r={0.9} fill="#141414" stroke="none" />
        <circle cx={33} cy={26} r={0.9} fill="#141414" stroke="none" />
        <path d="M 40 17.5 C 47 17.5, 47 28, 39.5 28" />

        {/* Left Arm */}
        <path d="M 42 32 L 19.5 56.5 C 18 58, 19.5 59.5, 21.5 58 L 33 48" />

        {/* Right Bent Arm & Hand */}
        <path d="M 49 44.5 L 36 46 C 34 46, 33 44.5, 33 42 L 33 36 C 33 34, 35.5 34, 35.5 36 L 35.5 45" />

        {/* Torso & Hip */}
        <path d="M 33 48 C 29 56, 28 69, 36 72 L 70 72.5" />

        {/* Standing Leg */}
        <path d="M 36 72 L 25.5 111.5 C 25 113.5, 27.5 113.5, 29 110.5 L 30.5 107.5 L 30 105 L 48 72.5" />

        {/* Kicked Leg & Foot */}
        <path d="M 33 61.5 L 60 44" />
        <path d="M 60 49 L 61 23 C 61 17, 66 15, 68.5 18.5" />
        <path d="M 66 20 C 68 22, 73 21, 74.5 17.5" />
        <path d="M 68.5 18 C 69 14.5, 74 14, 75 17" />

        {/* Extended Middle Toe */}
        <path d="M 75 17.5 L 75.5 6.5 C 75.5 3.5, 80.5 3.5, 80.5 6.5 L 80 17.5" />

        {/* Outer Toes & Foot Side */}
        <path d="M 80 17.5 C 81.5 14.5, 86 15.5, 86 19" />
        <path d="M 80 18.5 C 80.5 22, 85 22, 86 19" />
        <path d="M 86 18.5 C 93 18, 94.5 26, 88 26.5 L 84 46 C 83.5 60, 81 73, 70 72.5" />

        {/* Heel Crease */}
        <path d="M 62 56 C 62 65, 65 71, 70 72.5" />
      </g>
    </Sticker>
  );
}