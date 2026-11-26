import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function PointerHand({
  alt = "Pixel art white gloved hand pointing upward",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={60} height={99} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Glove - Bright White */}
        <g fill="#f4f4f2">
          <rect x={6} y={3} width={9} height={3} />
          <rect x={3} y={6} width={15} height={3} />
          <rect x={6} y={9} width={12} height={3} />
          <rect x={6} y={12} width={15} height={9} />
          <rect x={9} y={21} width={15} height={6} />
          <rect x={12} y={27} width={12} height={9} />
          <rect x={30} y={33} width={9} height={3} />
          <rect x={45} y={33} width={9} height={3} />
          <rect x={15} y={36} width={9} height={12} />
          <rect x={30} y={36} width={12} height={9} />
          <rect x={48} y={36} width={9} height={12} />
          <rect x={33} y={45} width={9} height={3} />
          <rect x={15} y={48} width={3} height={3} />
          <rect x={39} y={48} width={3} height={3} />
          <rect x={18} y={51} width={15} height={3} />
          <rect x={15} y={54} width={24} height={3} />
          <rect x={12} y={57} width={6} height={3} />
          <rect x={24} y={57} width={18} height={3} />
          <rect x={45} y={57} width={6} height={3} />
          <rect x={9} y={60} width={9} height={3} />
          <rect x={27} y={60} width={12} height={3} />
          <rect x={45} y={60} width={9} height={6} />
          <rect x={12} y={63} width={9} height={3} />
          <rect x={12} y={66} width={12} height={3} />
          <rect x={42} y={66} width={12} height={3} />
          <rect x={12} y={69} width={15} height={3} />
          <rect x={42} y={69} width={9} height={3} />
          <rect x={15} y={72} width={33} height={3} />
          <rect x={18} y={75} width={30} height={3} />
          <rect x={21} y={78} width={9} height={3} />
          <rect x={39} y={84} width={9} height={3} />
          <rect x={24} y={87} width={12} height={3} />
          <rect x={39} y={87} width={12} height={3} />
          <rect x={39} y={90} width={9} height={3} />
          <rect x={36} y={93} width={6} height={3} />
        </g>

        {/* Glove - Light Grey Shading */}
        <g fill="#cdcfc9">
          <rect x={3} y={9} width={3} height={12} />
          <rect x={6} y={21} width={3} height={6} />
          <rect x={6} y={27} width={6} height={3} />
          <rect x={9} y={30} width={3} height={6} />
          <rect x={27} y={33} width={3} height={12} />
          <rect x={42} y={33} width={3} height={3} />
          <rect x={9} y={36} width={6} height={3} />
          <rect x={45} y={36} width={3} height={12} />
          <rect x={12} y={39} width={3} height={15} />
          <rect x={27} y={45} width={6} height={3} />
          <rect x={33} y={48} width={6} height={3} />
          <rect x={45} y={48} width={12} height={6} />
          <rect x={39} y={51} width={3} height={3} />
          <rect x={42} y={54} width={3} height={3} />
          <rect x={18} y={57} width={6} height={3} />
          <rect x={18} y={60} width={3} height={3} />
          <rect x={24} y={60} width={3} height={3} />
          <rect x={39} y={60} width={3} height={3} />
          <rect x={9} y={63} width={3} height={9} />
          <rect x={21} y={63} width={3} height={3} />
          <rect x={27} y={63} width={15} height={3} />
          <rect x={24} y={66} width={3} height={3} />
          <rect x={27} y={69} width={15} height={3} />
          <rect x={51} y={69} width={3} height={3} />
          <rect x={9} y={72} width={6} height={3} />
          <rect x={48} y={72} width={3} height={6} />
          <rect x={12} y={75} width={6} height={3} />
          <rect x={15} y={78} width={6} height={3} />
          <rect x={30} y={78} width={18} height={3} />
          <rect x={18} y={81} width={21} height={3} />
          <rect x={30} y={84} width={9} height={3} />
          <rect x={18} y={87} width={3} height={3} />
          <rect x={15} y={90} width={9} height={3} />
          <rect x={36} y={90} width={3} height={3} />
          <rect x={21} y={93} width={15} height={3} />
        </g>

        {/* Outline - Dark Charcoal */}
        <g fill="#231e20">
          <rect x={6} y={0} width={9} height={3} />
          <rect x={3} y={3} width={3} height={3} />
          <rect x={15} y={3} width={3} height={3} />
          <rect x={0} y={6} width={3} height={15} />
          <rect x={18} y={6} width={3} height={6} />
          <rect x={21} y={12} width={3} height={9} />
          <rect x={3} y={21} width={3} height={9} />
          <rect x={24} y={21} width={3} height={9} />
          <rect x={6} y={30} width={3} height={9} />
          <rect x={27} y={30} width={12} height={3} />
          <rect x={42} y={30} width={12} height={3} />
          <rect x={39} y={33} width={3} height={3} />
          <rect x={54} y={33} width={3} height={3} />
          <rect x={57} y={36} width={3} height={18} />
          <rect x={9} y={39} width={3} height={21} />
          <rect x={54} y={54} width={3} height={3} />
          <rect x={51} y={57} width={3} height={3} />
          <rect x={6} y={60} width={3} height={15} />
          <rect x={54} y={60} width={3} height={12} />
          <rect x={51} y={72} width={3} height={6} />
          <rect x={9} y={75} width={3} height={3} />
          <rect x={12} y={78} width={3} height={3} />
          <rect x={48} y={78} width={3} height={3} />
          <rect x={15} y={81} width={3} height={3} />
          <rect x={45} y={81} width={3} height={3} />
          <rect x={18} y={84} width={3} height={3} />
          <rect x={48} y={84} width={3} height={3} />
          <rect x={15} y={87} width={3} height={3} />
          <rect x={51} y={87} width={3} height={3} />
          <rect x={12} y={90} width={3} height={3} />
          <rect x={48} y={90} width={3} height={3} />
          <rect x={15} y={93} width={6} height={3} />
          <rect x={42} y={93} width={6} height={3} />
          <rect x={21} y={96} width={21} height={3} />
        </g>

        {/* Finger Creases - Mid Grey */}
        <g fill="#797a78">
          <rect x={24} y={30} width={3} height={18} />
          <rect x={42} y={36} width={3} height={18} />
          <rect x={18} y={48} width={15} height={3} />
          <rect x={15} y={51} width={3} height={3} />
          <rect x={33} y={51} width={6} height={3} />
          <rect x={12} y={54} width={3} height={3} />
          <rect x={39} y={54} width={3} height={3} />
          <rect x={45} y={54} width={9} height={3} />
          <rect x={42} y={57} width={3} height={9} />
          <rect x={21} y={60} width={3} height={3} />
          <rect x={24} y={63} width={3} height={3} />
          <rect x={27} y={66} width={15} height={3} />
          <rect x={39} y={81} width={6} height={3} />
          <rect x={21} y={84} width={9} height={3} />
          <rect x={21} y={87} width={3} height={3} />
          <rect x={36} y={87} width={3} height={3} />
          <rect x={24} y={90} width={12} height={3} />
        </g>
      </g>
    </Sticker>
  );
}
