import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type LionProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Lion({
  alt = "Cartoon googly-eyed lion sticker",
  outline = 3,
  ...rest
}: LionProps) {
  return (
    <Sticker alt={alt} width={182} height={206} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={86} cy={198} rx={54} ry={4.5} fill="#e2e4e8" />

        {/* Tail */}
        <path
          d="M110 174 C132 178, 144 166, 152 152"
          fill="none"
          stroke="#181615"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d="M110 174 C132 178, 144 166, 152 152"
          fill="none"
          stroke="#e5aa4c"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d="M148 154 C154 146, 166 144, 174 147 C169 154, 162 162, 151 160 Z"
          fill="#63513a"
          stroke="#181615"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Body & Paws */}
        <path
          d="M62 116 C52 140, 54 176, 64 188 L56 196 L82 196 L85 186 L89 196 L114 196 L108 188 C118 176, 118 140, 108 116 Z"
          fill="#e5aa4c"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Arms */}
        <path
          d="M60 124 C50 138, 49 156, 56 164 C61 166, 65 160, 64 152"
          fill="#e5aa4c"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d="M110 124 C120 138, 121 156, 114 164 C109 166, 105 160, 106 152"
          fill="#e5aa4c"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Fluffy Dark Brown Mane */}
        <path
          d="M86 6 C136 6, 172 34, 170 74 C168 106, 134 126, 86 126 C38 126, 6 106, 6 74 C4 34, 38 6, 86 6 Z"
          fill="#5c4d3c"
          stroke="#181615"
          strokeWidth={2.8}
        />

        {/* Lion Face */}
        <path
          d="M46 44 C46 28, 126 28, 126 44 C128 74, 114 96, 86 96 C58 96, 44 74, 46 44 Z"
          fill="#e5aa4c"
          stroke="#181615"
          strokeWidth={2.5}
        />

        {/* Muzzle & Pink Nose */}
        <ellipse cx={86} cy={83} rx={21} ry={13} fill="#f5d293" stroke="#181615" strokeWidth={2.2} />
        <path
          d="M75 74 L97 74 L86 85 Z"
          fill="#eb9aa4"
          stroke="#181615"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d="M76 89 Q86 93 96 89" fill="none" stroke="#181615" strokeWidth={2} strokeLinecap="round" />

        {/* Googly Eyes */}
        <circle cx={68} cy={55} r={22} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={72} cy={55} r={4.5} fill="#181615" />
        <circle cx={103} cy={57} r={16.5} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={100} cy={57} r={3.8} fill="#181615" />
      </g>
    </Sticker>
  );
}