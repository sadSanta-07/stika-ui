import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function Orgy({
  alt = "Cute orange eight-lobed splash character with big eyes and a tiny smile",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={100} height={100} outline={outline} {...rest}>
      {/* Orange 8-Lobed Body */}
      <path
        fill="#f36932"
        d="M 33 41
           C 28 24, 27 11, 33 10
           C 39 10, 45 22, 48 32
           C 50 20, 54 9, 60 10
           C 66 11, 65 24, 62 35
           C 72 26, 82 23, 86 29
           C 89 35, 80 46, 70 52
           C 82 56, 91 65, 87 72
           C 83 78, 72 74, 64 69
           C 72 78, 78 88, 72 91
           C 66 94, 59 84, 56 75
           C 54 84, 51 90, 46 89
           C 41 88, 41 79, 43 70
           C 35 79, 24 84, 20 78
           C 16 72, 22 63, 29 58
           C 18 58, 12 53, 13 46
           C 14 39, 24 38, 33 41
           Z"
      />

      {/* Left Eye */}
      <ellipse cx={42.5} cy={51.5} rx={5.2} ry={6} fill="#ffffff" />
      <ellipse cx={44.2} cy={49} rx={3} ry={3.2} fill="#0d0d0d" />

      {/* Right Eye */}
      <ellipse cx={60} cy={49} rx={5.2} ry={6} fill="#ffffff" />
      <ellipse cx={61.7} cy={46.5} rx={3} ry={3.2} fill="#0d0d0d" />

      {/* Tiny Curved Smile */}
      <path
        d="M 50.5 53.5 C 50.8 56.2, 53.6 56.2, 53.9 53.5"
        fill="none"
        stroke="#0d0d0d"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Sticker>
  );
}