import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type ElephantProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Elephant({
  alt = "Cartoon googly-eyed elephant sticker",
  outline = 3,
  ...rest
}: ElephantProps) {
  return (
    <Sticker alt={alt} width={174} height={168} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={87} cy={160} rx={62} ry={4.5} fill="#e2e4e8" />

        {/* Big Flappy Ears */}
        <path
          d="M46 34 C14 26, 4 56, 12 78 C18 92, 38 92, 48 84 Z"
          fill="#c4ccd1"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        <path
          d="M128 34 C160 26, 170 56, 162 78 C156 92, 136 92, 126 84 Z"
          fill="#c4ccd1"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Chubby Body & Stubby Legs */}
        <path
          d="M48 76 C32 96, 32 136, 46 146 L46 158 L84 158 L87 148 L90 158 L128 158 L128 146 C142 136, 142 96, 126 76 Z"
          fill="#c4ccd1"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Toenails */}
        <g fill="#ffffff" stroke="#181615" strokeWidth={1.6}>
          <path d="M51 158 A4 4 0 0 1 59 158 Z" />
          <path d="M62 158 A4 4 0 0 1 70 158 Z" />
          <path d="M73 158 A4 4 0 0 1 81 158 Z" />
          <path d="M93 158 A4 4 0 0 1 101 158 Z" />
          <path d="M104 158 A4 4 0 0 1 112 158 Z" />
          <path d="M115 158 A4 4 0 0 1 123 158 Z" />
        </g>

        {/* Head */}
        <path
          d="M50 52 C50 26, 124 26, 124 52 L124 84 L50 84 Z"
          fill="#c4ccd1"
          stroke="#181615"
          strokeWidth={2.6}
        />

        {/* Little White Tusks */}
        <path d="M64 78 Q56 84 62 89 Q68 86 70 80 Z" fill="#ffffff" stroke="#181615" strokeWidth={2} />
        <path d="M110 78 Q118 84 112 89 Q106 86 104 80 Z" fill="#ffffff" stroke="#181615" strokeWidth={2} />

        {/* Curled Trunk */}
        <path
          d="M78 72 C76 96, 94 112, 124 106 C132 104, 134 96, 126 95 C112 97, 98 90, 98 72 Z"
          fill="#c4ccd1"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Googly Eyes */}
        <circle cx={75} cy={56} r={20} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={79} cy={56} r={4} fill="#181615" />
        <circle cx={104} cy={58} r={15} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={101} cy={58} r={3.5} fill="#181615" />
      </g>
    </Sticker>
  );
}