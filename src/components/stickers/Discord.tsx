import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function Discord({
  alt = "Pixel art blurple Discord mascot icon",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={132} height={96} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Body - Discord Blurple */}
        <g fill="#5f60b8">
          <rect x={33} y={3} width={12} height={3} />
          <rect x={87} y={3} width={12} height={3} />
          <rect x={27} y={6} width={18} height={3} />
          <rect x={87} y={6} width={18} height={3} />
          <rect x={21} y={9} width={18} height={3} />
          <rect x={48} y={9} width={36} height={3} />
          <rect x={93} y={9} width={18} height={3} />
          <rect x={18} y={12} width={15} height={3} />
          <rect x={42} y={12} width={48} height={3} />
          <rect x={99} y={12} width={15} height={3} />
          <rect x={18} y={15} width={12} height={3} />
          <rect x={33} y={15} width={66} height={3} />
          <rect x={102} y={15} width={12} height={3} />
          <rect x={15} y={18} width={99} height={3} />
          <rect x={15} y={21} width={102} height={3} />
          <rect x={12} y={24} width={105} height={6} />
          <rect x={12} y={30} width={108} height={3} />
          <rect x={9} y={33} width={111} height={6} />
          <rect x={9} y={39} width={30} height={3} />
          <rect x={51} y={39} width={30} height={3} />
          <rect x={93} y={39} width={27} height={3} />
          <rect x={9} y={42} width={27} height={3} />
          <rect x={54} y={42} width={24} height={3} />
          <rect x={96} y={42} width={27} height={3} />
          <rect x={6} y={45} width={27} height={12} />
          <rect x={57} y={45} width={18} height={12} />
          <rect x={99} y={45} width={24} height={12} />
          <rect x={6} y={57} width={30} height={3} />
          <rect x={54} y={57} width={24} height={3} />
          <rect x={96} y={57} width={27} height={3} />
          <rect x={3} y={60} width={36} height={3} />
          <rect x={51} y={60} width={30} height={3} />
          <rect x={93} y={60} width={30} height={3} />
          <rect x={3} y={63} width={120} height={6} />
          <rect x={3} y={69} width={18} height={3} />
          <rect x={24} y={69} width={84} height={3} />
          <rect x={111} y={69} width={12} height={3} />
          <rect x={3} y={72} width={21} height={3} />
          <rect x={30} y={72} width={72} height={3} />
          <rect x={108} y={72} width={15} height={3} />
          <rect x={6} y={75} width={18} height={3} />
          <rect x={39} y={75} width={54} height={3} />
          <rect x={105} y={75} width={15} height={3} />
          <rect x={9} y={78} width={21} height={3} />
          <rect x={51} y={78} width={30} height={3} />
          <rect x={102} y={78} width={15} height={3} />
          <rect x={9} y={81} width={27} height={3} />
          <rect x={93} y={81} width={3} height={3} />
          <rect x={99} y={81} width={15} height={3} />
          <rect x={18} y={84} width={24} height={3} />
          <rect x={90} y={84} width={18} height={3} />
          <rect x={24} y={87} width={12} height={3} />
          <rect x={90} y={87} width={12} height={3} />
        </g>

        {/* Outline & Eye Borders - Charcoal Black */}
        <g fill="#252526">
          <rect x={30} y={0} width={18} height={3} />
          <rect x={84} y={0} width={18} height={3} />
          <rect x={24} y={3} width={9} height={3} />
          <rect x={45} y={3} width={6} height={3} />
          <rect x={81} y={3} width={6} height={3} />
          <rect x={99} y={3} width={9} height={3} />
          <rect x={18} y={6} width={9} height={3} />
          <rect x={45} y={6} width={42} height={3} />
          <rect x={105} y={6} width={9} height={3} />
          <rect x={15} y={9} width={6} height={3} />
          <rect x={39} y={9} width={9} height={3} />
          <rect x={84} y={9} width={9} height={3} />
          <rect x={111} y={9} width={6} height={3} />
          <rect x={15} y={12} width={3} height={3} />
          <rect x={33} y={12} width={6} height={3} />
          <rect x={93} y={12} width={6} height={3} />
          <rect x={114} y={12} width={3} height={3} />
          <rect x={12} y={15} width={6} height={3} />
          <rect x={30} y={15} width={3} height={3} />
          <rect x={99} y={15} width={3} height={3} />
          <rect x={114} y={15} width={6} height={3} />
          <rect x={12} y={18} width={3} height={3} />
          <rect x={117} y={18} width={3} height={3} />
          <rect x={9} y={21} width={6} height={3} />
          <rect x={117} y={21} width={6} height={3} />
          <rect x={9} y={24} width={3} height={6} />
          <rect x={120} y={24} width={3} height={6} />
          <rect x={6} y={30} width={6} height={3} />
          <rect x={120} y={30} width={6} height={3} />
          <rect x={6} y={33} width={3} height={9} />
          <rect x={123} y={33} width={3} height={9} />
          <rect x={39} y={39} width={12} height={3} />
          <rect x={81} y={39} width={12} height={3} />
          <rect x={3} y={42} width={6} height={3} />
          <rect x={36} y={42} width={18} height={3} />
          <rect x={78} y={42} width={18} height={3} />
          <rect x={123} y={42} width={6} height={3} />
          <rect x={3} y={45} width={3} height={12} />
          <rect x={33} y={45} width={9} height={3} />
          <rect x={48} y={45} width={9} height={3} />
          <rect x={75} y={45} width={9} height={3} />
          <rect x={90} y={45} width={9} height={3} />
          <rect x={126} y={45} width={3} height={12} />
          <rect x={33} y={48} width={6} height={9} />
          <rect x={51} y={48} width={6} height={9} />
          <rect x={75} y={48} width={6} height={9} />
          <rect x={93} y={48} width={6} height={9} />
          <rect x={0} y={57} width={6} height={3} />
          <rect x={36} y={57} width={6} height={3} />
          <rect x={48} y={57} width={6} height={3} />
          <rect x={78} y={57} width={6} height={3} />
          <rect x={90} y={57} width={6} height={3} />
          <rect x={126} y={57} width={6} height={3} />
          <rect x={0} y={60} width={3} height={18} />
          <rect x={39} y={60} width={12} height={3} />
          <rect x={81} y={60} width={12} height={3} />
          <rect x={129} y={60} width={3} height={18} />
          <rect x={24} y={72} width={3} height={3} />
          <rect x={105} y={72} width={3} height={3} />
          <rect x={27} y={75} width={6} height={3} />
          <rect x={99} y={75} width={6} height={3} />
          <rect x={0} y={78} width={6} height={3} />
          <rect x={33} y={78} width={12} height={3} />
          <rect x={87} y={78} width={12} height={3} />
          <rect x={126} y={78} width={6} height={3} />
          <rect x={3} y={81} width={6} height={3} />
          <rect x={39} y={81} width={54} height={3} />
          <rect x={123} y={81} width={6} height={3} />
          <rect x={6} y={84} width={9} height={3} />
          <rect x={45} y={84} width={3} height={3} />
          <rect x={84} y={84} width={3} height={3} />
          <rect x={117} y={84} width={9} height={3} />
          <rect x={12} y={87} width={9} height={3} />
          <rect x={42} y={87} width={6} height={3} />
          <rect x={84} y={87} width={6} height={3} />
          <rect x={111} y={87} width={9} height={3} />
          <rect x={18} y={90} width={12} height={3} />
          <rect x={39} y={90} width={6} height={3} />
          <rect x={87} y={90} width={6} height={3} />
          <rect x={102} y={90} width={12} height={3} />
          <rect x={27} y={93} width={15} height={3} />
          <rect x={90} y={93} width={15} height={3} />
        </g>

        {/* Shading - Deep Blurple */}
        <g fill="#44479a">
          <rect x={39} y={12} width={3} height={3} />
          <rect x={90} y={12} width={3} height={3} />
          <rect x={114} y={18} width={3} height={3} />
          <rect x={117} y={24} width={3} height={6} />
          <rect x={120} y={33} width={3} height={9} />
          <rect x={123} y={45} width={3} height={15} />
          <rect x={123} y={60} width={6} height={15} />
          <rect x={21} y={69} width={3} height={3} />
          <rect x={108} y={69} width={3} height={3} />
          <rect x={27} y={72} width={3} height={3} />
          <rect x={102} y={72} width={3} height={3} />
          <rect x={3} y={75} width={3} height={3} />
          <rect x={24} y={75} width={3} height={3} />
          <rect x={33} y={75} width={6} height={3} />
          <rect x={93} y={75} width={6} height={3} />
          <rect x={120} y={75} width={9} height={3} />
          <rect x={6} y={78} width={3} height={3} />
          <rect x={30} y={78} width={3} height={3} />
          <rect x={45} y={78} width={6} height={3} />
          <rect x={81} y={78} width={6} height={3} />
          <rect x={99} y={78} width={3} height={3} />
          <rect x={117} y={78} width={9} height={3} />
          <rect x={36} y={81} width={3} height={3} />
          <rect x={96} y={81} width={3} height={3} />
          <rect x={114} y={81} width={9} height={3} />
          <rect x={15} y={84} width={3} height={3} />
          <rect x={42} y={84} width={3} height={3} />
          <rect x={87} y={84} width={3} height={3} />
          <rect x={108} y={84} width={9} height={3} />
          <rect x={21} y={87} width={3} height={3} />
          <rect x={36} y={87} width={6} height={3} />
          <rect x={102} y={87} width={9} height={3} />
          <rect x={30} y={90} width={9} height={3} />
          <rect x={93} y={90} width={9} height={3} />
        </g>

        {/* Eyes - Crisp White */}
        <g fill="#f4f5f5">
          <rect x={42} y={45} width={6} height={3} />
          <rect x={84} y={45} width={6} height={3} />
          <rect x={39} y={48} width={12} height={9} />
          <rect x={81} y={48} width={12} height={9} />
          <rect x={42} y={57} width={6} height={3} />
          <rect x={84} y={57} width={6} height={3} />
        </g>
      </g>
    </Sticker>
  );
}
