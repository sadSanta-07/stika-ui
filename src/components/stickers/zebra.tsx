import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type ZebraProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Zebra({
  alt = "Cartoon googly-eyed zebra sticker",
  outline = 3,
  ...rest
}: ZebraProps) {
  return (
    <Sticker alt={alt} width={110} height={204} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={55} cy={196} rx={36} ry={4.5} fill="#e2e4e8" />

        {/* Mohawk Mane & Ears */}
        <path d="M49 24 L49 8 L61 8 L61 24 Z" fill="#181615" />
        <path d="M35 28 L19 14 L24 34 Z" fill="#ffffff" stroke="#181615" strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M75 28 L91 14 L86 34 Z" fill="#ffffff" stroke="#181615" strokeWidth={2.4} strokeLinejoin="round" />

        {/* Body & Legs */}
        <path
          d="M40 78 L36 112 C20 128, 20 166, 35 182 L36 194 L49 194 L52 184 L58 184 L61 194 L74 194 L75 182 C90 166, 90 128, 74 112 L70 78 Z"
          fill="#ffffff"
          stroke="#181615"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Zebra Stripes */}
        <g fill="#181615">
          <path d="M40 88 L56 92 L40 96 Z" />
          <path d="M70 94 L52 98 L70 102 Z" />
          <path d="M38 104 L58 108 L38 112 Z" />
          <path d="M27 122 L54 128 L25 130 Z" />
          <path d="M83 122 L56 128 L85 130 Z" />
          <path d="M24 138 L55 145 L24 146 Z" />
          <path d="M86 138 L55 145 L86 146 Z" />
          <path d="M26 154 L54 160 L28 162 Z" />
          <path d="M84 154 L56 160 L82 162 Z" />
          <path d="M31 169 L50 174 L33 176 Z" />
          <path d="M79 169 L60 174 L77 176 Z" />
          <rect x={36} y={190} width={13} height={4} />
          <rect x={61} y={190} width={13} height={4} />
        </g>

        {/* Head & Grey Muzzle */}
        <path
          d="M34 36 C34 22, 76 22, 76 36 L72 78 L38 78 Z"
          fill="#ffffff"
          stroke="#181615"
          strokeWidth={2.5}
        />
        <ellipse cx={55} cy={76} rx={15} ry={11} fill="#8b949e" stroke="#181615" strokeWidth={2.4} />
        <circle cx={49} cy={75} r={2.2} fill="#181615" />
        <circle cx={61} cy={75} r={2.2} fill="#181615" />

        {/* Googly Eyes */}
        <circle cx={41} cy={47} r={19} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={45} cy={47} r={4} fill="#181615" />
        <circle cx={70} cy={49} r={14.5} fill="#ffffff" stroke="#181615" strokeWidth={2.6} />
        <circle cx={67} cy={49} r={3.5} fill="#181615" />
      </g>
    </Sticker>
  );
}