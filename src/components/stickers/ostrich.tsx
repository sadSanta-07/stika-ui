import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type OstrichProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Ostrich({
  alt = "Cartoon googly-eyed ostrich sticker",
  outline = 3,
  ...rest
}: OstrichProps) {
  return (
    <Sticker alt={alt} width={96} height={184} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={48} cy={176} rx={30} ry={4} fill="#e2e4e8" />

        {/* Legs & Feet */}
        <path
          d="M41 136 L41 170 L31 174 L46 174 L44 136 Z"
          fill="#e7d9a7"
          stroke="#181615"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path
          d="M55 136 L55 170 L66 174 L51 174 L52 136 Z"
          fill="#e7d9a7"
          stroke="#181615"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Feathery Dark Grey Body */}
        <path
          d="M27 104 C18 112, 22 130, 32 134 C38 142, 58 142, 64 134 C74 130, 78 112, 69 104 C62 96, 34 96, 27 104 Z"
          fill="#636b75"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        {/* Fluffy Chest Plume */}
        <path
          d="M41 112 C37 116, 38 126, 44 128 C48 131, 53 128, 56 125 C59 120, 56 112, 49 111 Z"
          fill="#ffffff"
          stroke="#181615"
          strokeWidth={1.6}
        />

        {/* Long Purple Neck & Crown */}
        <ellipse cx={48} cy={14} rx={8} ry={7} fill="#b87fd6" stroke="#181615" strokeWidth={2.2} />
        <path
          d="M44 46 L44 102 L52 102 L52 46 Z"
          fill="#b87fd6"
          stroke="#181615"
          strokeWidth={2.4}
        />

        {/* Beak */}
        <path
          d="M44 42 L68 45 L46 51 Z"
          fill="#f2d675"
          stroke="#181615"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Googly Eyes */}
        <circle cx={38} cy={31} r={16} fill="#ffffff" stroke="#181615" strokeWidth={2.5} />
        <circle cx={42} cy={31} r={3.5} fill="#181615" />
        <circle cx={63} cy={31} r={12.5} fill="#ffffff" stroke="#181615" strokeWidth={2.5} />
        <circle cx={60} cy={31} r={3} fill="#181615" />
      </g>
    </Sticker>
  );
}