import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function Harrymohara({
  alt = "Cool principal wearing dark sunglasses and a black suit",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={100} height={112} outline={outline} {...rest}>
      {/* Curly Dark Hair */}
      <path
        d="M 38 19
           C 33 17, 33 10, 39 8
           C 42 5, 48 6, 51 9
           C 55 6, 61 7, 63 11
           C 68 10, 72 14, 70 19
           C 74 22, 72 28, 67 30
           L 65 34 L 38 30
           C 34 27, 34 22, 38 19 Z"
        fill="#1a1412"
        stroke="#110e0d"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Neck & Peach Face */}
      <path
        d="M 41 56 L 41 68 L 59 68 L 59 56 Z"
        fill="#f2cfc1"
      />
      <path
        d="M 39 22
           C 44 19, 58 19, 63 23
           L 63 32
           C 67 32, 68 39, 63 41
           L 61 53
           C 58 58, 52 62, 48 62
           C 44 62, 40 57, 39 52 Z"
        fill="#fbdfd4"
        stroke="#e5bfb0"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />

      {/* Thick Angled Eyebrows */}
      <path
        d="M 37 25 L 42 20 L 48 26"
        fill="none"
        stroke="#141110"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 52 26 L 58 21 L 63 25"
        fill="none"
        stroke="#141110"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Rectangular Black Sunglasses */}
      <path
        d="M 35 28 L 48 28 L 48 35 C 45 37, 38 37, 35 34 Z"
        fill="#141414"
        stroke="#0a0a0a"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d="M 50 28 L 64 28 L 64 34 C 61 37, 54 37, 50 35 Z"
        fill="#141414"
        stroke="#0a0a0a"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d="M 47 29.5 L 51 29.5 M 63 29.5 L 67 28.5" stroke="#141414" strokeWidth={2.2} strokeLinecap="round" />

      {/* White Lens Reflections */}
      <g stroke="#ffffff" strokeWidth={1.4} strokeLinecap="round">
        <line x1={41} y1={31} x2={40} y2={33.5} />
        <line x1={43.5} y1={31} x2={42.5} y2={33.5} />
        <line x1={55} y1={31} x2={54} y2={33.5} />
        <line x1={57.5} y1={31} x2={56.5} y2={33.5} />
      </g>

      {/* Nose, Serious Mouth & Stubble Dots */}
      <path
        d="M 49 36 L 45 45 L 47 47"
        fill="none"
        stroke="#1a1716"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={44} y1={54} x2={49} y2={53} stroke="#1a1716" strokeWidth={1.6} strokeLinecap="round" />
      <g fill="#3b322e">
        <circle cx={42} cy={49} r={0.7} />
        <circle cx={45} cy={50} r={0.7} />
        <circle cx={51} cy={50} r={0.7} />
        <circle cx={54} cy={51} r={0.7} />
        <circle cx={43} cy={52} r={0.6} />
        <circle cx={52} cy={53} r={0.6} />
        <circle cx={48} cy={57} r={0.7} />
      </g>

      {/* White Dress Shirt & Collar */}
      <path
        d="M 38 64 L 62 64 L 64 108 L 36 108 Z"
        fill="#f7f7f7"
      />
      <path
        d="M 41 63 L 48 72 L 42 78 L 38 69 Z"
        fill="#ffffff"
        stroke="#b4b5b4"
        strokeWidth={1.3}
      />
      <path
        d="M 59 63 L 52 72 L 58 78 L 62 69 Z"
        fill="#ffffff"
        stroke="#b4b5b4"
        strokeWidth={1.3}
      />

      {/* Black Necktie */}
      <path
        d="M 47 71 L 52 71 L 53 76 L 46 76 Z"
        fill="#141414"
      />
      <path
        d="M 46.5 76 L 52.5 76 L 54.5 108 L 44.5 108 Z"
        fill="#181818"
      />

      {/* Tailored Black Suit Jacket */}
      <path
        d="M 39 58
           L 33 65
           C 21 69, 13 77, 10 92
           L 7 109
           L 42 109
           L 38 76
           L 41 64 Z"
        fill="#171717"
        stroke="#0c0c0c"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d="M 60 58
           L 66 65
           C 78 69, 86 77, 89 92
           L 92 109
           L 57 109
           L 61 76
           L 58 64 Z"
        fill="#171717"
        stroke="#0c0c0c"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* Jacket Lapels & Pocket Detail */}
      <path d="M 34 66 L 31 76 L 37 81 L 41 108" fill="none" stroke="#2c2c2c" strokeWidth={1.4} />
      <path d="M 65 66 L 68 76 L 62 81 L 58 108" fill="none" stroke="#2c2c2c" strokeWidth={1.4} />
      <rect x={67} y={85} width={9} height={2.5} rx={1} fill="#0c0c0c" />
    </Sticker>
  );
}