import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function AmongUsVent({
  alt = "Red Among Us crewmate peeking out of an open floor vent",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={120} height={82} outline={outline} {...rest}>
      {/* Open Hinged Vent Cover Lid */}
      <polygon
        points="14,7 96,15 113,55 36,47"
        fill="#8c9096"
        stroke="#08080a"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      {/* Metallic Lid Edge Highlight */}
      <polygon
        points="21,11 93,18 107,51 39,44"
        fill="#9aa0a8"
      />

      {/* Five Crisp White Vent Louver Slats */}
      <g fill="#f5f7fa">
        <polygon points="24,13 90,19 91.5,22.5 26,16.5" />
        <polygon points="27,19.5 93,25.5 94.5,29 29,23" />
        <polygon points="30.5,26 96.5,32 98,35.5 32.5,29.5" />
        <polygon points="34,32.5 100,38.5 101.5,42 36,36" />
        <polygon points="37.5,39 103.5,45 105,48.5 39.5,42.5" />
      </g>

      {/* Dark Floor Vent Pit */}
      <polygon
        points="36,47 113,55 86,76 7,68"
        fill="#0d0e11"
        stroke="#08080a"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />

      {/* Red Crewmate Backpack */}
      <path
        d="M 70 43 C 77 43, 80 47, 80 55 L 80 71 L 68 70 Z"
        fill="#c91b1b"
        stroke="#08080a"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M 73 53 L 78 53 L 78 69 L 71 69 Z"
        fill="#781239"
      />

      {/* Red Crewmate Body */}
      <path
        d="M 35 67
           L 35 45
           C 35 30, 44 25, 55 25
           C 65 25, 71 31, 71 45
           L 71 71 Z"
        fill="#c91b1b"
        stroke="#08080a"
        strokeWidth={4.2}
        strokeLinejoin="round"
      />

      {/* Crewmate Right-Side Deep Crimson Shading */}
      <path
        d="M 58 27
           C 65 29, 69 35, 69 45
           L 69 70
           L 59 69
           C 62 59, 62 41, 58 27 Z"
        fill="#781239"
      />

      {/* Visor Outer Rim */}
      <path
        d="M 34 39
           C 31 41, 31 49, 35 51
           C 41 53, 52 53, 56 50
           C 59 48, 59 40, 55 38
           C 50 36, 39 36, 34 39 Z"
        fill="#9cbcc9"
        stroke="#08080a"
        strokeWidth={3.8}
        strokeLinejoin="round"
      />
      {/* Visor Lower Blue-Slate Shadow */}
      <path
        d="M 34 46 C 40 49, 50 49, 55 45 C 56 47, 55 49, 53 50 C 48 52, 39 52, 35 49 C 34 48, 34 47, 34 46 Z"
        fill="#4c6371"
      />
      {/* Visor Glossy White Specular Highlight */}
      <ellipse cx={42.5} cy={41.5} rx={6.5} ry={2.4} fill="#ffffff" />

      {/* Front Vent Frame Rim Overlap (keeps crewmate inside the pit!) */}
      <polyline
        points="7,68 86,76 113,55"
        fill="none"
        stroke="#08080a"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Sticker>
  );
}
