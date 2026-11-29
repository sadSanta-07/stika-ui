import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function DilMeinModi({
  alt = "Viral meme illustration of a man pulling open his chest to reveal Modi inside",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={96} height={110} outline={outline} {...rest}>
      {/* Torso & Shoulders */}
      <path
        d="M 35 37
           C 20 40, 10 49, 7 66
           L 4 106
           L 92 106
           L 89 66
           C 86 49, 76 40, 61 37 Z"
        fill="#9a724d"
        stroke="#241911"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {/* Chest & Shoulder Shading */}
      <path
        d="M 22 45 C 14 52, 10 64, 8 84 L 22 86 L 26 56 Z"
        fill="#7c5938"
      />
      <path
        d="M 74 45 C 82 52, 86 64, 88 84 L 74 86 L 70 56 Z"
        fill="#7c5938"
      />

      {/* Neck & Head */}
      <rect x={41} y={32} width={14} height={9} fill="#8a6340" />
      <path
        d="M 34 14
           C 34 5, 62 5, 62 14
           L 61 28
           C 60 35, 54 39, 48 39
           C 42 39, 36 35, 35 28 Z"
        fill="#a37a53"
        stroke="#241911"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {/* Hair */}
      <path
        d="M 33 16 C 33 4, 63 4, 63 16 C 61 11, 55 9, 48 9 C 41 9, 35 11, 33 16 Z"
        fill="#1c1613"
      />
      {/* Facial Features */}
      <g fill="#1c1613">
        <ellipse cx={42} cy={19} rx={2} ry={1.3} />
        <ellipse cx={54} cy={19} rx={2} ry={1.3} />
      </g>
      <path
        d="M 48 19 L 47 25 L 50 26"
        fill="none"
        stroke="#5c3e24"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M 43 30 C 46 31.5, 50 31.5, 53 30"
        fill="none"
        stroke="#4a311c"
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Red Chest Opening Aura */}
      <ellipse
        cx={52}
        cy={81}
        rx={22}
        ry={20}
        fill="#c4453d"
        stroke="#7a231e"
        strokeWidth={2}
      />
      <ellipse cx={52} cy={81} rx={16} ry={15} fill="#df6a5e" />

      {/* Inner Portrait */}
      <path
        d="M 42 74
           C 42 66, 62 66, 62 74
           L 61 87
           C 60 93, 56 96, 52 96
           C 48 96, 44 93, 43 87 Z"
        fill="#ead2b7"
        stroke="#5a4332"
        strokeWidth={1.4}
      />
      {/* White Hair & Beard */}
      <path
        d="M 41 75 C 41 65, 63 65, 63 75 C 60 70, 56 69, 52 69 C 48 69, 44 70, 41 75 Z"
        fill="#f2efe9"
      />
      <path
        d="M 42 83 C 42 92, 47 97, 52 97 C 57 97, 62 92, 62 83 C 59 87, 55 88, 52 88 C 49 88, 45 87, 42 83 Z"
        fill="#f2efe9"
      />
      {/* Inner Eyes, Nose & Mustache */}
      <g fill="#2b211a">
        <circle cx={48} cy={78} r={1.2} />
        <circle cx={56} cy={78} r={1.2} />
      </g>
      <path d="M 52 78 L 51.5 82.5 L 53 83" fill="none" stroke="#8a6c53" strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 47 85.5 C 50 84, 54 84, 57 85.5" fill="none" stroke="#dcd6cc" strokeWidth={2} strokeLinecap="round" />

      {/* Left & Right Hands Pulling Chest Open */}
      <path
        d="M 11 72 C 18 68, 28 67, 36 69 L 38 73 L 31 75 L 39 77 L 38 81 L 30 81 L 37 84 L 35 88 L 22 86 C 15 85, 10 81, 11 72 Z"
        fill="#a37a53"
        stroke="#241911"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <path
        d="M 91 74 C 84 69, 74 68, 66 70 L 64 74 L 71 76 L 63 78 L 64 82 L 72 82 L 65 85 L 67 89 L 80 87 C 87 86, 92 82, 91 74 Z"
        fill="#a37a53"
        stroke="#241911"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Sticker>
  );
}