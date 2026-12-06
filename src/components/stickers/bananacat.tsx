import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

export type BananaCatProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

/**
 * Pixel-art Banana Cat sticker (58x120 crisp pixel grid)
 */
export function BananaCat({
  alt = "Pixel-art sad cat in a yellow banana costume",
  outline = 3,
  ...rest
}: BananaCatProps) {
  return (
    <Sticker alt={alt} width={58} height={120} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Floor Cast Shadow */}
        <g fill="#aaafcf">
          <rect x={10} y={108} width={4} height={2} />
          <rect x={30} y={108} width={2} height={12} />
          <rect x={42} y={108} width={4} height={2} />
          <rect x={4} y={110} width={8} height={8} />
          <rect x={24} y={110} width={6} height={10} />
          <rect x={44} y={110} width={10} height={8} />
          <rect x={0} y={112} width={4} height={4} />
          <rect x={54} y={112} width={4} height={4} />
          <rect x={22} y={114} width={2} height={6} />
          <rect x={12} y={116} width={10} height={2} />
          <rect x={32} y={116} width={2} height={4} />
          <rect x={42} y={116} width={2} height={4} />
          <rect x={14} y={118} width={8} height={2} />
          <rect x={34} y={118} width={8} height={2} />
          <rect x={44} y={118} width={2} height={2} />
        </g>

        {/* Banana Stem */}
        <g fill="#392621">
          <rect x={14} y={0} width={6} height={10} />
          <rect x={20} y={2} width={2} height={6} />
          <rect x={12} y={8} width={2} height={2} />
          <rect x={16} y={10} width={4} height={2} />
          <rect x={16} y={12} width={2} height={4} />
          <rect x={22} y={14} width={2} height={2} />
          <rect x={16} y={18} width={2} height={2} />
          <rect x={20} y={18} width={6} height={2} />
          <rect x={20} y={20} width={2} height={2} />
        </g>

        <g fill="#632a1a">
          <rect x={22} y={16} width={6} height={2} />
          <rect x={26} y={18} width={6} height={2} />
          <rect x={14} y={20} width={2} height={4} />
          <rect x={32} y={20} width={2} height={2} />
          <rect x={12} y={22} width={2} height={4} />
          <rect x={34} y={22} width={2} height={2} />
          <rect x={36} y={24} width={2} height={2} />
          <rect x={10} y={26} width={2} height={8} />
          <rect x={38} y={26} width={2} height={2} />
          <rect x={40} y={28} width={2} height={2} />
          <rect x={42} y={30} width={2} height={4} />
          <rect x={8} y={34} width={2} height={8} />
          <rect x={44} y={34} width={2} height={4} />
          <rect x={46} y={38} width={2} height={8} />
          <rect x={48} y={46} width={2} height={8} />
          <rect x={48} y={56} width={2} height={2} />
          <rect x={12} y={72} width={2} height={2} />
          <rect x={14} y={74} width={2} height={16} />
          <rect x={10} y={98} width={2} height={6} />
        </g>

        {/* Bright Yellow Banana Peel */}
        <g fill="#eac820">
          <rect x={26} y={20} width={4} height={18} />
          <rect x={24} y={22} width={2} height={16} />
          <rect x={30} y={22} width={2} height={4} />
          <rect x={22} y={24} width={2} height={14} />
          <rect x={32} y={24} width={2} height={2} />
          <rect x={12} y={26} width={2} height={14} />
          <rect x={20} y={26} width={2} height={12} />
          <rect x={34} y={26} width={2} height={16} />
          <rect x={14} y={28} width={2} height={10} />
          <rect x={30} y={28} width={2} height={12} />
          <rect x={36} y={28} width={2} height={18} />
          <rect x={16} y={30} width={2} height={8} />
          <rect x={32} y={30} width={2} height={10} />
          <rect x={38} y={30} width={2} height={4} />
          <rect x={40} y={32} width={2} height={4} />
          <rect x={10} y={34} width={2} height={4} />
          <rect x={18} y={34} width={2} height={4} />
          <rect x={38} y={36} width={2} height={12} />
          <rect x={42} y={36} width={2} height={4} />
          <rect x={40} y={40} width={2} height={12} />
          <rect x={44} y={44} width={2} height={2} />
          <rect x={42} y={46} width={2} height={42} />
          <rect x={44} y={50} width={2} height={34} />
          <rect x={46} y={52} width={2} height={28} />
          <rect x={40} y={60} width={2} height={2} />
          <rect x={40} y={66} width={2} height={8} />
          <rect x={38} y={68} width={2} height={4} />
          <rect x={36} y={70} width={2} height={6} />
          <rect x={32} y={72} width={4} height={8} />
          <rect x={30} y={74} width={2} height={14} />
          <rect x={16} y={76} width={4} height={12} />
          <rect x={26} y={76} width={4} height={20} />
          <rect x={24} y={80} width={2} height={16} />
          <rect x={32} y={80} width={2} height={6} />
          <rect x={20} y={82} width={2} height={6} />
          <rect x={40} y={82} width={2} height={8} />
          <rect x={22} y={86} width={2} height={6} />
          <rect x={16} y={88} width={2} height={4} />
          <rect x={38} y={88} width={2} height={4} />
          <rect x={36} y={90} width={2} height={4} />
          <rect x={34} y={92} width={2} height={4} />
          <rect x={32} y={94} width={2} height={2} />
          <rect x={26} y={104} width={4} height={2} />
        </g>

        {/* Banana Mid-Tone Gold */}
        <g fill="#cf8b10">
          <rect x={30} y={20} width={2} height={2} />
          <rect x={32} y={22} width={2} height={2} />
          <rect x={34} y={24} width={2} height={2} />
          <rect x={36} y={26} width={2} height={2} />
          <rect x={38} y={28} width={2} height={2} />
          <rect x={40} y={30} width={2} height={2} />
          <rect x={42} y={34} width={2} height={2} />
          <rect x={10} y={38} width={2} height={6} />
          <rect x={14} y={38} width={16} height={2} />
          <rect x={44} y={38} width={2} height={6} />
          <rect x={12} y={40} width={2} height={2} />
          <rect x={30} y={40} width={4} height={2} />
          <rect x={34} y={42} width={2} height={2} />
          <rect x={36} y={46} width={2} height={2} />
          <rect x={46} y={46} width={2} height={6} />
          <rect x={38} y={48} width={2} height={2} />
          <rect x={40} y={52} width={2} height={2} />
          <rect x={40} y={62} width={2} height={4} />
          <rect x={38} y={64} width={2} height={4} />
          <rect x={36} y={66} width={2} height={4} />
          <rect x={34} y={68} width={2} height={4} />
          <rect x={32} y={70} width={2} height={2} />
          <rect x={26} y={72} width={6} height={2} />
          <rect x={38} y={72} width={2} height={8} />
          <rect x={16} y={74} width={6} height={2} />
          <rect x={24} y={74} width={6} height={2} />
          <rect x={40} y={74} width={2} height={8} />
          <rect x={20} y={76} width={2} height={6} />
          <rect x={24} y={76} width={2} height={4} />
          <rect x={36} y={76} width={2} height={10} />
          <rect x={34} y={80} width={2} height={8} />
          <rect x={46} y={80} width={2} height={6} />
          <rect x={44} y={84} width={2} height={6} />
          <rect x={32} y={86} width={2} height={4} />
          <rect x={30} y={88} width={2} height={6} />
          <rect x={42} y={88} width={2} height={2} />
          <rect x={40} y={90} width={2} height={4} />
          <rect x={32} y={92} width={2} height={2} />
          <rect x={38} y={92} width={2} height={4} />
          <rect x={36} y={94} width={2} height={2} />
          <rect x={28} y={96} width={8} height={2} />
          <rect x={28} y={98} width={2} height={2} />
        </g>

        {/* Banana Deep Shading */}
        <g fill="#be681b">
          <rect x={22} y={20} width={4} height={2} />
          <rect x={20} y={22} width={4} height={2} />
          <rect x={14} y={24} width={2} height={4} />
          <rect x={20} y={24} width={2} height={2} />
          <rect x={18} y={26} width={2} height={8} />
          <rect x={30} y={26} width={2} height={2} />
          <rect x={32} y={28} width={2} height={2} />
          <rect x={38} y={34} width={2} height={2} />
          <rect x={42} y={42} width={2} height={4} />
          <rect x={44} y={46} width={2} height={4} />
          <rect x={22} y={80} width={2} height={6} />
          <rect x={38} y={80} width={2} height={8} />
          <rect x={36} y={86} width={2} height={4} />
          <rect x={18} y={88} width={4} height={4} />
          <rect x={34} y={88} width={2} height={4} />
          <rect x={32} y={90} width={2} height={2} />
          <rect x={16} y={92} width={4} height={2} />
          <rect x={22} y={92} width={2} height={4} />
          <rect x={46} y={92} width={2} height={2} />
          <rect x={14} y={94} width={4} height={2} />
          <rect x={30} y={94} width={2} height={2} />
          <rect x={44} y={94} width={2} height={2} />
          <rect x={24} y={96} width={4} height={2} />
          <rect x={36} y={96} width={2} height={6} />
          <rect x={40} y={96} width={4} height={2} />
          <rect x={12} y={98} width={2} height={6} />
          <rect x={26} y={98} width={2} height={6} />
          <rect x={30} y={98} width={6} height={4} />
          <rect x={38} y={98} width={2} height={2} />
          <rect x={14} y={100} width={2} height={2} />
          <rect x={28} y={100} width={2} height={4} />
          <rect x={24} y={102} width={2} height={6} />
          <rect x={30} y={102} width={2} height={2} />
          <rect x={34} y={102} width={2} height={2} />
          <rect x={14} y={104} width={6} height={2} />
          <rect x={20} y={106} width={4} height={2} />
        </g>

        <g fill="#7e3710">
          <rect x={16} y={22} width={4} height={4} />
          <rect x={16} y={26} width={2} height={4} />
          <rect x={32} y={26} width={2} height={2} />
          <rect x={40} y={36} width={2} height={4} />
          <rect x={42} y={40} width={2} height={2} />
          <rect x={22} y={74} width={2} height={6} />
          <rect x={42} y={90} width={4} height={4} />
          <rect x={40} y={94} width={4} height={2} />
          <rect x={38} y={96} width={2} height={2} />
          <rect x={24} y={100} width={2} height={2} />
          <rect x={38} y={100} width={2} height={2} />
          <rect x={22} y={102} width={2} height={2} />
          <rect x={32} y={102} width={2} height={4} />
          <rect x={30} y={104} width={2} height={2} />
          <rect x={16} y={106} width={4} height={2} />
          <rect x={26} y={106} width={4} height={2} />
        </g>

        {/* Bottom Rosette */}
        <g fill="#392621">
          <rect x={20} y={92} width={2} height={6} />
          <rect x={18} y={94} width={2} height={8} />
          <rect x={16} y={96} width={2} height={2} />
          <rect x={22} y={96} width={2} height={4} />
          <rect x={24} y={98} width={2} height={2} />
          <rect x={20} y={100} width={2} height={2} />
        </g>
        <g fill="#4e1816">
          <rect x={8} y={42} width={2} height={4} />
          <rect x={48} y={54} width={2} height={2} />
          <rect x={48} y={58} width={2} height={26} />
          <rect x={14} y={90} width={2} height={4} />
          <rect x={12} y={94} width={2} height={4} />
          <rect x={46} y={94} width={2} height={2} />
          <rect x={12} y={104} width={2} height={2} />
          <rect x={14} y={106} width={2} height={2} />
          <rect x={16} y={108} width={8} height={2} />
        </g>

        {/* Cat Hood Outline */}
        <g fill="#4b382a">
          <rect x={6} y={46} width={2} height={6} />
          <rect x={4} y={52} width={2} height={12} />
          <rect x={40} y={54} width={2} height={6} />
          <rect x={10} y={56} width={2} height={4} />
          <rect x={30} y={56} width={2} height={4} />
          <rect x={12} y={58} width={2} height={2} />
          <rect x={28} y={58} width={2} height={2} />
          <rect x={32} y={60} width={2} height={2} />
          <rect x={38} y={60} width={2} height={4} />
          <rect x={6} y={64} width={2} height={2} />
          <rect x={36} y={64} width={2} height={2} />
          <rect x={8} y={66} width={2} height={4} />
          <rect x={34} y={66} width={2} height={2} />
          <rect x={32} y={68} width={2} height={2} />
          <rect x={10} y={70} width={2} height={2} />
          <rect x={26} y={70} width={6} height={2} />
          <rect x={18} y={72} width={8} height={2} />
          <rect x={12} y={84} width={2} height={2} />
          <rect x={48} y={84} width={4} height={2} />
          <rect x={10} y={86} width={2} height={2} />
          <rect x={52} y={86} width={4} height={2} />
          <rect x={8} y={88} width={2} height={2} />
          <rect x={56} y={88} width={2} height={10} />
          <rect x={10} y={92} width={4} height={2} />
          <rect x={48} y={92} width={2} height={2} />
          <rect x={50} y={94} width={2} height={2} />
          <rect x={52} y={96} width={4} height={2} />
          <rect x={40} y={102} width={2} height={8} />
          <rect x={14} y={108} width={2} height={2} />
          <rect x={32} y={108} width={2} height={8} />
          <rect x={22} y={110} width={2} height={4} />
          <rect x={42} y={110} width={2} height={2} />
        </g>

        {/* Cat Fur, Arms & Feet */}
        <g fill="#907053">
          <rect x={18} y={40} width={8} height={8} />
          <rect x={14} y={44} width={2} height={12} />
          <rect x={30} y={44} width={2} height={10} />
          <rect x={12} y={46} width={2} height={8} />
          <rect x={28} y={46} width={2} height={8} />
          <rect x={32} y={46} width={2} height={8} />
          <rect x={10} y={48} width={2} height={6} />
          <rect x={18} y={48} width={6} height={2} />
          <rect x={26} y={48} width={2} height={2} />
          <rect x={34} y={50} width={2} height={4} />
          <rect x={38} y={50} width={2} height={10} />
          <rect x={6} y={52} width={4} height={2} />
          <rect x={26} y={52} width={2} height={2} />
          <rect x={36} y={52} width={2} height={12} />
          <rect x={6} y={54} width={2} height={10} />
          <rect x={18} y={62} width={8} height={2} />
          <rect x={16} y={64} width={8} height={2} />
          <rect x={32} y={64} width={4} height={2} />
          <rect x={28} y={66} width={6} height={2} />
          <rect x={14} y={68} width={4} height={4} />
          <rect x={22} y={68} width={10} height={2} />
          <rect x={24} y={70} width={2} height={2} />
          <rect x={12} y={86} width={2} height={6} />
          <rect x={46} y={86} width={6} height={6} />
          <rect x={10} y={88} width={2} height={4} />
          <rect x={52} y={88} width={4} height={4} />
          <rect x={8} y={90} width={2} height={4} />
          <rect x={6} y={92} width={2} height={2} />
          <rect x={50} y={92} width={2} height={2} />
          <rect x={54} y={92} width={2} height={4} />
          <rect x={36} y={102} width={4} height={12} />
          <rect x={34} y={104} width={2} height={12} />
          <rect x={14} y={110} width={8} height={2} />
          <rect x={40} y={110} width={2} height={6} />
          <rect x={14} y={112} width={2} height={2} />
          <rect x={18} y={112} width={4} height={2} />
          <rect x={36} y={114} width={2} height={2} />
        </g>

        {/* Cat Tabby Stripes & Nose */}
        <g fill="#78564b">
          <rect x={14} y={40} width={4} height={4} />
          <rect x={26} y={40} width={4} height={6} />
          <rect x={12} y={42} width={2} height={4} />
          <rect x={30} y={42} width={4} height={2} />
          <rect x={10} y={44} width={2} height={4} />
          <rect x={16} y={44} width={2} height={8} />
          <rect x={32} y={44} width={4} height={2} />
          <rect x={8} y={46} width={2} height={6} />
          <rect x={26} y={46} width={2} height={2} />
          <rect x={34} y={46} width={2} height={4} />
          <rect x={24} y={48} width={2} height={4} />
          <rect x={36} y={48} width={2} height={4} />
          <rect x={16} y={66} width={8} height={2} />
          <rect x={18} y={68} width={4} height={4} />
          <rect x={22} y={70} width={2} height={2} />
          <rect x={52} y={92} width={2} height={4} />
          <rect x={16} y={112} width={2} height={2} />
          <rect x={38} y={114} width={2} height={2} />
        </g>

        {/* Cat Muzzle & Cheeks */}
        <g fill="#c1b9b7">
          <rect x={18} y={50} width={6} height={12} />
          <rect x={16} y={52} width={2} height={4} />
          <rect x={8} y={54} width={6} height={2} />
          <rect x={28} y={54} width={6} height={2} />
          <rect x={26} y={56} width={2} height={2} />
          <rect x={8} y={60} width={2} height={2} />
          <rect x={14} y={60} width={2} height={4} />
          <rect x={24} y={60} width={4} height={2} />
          <rect x={12} y={62} width={2} height={2} />
          <rect x={26} y={62} width={2} height={6} />
          <rect x={24} y={64} width={2} height={4} />
          <rect x={28} y={64} width={2} height={2} />
        </g>

        <g fill="#a99fa0">
          <rect x={26} y={50} width={2} height={2} />
          <rect x={24} y={52} width={2} height={8} />
          <rect x={26} y={54} width={2} height={2} />
          <rect x={34} y={54} width={2} height={2} />
          <rect x={14} y={56} width={4} height={2} />
          <rect x={16} y={58} width={2} height={6} />
          <rect x={34} y={60} width={2} height={4} />
          <rect x={8} y={62} width={4} height={4} />
          <rect x={28} y={62} width={6} height={2} />
          <rect x={12} y={64} width={4} height={4} />
          <rect x={30} y={64} width={2} height={2} />
          <rect x={10} y={66} width={2} height={4} />
          <rect x={12} y={68} width={2} height={2} />
        </g>

        {/* Eyes, Glints & Dark Pixel Outline */}
        <g fill="#221c1c">
          <rect x={10} y={2} width={4} height={4} />
          <rect x={12} y={6} width={2} height={2} />
          <rect x={20} y={8} width={2} height={10} />
          <rect x={12} y={10} width={4} height={2} />
          <rect x={14} y={12} width={2} height={4} />
          <rect x={18} y={12} width={2} height={10} />
          <rect x={22} y={12} width={2} height={2} />
          <rect x={16} y={16} width={2} height={2} />
          <rect x={16} y={20} width={2} height={2} />
          <rect x={8} y={56} width={2} height={4} />
          <rect x={32} y={56} width={4} height={4} />
          <rect x={26} y={58} width={2} height={2} />
          <rect x={10} y={60} width={4} height={2} />
          <rect x={28} y={60} width={4} height={2} />
          <rect x={12} y={70} width={2} height={2} />
          <rect x={14} y={72} width={4} height={2} />
          <rect x={6} y={90} width={2} height={2} />
          <rect x={4} y={92} width={2} height={4} />
          <rect x={6} y={94} width={4} height={2} />
          <rect x={14} y={96} width={2} height={4} />
          <rect x={44} y={96} width={2} height={2} />
          <rect x={16} y={98} width={2} height={6} />
          <rect x={20} y={98} width={2} height={2} />
          <rect x={40} y={98} width={4} height={2} />
          <rect x={22} y={100} width={2} height={2} />
          <rect x={40} y={100} width={2} height={2} />
          <rect x={14} y={102} width={2} height={2} />
          <rect x={18} y={102} width={4} height={2} />
          <rect x={20} y={104} width={4} height={2} />
          <rect x={30} y={106} width={4} height={2} />
          <rect x={24} y={108} width={6} height={2} />
          <rect x={12} y={110} width={2} height={6} />
          <rect x={42} y={112} width={2} height={4} />
          <rect x={14} y={114} width={8} height={2} />
          <rect x={34} y={116} width={8} height={2} />
        </g>

        <g fill="#eee4e3">
          <rect x={12} y={56} width={2} height={2} />
          <rect x={28} y={56} width={2} height={2} />
        </g>
      </g>
    </Sticker>
  );
}