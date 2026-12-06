import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type CrocodileProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Crocodile({
  alt = "Cartoon googly-eyed crocodile sticker",
  outline = 3,
  ...rest
}: CrocodileProps) {
  return (
    <Sticker alt={alt} width={164} height={196} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={72} cy={188} rx={52} ry={4.5} fill="#e2e4e8" />

        {/* Spiky Tail */}
        <path
          d="M84 156 C106 174, 134 182, 156 178 C144 188, 108 190, 80 176 Z"
          fill="#92d36e"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <polygon points="102,166 108,160 112,171" fill="#639e44" stroke="#181615" strokeWidth={1.6} />
        <polygon points="118,173 124,167 127,176" fill="#639e44" stroke="#181615" strokeWidth={1.6} />
        <polygon points="134,177 140,172 142,179" fill="#639e44" stroke="#181615" strokeWidth={1.6} />

        {/* Body & Feet */}
        <path
          d="M36 78 C20 104, 20 156, 36 174 L24 184 L48 184 L54 176 L62 184 L86 184 L78 174 C92 156, 92 104, 76 78 Z"
          fill="#92d36e"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Tan Belly */}
        <ellipse cx={56} cy={134} rx={18} ry={32} fill="#ded8b6" stroke="#181615" strokeWidth={1.8} />

        {/* Arms */}
        <path
          d="M34 94 C20 110, 16 128, 22 142 C27 144, 32 136, 32 126"
          fill="#92d36e"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d="M78 94 C92 110, 96 128, 90 142 C85 144, 80 136, 80 126"
          fill="#92d36e"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Head Crest & Long Snout */}
        <path
          d="M44 26 C44 10, 64 10, 66 26 L74 44 L124 46 C132 48, 132 58, 120 62 L76 74 L112 76 L72 84 C44 86, 32 68, 36 46 Z"
          fill="#92d36e"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Zig-Zag Teeth */}
        <path
          d="M76 62 L81 69 L86 62 L91 69 L96 62 L101 69 L106 61 L111 67 L116 60"
          fill="none"
          stroke="#ffffff"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          d="M76 62 L81 69 L86 62 L91 69 L96 62 L101 69 L106 61 L111 67 L116 60"
          fill="none"
          stroke="#181615"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />

        {/* Googly Eyes */}
        <circle cx={49} cy={41} r={19} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={53} cy={41} r={4} fill="#181615" />
        <circle cx={78} cy={43} r={14.5} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={75} cy={43} r={3.5} fill="#181615" />
      </g>
    </Sticker>
  );
}