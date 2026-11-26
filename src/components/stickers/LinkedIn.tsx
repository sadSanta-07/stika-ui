import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function LinkedIn({
  alt = "Pixel art blue LinkedIn badge icon",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={42} height={42} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Background - LinkedIn Blue */}
        <g fill="#2f78e1">
          <rect x={3} y={0} width={36} height={3} />
          <rect x={0} y={3} width={9} height={6} />
          <rect x={15} y={3} width={27} height={6} />
          <rect x={0} y={9} width={42} height={3} />
          <rect x={0} y={12} width={9} height={24} />
          <rect x={15} y={12} width={3} height={24} />
          <rect x={24} y={12} width={18} height={3} />
          <rect x={33} y={15} width={9} height={3} />
          <rect x={36} y={18} width={6} height={18} />
          <rect x={24} y={21} width={6} height={15} />
          <rect x={0} y={36} width={42} height={3} />
          <rect x={3} y={39} width={36} height={3} />
        </g>

        {/* Lettering - Crisp White */}
        <g fill="#f5f4f4">
          <rect x={9} y={3} width={6} height={6} />
          <rect x={9} y={12} width={6} height={24} />
          <rect x={18} y={12} width={6} height={3} />
          <rect x={18} y={15} width={15} height={3} />
          <rect x={18} y={18} width={18} height={3} />
          <rect x={18} y={21} width={6} height={15} />
          <rect x={30} y={21} width={6} height={15} />
        </g>
      </g>
    </Sticker>
  );
}
