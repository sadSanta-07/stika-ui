import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type BuffaloProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Buffalo({
  alt = "Cartoon googly-eyed buffalo sticker",
  outline = 3,
  ...rest
}: BuffaloProps) {
  return (
    <Sticker alt={alt} width={174} height={206} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={87} cy={198} rx={58} ry={4.5} fill="#e2e4e8" />

        {/* Broad Dark Grey Body & Short Legs */}
        <path
          d="M42 66 C22 86, 18 134, 34 166 L44 166 L46 194 L84 194 L87 182 L90 194 L128 194 L130 166 L140 166 C156 134, 152 86, 132 66 Z"
          fill="#636b73"
          stroke="#181615"
          strokeWidth={2.8}
          strokeLinejoin="round"
        />

        {/* Hooves */}
        <rect x={46} y={187} width={38} height={7} fill="#181615" />
        <rect x={90} y={187} width={38} height={7} fill="#181615" />

        {/* Curved White Horns */}
        <path
          d="M52 44 C26 42, 16 20, 38 6 C28 18, 34 30, 56 32 Z"
          fill="#ffffff"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          d="M122 44 C148 42, 158 20, 136 6 C146 18, 140 30, 118 32 Z"
          fill="#ffffff"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Head Top & Snout */}
        <path d="M56 32 C68 18, 106 18, 118 32" fill="#444a50" stroke="#181615" strokeWidth={2.6} />
        <ellipse cx={87} cy={66} rx={18} ry={13} fill="#e5d5a7" stroke="#181615" strokeWidth={2.5} />
        <circle cx={81} cy={66} r={3.5} fill="#181615" />
        <circle cx={93} cy={66} r={3.5} fill="#181615" />

        {/* Grumpy Frown */}
        <path d="M62 122 Q87 108 112 122" fill="none" stroke="#181615" strokeWidth={2.5} strokeLinecap="round" />

        {/* Googly Eyes */}
        <circle cx={68} cy={41} r={21} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={72} cy={41} r={4.5} fill="#181615" />
        <circle cx={103} cy={43} r={16} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={100} cy={43} r={3.8} fill="#181615" />
      </g>
    </Sticker>
  );
}