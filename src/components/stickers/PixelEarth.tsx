import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function PixelEarth({
  alt = "Pixel art Earth globe with green continents and blue oceans",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={102} height={102} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Crisp Black Globe Outline */}
        <g fill="#0e1015">
          <rect x={39} y={0} width={24} height={3} />
          <rect x={33} y={3} width={6} height={3} />
          <rect x={63} y={3} width={6} height={3} />
          <rect x={27} y={6} width={6} height={3} />
          <rect x={69} y={6} width={6} height={3} />
          <rect x={21} y={9} width={6} height={3} />
          <rect x={75} y={9} width={6} height={3} />
          <rect x={18} y={12} width={3} height={3} />
          <rect x={81} y={12} width={3} height={3} />
          <rect x={15} y={15} width={3} height={3} />
          <rect x={84} y={15} width={3} height={3} />
          <rect x={12} y={18} width={3} height={3} />
          <rect x={87} y={18} width={3} height={3} />
          <rect x={9} y={21} width={3} height={6} />
          <rect x={90} y={21} width={3} height={6} />
          <rect x={6} y={27} width={3} height={6} />
          <rect x={93} y={27} width={3} height={6} />
          <rect x={3} y={33} width={3} height={6} />
          <rect x={96} y={33} width={3} height={6} />
          <rect x={0} y={39} width={3} height={24} />
          <rect x={99} y={39} width={3} height={24} />
          <rect x={3} y={63} width={3} height={6} />
          <rect x={96} y={63} width={3} height={6} />
          <rect x={6} y={69} width={3} height={6} />
          <rect x={93} y={69} width={3} height={6} />
          <rect x={9} y={75} width={3} height={6} />
          <rect x={90} y={75} width={3} height={6} />
          <rect x={12} y={81} width={3} height={3} />
          <rect x={87} y={81} width={3} height={3} />
          <rect x={15} y={84} width={3} height={3} />
          <rect x={84} y={84} width={3} height={3} />
          <rect x={18} y={87} width={3} height={3} />
          <rect x={81} y={87} width={3} height={3} />
          <rect x={21} y={90} width={6} height={3} />
          <rect x={75} y={90} width={6} height={3} />
          <rect x={27} y={93} width={6} height={3} />
          <rect x={69} y={93} width={6} height={3} />
          <rect x={33} y={96} width={6} height={3} />
          <rect x={63} y={96} width={6} height={3} />
          <rect x={39} y={99} width={24} height={3} />
        </g>

        {/* Continents - Bright Lime Green */}
        <g fill="#7fd648">
          <rect x={39} y={3} width={12} height={3} />
          <rect x={33} y={6} width={18} height={3} />
          <rect x={27} y={9} width={24} height={3} />
          <rect x={69} y={9} width={6} height={3} />
          <rect x={21} y={12} width={24} height={3} />
          <rect x={66} y={12} width={15} height={3} />
          <rect x={18} y={15} width={27} height={3} />
          <rect x={66} y={15} width={15} height={3} />
          <rect x={15} y={18} width={27} height={3} />
          <rect x={51} y={18} width={3} height={3} />
          <rect x={69} y={18} width={12} height={3} />
          <rect x={84} y={18} width={3} height={3} />
          <rect x={12} y={21} width={30} height={3} />
          <rect x={48} y={21} width={6} height={3} />
          <rect x={69} y={21} width={12} height={3} />
          <rect x={84} y={21} width={6} height={3} />
          <rect x={12} y={24} width={30} height={3} />
          <rect x={45} y={24} width={9} height={3} />
          <rect x={69} y={24} width={18} height={3} />
          <rect x={9} y={27} width={30} height={3} />
          <rect x={45} y={27} width={9} height={3} />
          <rect x={72} y={27} width={12} height={3} />
          <rect x={9} y={30} width={18} height={3} />
          <rect x={33} y={30} width={6} height={3} />
          <rect x={45} y={30} width={9} height={3} />
          <rect x={75} y={30} width={9} height={3} />
          <rect x={6} y={33} width={21} height={3} />
          <rect x={45} y={33} width={6} height={3} />
          <rect x={75} y={33} width={6} height={3} />
          <rect x={6} y={36} width={18} height={3} />
          <rect x={78} y={36} width={3} height={3} />
          <rect x={3} y={39} width={21} height={3} />
          <rect x={33} y={39} width={6} height={3} />
          <rect x={78} y={39} width={3} height={3} />
          <rect x={3} y={42} width={18} height={3} />
          <rect x={30} y={42} width={9} height={3} />
          <rect x={12} y={45} width={6} height={3} />
          <rect x={42} y={48} width={21} height={3} />
          <rect x={42} y={51} width={24} height={3} />
          <rect x={39} y={54} width={27} height={3} />
          <rect x={33} y={57} width={33} height={3} />
          <rect x={33} y={60} width={33} height={3} />
          <rect x={36} y={63} width={30} height={3} />
          <rect x={39} y={66} width={27} height={3} />
          <rect x={42} y={69} width={24} height={3} />
          <rect x={9} y={72} width={12} height={3} />
          <rect x={48} y={72} width={15} height={3} />
          <rect x={12} y={75} width={12} height={3} />
          <rect x={51} y={75} width={12} height={3} />
          <rect x={12} y={78} width={15} height={3} />
          <rect x={51} y={78} width={9} height={3} />
          <rect x={15} y={81} width={6} height={3} />
          <rect x={24} y={81} width={3} height={3} />
          <rect x={51} y={81} width={6} height={3} />
          <rect x={18} y={84} width={12} height={3} />
          <rect x={51} y={84} width={3} height={3} />
          <rect x={21} y={87} width={12} height={3} />
          <rect x={27} y={90} width={9} height={3} />
          <rect x={33} y={93} width={6} height={3} />
        </g>

        {/* Continents - Mid Forest Green Shading */}
        <g fill="#57b238">
          <rect x={81} y={15} width={3} height={3} />
          <rect x={81} y={18} width={3} height={3} />
          <rect x={81} y={21} width={3} height={3} />
          <rect x={87} y={24} width={3} height={3} />
          <rect x={84} y={27} width={9} height={3} />
          <rect x={84} y={30} width={9} height={3} />
          <rect x={81} y={33} width={15} height={3} />
          <rect x={81} y={36} width={15} height={3} />
          <rect x={81} y={39} width={18} height={3} />
          <rect x={81} y={42} width={18} height={3} />
          <rect x={81} y={45} width={18} height={3} />
          <rect x={84} y={48} width={15} height={3} />
          <rect x={87} y={51} width={12} height={3} />
          <rect x={93} y={54} width={6} height={3} />
          <rect x={66} y={57} width={3} height={3} />
          <rect x={66} y={60} width={6} height={3} />
          <rect x={66} y={63} width={9} height={3} />
          <rect x={66} y={66} width={12} height={3} />
          <rect x={66} y={69} width={12} height={3} />
          <rect x={63} y={72} width={15} height={3} />
          <rect x={63} y={75} width={12} height={3} />
          <rect x={60} y={78} width={12} height={3} />
          <rect x={57} y={81} width={12} height={3} />
          <rect x={54} y={84} width={12} height={3} />
          <rect x={54} y={87} width={9} height={3} />
          <rect x={60} y={90} width={9} height={3} />
          <rect x={60} y={93} width={9} height={3} />
          <rect x={60} y={96} width={3} height={3} />
        </g>

        {/* Ocean - Bright Cyan Rim Highlight */}
        <g fill="#5de2e7">
          <rect x={3} y={45} width={3} height={18} />
          <rect x={6} y={63} width={3} height={6} />
          <rect x={9} y={69} width={3} height={3} />
          <rect x={12} y={81} width={3} height={3} />
          <rect x={15} y={84} width={3} height={3} />
          <rect x={18} y={87} width={3} height={3} />
          <rect x={21} y={90} width={6} height={3} />
          <rect x={27} y={93} width={6} height={3} />
          <rect x={33} y={96} width={6} height={3} />
        </g>

        {/* Ocean - Vibrant Sky Blue */}
        <g fill="#4c8bf5">
          <rect x={51} y={3} width={12} height={3} />
          <rect x={51} y={6} width={18} height={3} />
          <rect x={51} y={9} width={18} height={3} />
          <rect x={45} y={12} width={21} height={3} />
          <rect x={45} y={15} width={21} height={3} />
          <rect x={42} y={18} width={9} height={3} />
          <rect x={54} y={18} width={15} height={3} />
          <rect x={42} y={21} width={6} height={3} />
          <rect x={54} y={21} width={15} height={3} />
          <rect x={42} y={24} width={3} height={3} />
          <rect x={54} y={24} width={15} height={3} />
          <rect x={39} y={27} width={6} height={3} />
          <rect x={54} y={27} width={18} height={3} />
          <rect x={27} y={30} width={6} height={3} />
          <rect x={39} y={30} width={6} height={3} />
          <rect x={54} y={30} width={21} height={3} />
          <rect x={27} y={33} width={15} height={3} />
          <rect x={51} y={33} width={24} height={3} />
          <rect x={24} y={36} width={54} height={3} />
          <rect x={24} y={39} width={9} height={3} />
          <rect x={39} y={39} width={39} height={3} />
          <rect x={21} y={42} width={9} height={3} />
          <rect x={39} y={42} width={42} height={3} />
          <rect x={3} y={45} width={9} height={3} />
          <rect x={18} y={45} width={63} height={3} />
          <rect x={6} y={48} width={36} height={3} />
          <rect x={63} y={48} width={18} height={3} />
          <rect x={6} y={51} width={36} height={3} />
          <rect x={66} y={51} width={12} height={3} />
          <rect x={6} y={54} width={33} height={3} />
          <rect x={66} y={54} width={9} height={3} />
          <rect x={6} y={57} width={27} height={3} />
          <rect x={6} y={60} width={27} height={3} />
          <rect x={9} y={63} width={27} height={3} />
          <rect x={9} y={66} width={30} height={3} />
          <rect x={12} y={69} width={30} height={3} />
          <rect x={21} y={72} width={27} height={3} />
          <rect x={24} y={75} width={27} height={3} />
          <rect x={27} y={78} width={24} height={3} />
          <rect x={27} y={81} width={24} height={3} />
          <rect x={30} y={84} width={21} height={3} />
          <rect x={33} y={87} width={21} height={3} />
          <rect x={36} y={90} width={18} height={3} />
          <rect x={39} y={93} width={15} height={3} />
          <rect x={39} y={96} width={15} height={3} />
        </g>

        {/* Ocean - Deep Navy Shadow */}
        <g fill="#334b9c">
          <rect x={81} y={48} width={3} height={3} />
          <rect x={78} y={51} width={9} height={3} />
          <rect x={75} y={54} width={18} height={3} />
          <rect x={69} y={57} width={30} height={3} />
          <rect x={72} y={60} width={27} height={3} />
          <rect x={75} y={63} width={21} height={3} />
          <rect x={78} y={66} width={18} height={3} />
          <rect x={78} y={69} width={18} height={3} />
          <rect x={78} y={72} width={15} height={3} />
          <rect x={75} y={75} width={18} height={3} />
          <rect x={72} y={78} width={18} height={3} />
          <rect x={69} y={81} width={18} height={3} />
          <rect x={66} y={84} width={18} height={3} />
          <rect x={63} y={87} width={18} height={3} />
          <rect x={54} y={90} width={6} height={3} />
          <rect x={69} y={90} width={6} height={3} />
          <rect x={54} y={93} width={6} height={3} />
          <rect x={54} y={96} width={6} height={3} />
        </g>
      </g>
    </Sticker>
  );
}