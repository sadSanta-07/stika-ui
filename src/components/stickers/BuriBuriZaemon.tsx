import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function BuriBuriZaemon({
  alt = "Detective pig wearing a grey fedora, dark sunglasses, and a tan trench coat",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={100} height={106} outline={outline} {...rest}>
      {/* Trousers & Little Hooves */}
      <path d="M 32 94 L 35 103 L 40 103 L 42 94 Z" fill="#4c2721" stroke="#181210" strokeWidth={1.6} />
      <path d="M 62 94 L 65 103 L 70 103 L 72 94 Z" fill="#4c2721" stroke="#181210" strokeWidth={1.6} />
      <rect x={35.5} y={102} width={4} height={2.5} rx={0.8} fill="#f2bfb8" stroke="#181210" strokeWidth={1.2} />
      <rect x={65.5} y={102} width={4} height={2.5} rx={0.8} fill="#f2bfb8" stroke="#181210" strokeWidth={1.2} />

      {/* Right Hand & Left Hand */}
      <path
        d="M 24 76 L 23 82 L 26 83 L 28 81 L 29 77 Z"
        fill="#f2bfb8"
        stroke="#181210"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d="M 73 72 L 76 76 L 72 79 L 69 75 Z"
        fill="#f2bfb8"
        stroke="#181210"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {/* Tan Double-Breasted Trench Coat */}
      <path
        d="M 29 51
           C 23 54, 21 63, 22 77
           L 29 77
           L 30 96
           L 52 95
           L 54 91
           L 56 95
           L 74 94
           L 73 76
           L 84 71
           C 88 69, 88 64, 84 58
           C 81 53, 77 50, 72 49
           Z"
        fill="#d3946b"
        stroke="#181210"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {/* Arm Creases */}
      <path d="M 29 61 L 29 76" stroke="#181210" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M 73 61 L 76 67 L 72 72" fill="none" stroke="#181210" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />

      {/* White Shirt V-Neck & Bright Pink Tie */}
      <path
        d="M 41 53 L 50 61 L 59 53 Z"
        fill="#f7f5f2"
        stroke="#181210"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <path
        d="M 48 55 L 52 55 L 54 59 L 50 62 L 46 59 Z"
        fill="#ed3070"
        stroke="#181210"
        strokeWidth={1.3}
        strokeLinejoin="round"
      />

      {/* Trench Coat Lapels */}
      <path
        d="M 29 51 L 28 58 L 38 58 L 41 62 L 45 58 L 41 53 Z"
        fill="#d3946b"
        stroke="#181210"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d="M 72 49 L 73 57 L 63 58 L 60 62 L 56 58 L 59 53 Z"
        fill="#d3946b"
        stroke="#181210"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />

      {/* Round Pink Pig Head */}
      <path
        d="M 32 34
           C 25 38, 23 48, 29 52
           C 36 56, 65 55, 72 50
           C 78 46, 77 37, 71 33
           Z"
        fill="#f2bfb8"
        stroke="#181210"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />

      {/* Dark Navy-Black Wraparound Sunglasses */}
      <path
        d="M 29 40
           C 34 37, 45 37, 50 40
           C 56 37, 67 36, 72 39
           C 74 42, 68 45, 59 45
           C 55 45, 52 44, 50 43
           C 48 44, 44 45, 39 45
           C 31 45, 28 42, 29 40 Z"
        fill="#091047"
        stroke="#181210"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {/* Furrowed Brow Line */}
      <path d="M 31 37 L 48 40 M 69 36 L 53 39" stroke="#181210" strokeWidth={2.2} strokeLinecap="round" />

      {/* Big Oval Pig Snout & Dark Nostrils */}
      <ellipse
        cx={49.5}
        cy={49}
        rx={14.5}
        ry={6.8}
        fill="#f4c7c1"
        stroke="#181210"
        strokeWidth={1.7}
      />
      <ellipse cx={42.5} cy={49} rx={3.3} ry={2.6} fill="#551b2a" />
      <ellipse cx={58} cy={49.2} rx={2.5} ry={2} fill="#551b2a" />

      {/* Grey-Brown Dented Fedora Hat */}
      <path
        d="M 31 27
           L 40 7
           C 42 4, 46 6, 48 9
           C 51 6, 55 3, 58 6
           L 69 25
           Z"
        fill="#78626e"
        stroke="#181210"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {/* Dark Brown Fedora Ribbon Band */}
      <path
        d="M 33 23 C 44 21, 57 21, 68 23 L 70 28 C 57 26, 44 26, 31 28 Z"
        fill="#5a3636"
        stroke="#181210"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {/* Wide Fedora Brim */}
      <path
        d="M 14 32
           C 21 29, 27 27, 32 27
           C 44 26, 57 26, 70 26
           C 77 26, 84 27, 90 29
           C 83 33, 66 36, 49 36
           C 32 36, 20 35, 14 32 Z"
        fill="#78626e"
        stroke="#181210"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Sticker>
  );
}
