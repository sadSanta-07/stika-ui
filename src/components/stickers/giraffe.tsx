import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type GiraffeProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Giraffe({
  alt = "Cartoon googly-eyed giraffe sticker",
  outline = 3,
  ...rest
}: GiraffeProps) {
  return (
    <Sticker alt={alt} width={114} height={254} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={57} cy={246} rx={36} ry={4.5} fill="#e2e4e8" />

        {/* Ossicones & Ears */}
        <path d="M47 22 L45 8" stroke="#181615" strokeWidth={3} strokeLinecap="round" />
        <circle cx={45} cy={7} r={3.5} fill="#181615" />
        <path d="M67 22 L69 8" stroke="#181615" strokeWidth={3} strokeLinecap="round" />
        <circle cx={69} cy={7} r={3.5} fill="#181615" />
        <path d="M36 26 L18 19 L28 33 Z" fill="#f7cf65" stroke="#181615" strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M78 26 L96 19 L86 33 Z" fill="#f7cf65" stroke="#181615" strokeWidth={2.4} strokeLinejoin="round" />

        {/* Long Neck & Spotted Body */}
        <path
          d="M44 68 L39 144 C18 162, 16 206, 34 226 L36 244 L50 244 L54 232 L60 232 L64 244 L78 244 L80 226 C98 206, 96 162, 75 144 L70 68 Z"
          fill="#f7cf65"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Giraffe Brown Spots */}
        <g fill="#5c3e18">
          <polygon points="48,84 56,81 58,92 47,94" />
          <polygon points="52,102 65,98 66,112 50,113" />
          <polygon points="44,120 55,118 54,132 42,130" />
          <polygon points="60,122 70,120 71,134 59,134" />
          <polygon points="35,148 50,145 52,162 32,164" />
          <polygon points="60,146 76,148 75,165 58,162" />
          <polygon points="28,172 44,170 46,188 26,188" />
          <polygon points="52,172 68,171 67,190 50,188" />
          <polygon points="73,172 86,174 84,191 71,189" />
          <polygon points="32,196 48,195 47,214 33,212" />
          <polygon points="54,196 72,196 70,216 53,214" />
        </g>

        {/* Hooves */}
        <rect x={36} y={239} width={14} height={5} fill="#181615" />
        <rect x={64} y={239} width={14} height={5} fill="#181615" />

        {/* Head & Muzzle */}
        <path
          d="M34 32 C34 18, 80 18, 80 32 L76 66 L38 66 Z"
          fill="#f7cf65"
          stroke="#181615"
          strokeWidth={2.5}
        />
        <ellipse cx={57} cy={62} rx={21} ry={12} fill="#fbe094" stroke="#181615" strokeWidth={2.4} />
        <circle cx={49} cy={59} r={2.5} fill="#181615" />
        <circle cx={65} cy={59} r={2.5} fill="#181615" />
        <path d="M47 67 Q57 72 67 67" fill="none" stroke="#181615" strokeWidth={2} strokeLinecap="round" />

        {/* Googly Eyes */}
        <circle cx={43} cy={38} r={19} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={47} cy={38} r={4} fill="#181615" />
        <circle cx={72} cy={40} r={14.5} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={69} cy={40} r={3.5} fill="#181615" />
      </g>
    </Sticker>
  );
}