import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type LeopardProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

export function Leopard({
  alt = "Cartoon googly-eyed leopard sticker",
  outline = 3,
  ...rest
}: LeopardProps) {
  return (
    <Sticker alt={alt} width={120} height={170} outline={outline} {...rest}>
      <g>
        {/* Ground Shadow */}
        <ellipse cx={54} cy={162} rx={36} ry={4} fill="#e2e4e8" />

        {/* Curled Tail */}
        <path
          d="M72 138 C94 146, 108 134, 104 118 C101 110, 92 112, 92 120 C93 128, 84 134, 72 128 Z"
          fill="#f4c96b"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          d="M93 116 C97 111, 104 113, 104 121 C101 122, 95 121, 93 116 Z"
          fill="#181615"
        />

        {/* Ears */}
        <circle cx={33} cy={22} r={9} fill="#f4c96b" stroke="#181615" strokeWidth={2.5} />
        <circle cx={33} cy={22} r={4.5} fill="#d99b43" />
        <circle cx={75} cy={22} r={9} fill="#f4c96b" stroke="#181615" strokeWidth={2.5} />
        <circle cx={75} cy={22} r={4.5} fill="#d99b43" />

        {/* Body & Paws */}
        <path
          d="M36 76 C28 96, 28 134, 38 148 L36 160 L52 160 L54 150 L58 160 L74 160 L72 148 C82 134, 82 96, 74 76 Z"
          fill="#f4c96b"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Arms */}
        <path
          d="M35 82 C25 95, 24 114, 31 122 C35 124, 39 119, 38 112"
          fill="#f4c96b"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d="M75 82 C85 95, 86 114, 79 122 C75 124, 71 119, 72 112"
          fill="#f4c96b"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Spots */}
        <g fill="#422a14">
          <circle cx={45} cy={90} r={2} />
          <circle cx={63} cy={88} r={2.2} />
          <circle cx={53} cy={96} r={1.8} />
          <circle cx={41} cy={104} r={2.2} />
          <circle cx={67} cy={103} r={2} />
          <circle cx={54} cy={110} r={2.4} />
          <circle cx={44} cy={118} r={2} />
          <circle cx={64} cy={119} r={2.2} />
          <circle cx={52} cy={127} r={2} />
          <circle cx={42} cy={135} r={2} />
          <circle cx={65} cy={136} r={1.9} />
          <circle cx={88} cy={136} r={1.8} />
          <circle cx={96} cy={130} r={1.8} />
        </g>

        {/* Head & Cheek Tufts */}
        <path
          d="M27 36 L20 42 L26 46 L21 52 L31 55 C35 68, 73 68, 77 55 L87 52 L82 46 L88 42 L81 36 C81 20, 27 20, 27 36 Z"
          fill="#f4c96b"
          stroke="#181615"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {/* Muzzle & Nose */}
        <ellipse cx={54} cy={59} rx={13} ry={8} fill="#fae1a8" stroke="#181615" strokeWidth={2} />
        <path d="M49 56 L59 56 L54 61 Z" fill="#d97b66" stroke="#181615" strokeWidth={1.5} />
        <path d="M48 63 Q54 66 60 63" fill="none" stroke="#181615" strokeWidth={1.8} strokeLinecap="round" />

        {/* Asymmetric Googly Eyes */}
        <circle cx={42} cy={41} r={16.5} fill="#ffffff" stroke="#181615" strokeWidth={2.5} />
        <circle cx={45} cy={41} r={3.5} fill="#181615" />
        <circle cx={68} cy={42} r={12.5} fill="#ffffff" stroke="#181615" strokeWidth={2.5} />
        <circle cx={66} cy={42} r={3} fill="#181615" />
      </g>
    </Sticker>
  );
}