import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type MonkeyProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Monkey({
  alt = "Cartoon googly-eyed monkey sticker",
  outline = 3,
  ...rest
}: MonkeyProps) {
  return (
    <Sticker alt={alt} width={118} height={174} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={54} cy={166} rx={36} ry={4} fill="#e2e4e8" />

        {/* Curly Tail */}
        <path
          d="M70 144 C96 156, 114 134, 108 112 C106 105, 99 107, 101 114 C105 128, 92 144, 70 136"
          fill="none"
          stroke="#181615"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d="M70 144 C96 156, 114 134, 108 112 C106 105, 99 107, 101 114 C105 128, 92 144, 70 136"
          fill="none"
          stroke="#8a6c56"
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Big Round Ears */}
        <circle cx={20} cy={54} r={9} fill="#dec7ad" stroke="#181615" strokeWidth={2.4} />
        <circle cx={88} cy={54} r={9} fill="#dec7ad" stroke="#181615" strokeWidth={2.4} />

        {/* Body & Feet */}
        <path
          d="M36 74 C24 96, 26 134, 38 148 L34 162 L52 162 L54 152 L56 162 L74 162 L70 148 C82 134, 84 96, 72 74 Z"
          fill="#8a6c56"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <ellipse cx={54} cy={116} rx={15} ry={24} fill="#dec7ad" />
        <ellipse cx={43} cy={160} rx={9} ry={4.5} fill="#dec7ad" stroke="#181615" strokeWidth={2} />
        <ellipse cx={65} cy={160} rx={9} ry={4.5} fill="#dec7ad" stroke="#181615" strokeWidth={2} />

        {/* Arms */}
        <path
          d="M34 84 C24 102, 23 122, 29 132 C34 134, 37 126, 36 116"
          fill="#8a6c56"
          stroke="#181615"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <path
          d="M74 84 C84 102, 85 122, 79 132 C74 134, 71 126, 72 116"
          fill="#8a6c56"
          stroke="#181615"
          strokeWidth={2.4}
          strokeLinecap="round"
        />

        {/* Hair Tuft & Head */}
        <path
          d="M46 18 C46 6, 62 6, 62 18 L66 26 L42 26 Z"
          fill="#5c4230"
          stroke="#181615"
          strokeWidth={2.2}
        />
        <ellipse cx={54} cy={46} rx={27} ry={25} fill="#8a6c56" stroke="#181615" strokeWidth={2.5} />
        <ellipse cx={54} cy={61} rx={20} ry={13} fill="#dec7ad" stroke="#181615" strokeWidth={2.2} />
        <path d="M49 62 Q54 59 59 62" fill="none" stroke="#181615" strokeWidth={2} strokeLinecap="round" />

        {/* Googly Eyes */}
        <circle cx={40} cy={41} r={19} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={44} cy={41} r={4} fill="#181615" />
        <circle cx={69} cy={43} r={14.5} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={66} cy={43} r={3.5} fill="#181615" />
      </g>
    </Sticker>
  );
}