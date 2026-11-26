import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function LocationPin({
  alt = "Pixel art red map location pin icon",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={39} height={51} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Pin Body - Bright Red */}
        <g fill="#e61a19">
          <rect x={15} y={3} width={9} height={3} />
          <rect x={9} y={6} width={21} height={3} />
          <rect x={6} y={9} width={9} height={3} />
          <rect x={24} y={9} width={9} height={3} />
          <rect x={6} y={12} width={6} height={3} />
          <rect x={27} y={12} width={6} height={3} />
          <rect x={3} y={15} width={6} height={9} />
          <rect x={30} y={15} width={6} height={9} />
          <rect x={6} y={24} width={6} height={3} />
          <rect x={27} y={24} width={6} height={3} />
          <rect x={6} y={27} width={9} height={3} />
          <rect x={24} y={27} width={9} height={3} />
          <rect x={9} y={30} width={21} height={3} />
          <rect x={12} y={33} width={15} height={6} />
          <rect x={15} y={39} width={9} height={3} />
          <rect x={18} y={42} width={3} height={6} />
        </g>

        {/* Outline - Pure Black */}
        <g fill="#000000">
          <rect x={15} y={0} width={9} height={3} />
          <rect x={9} y={3} width={6} height={3} />
          <rect x={24} y={3} width={6} height={3} />
          <rect x={6} y={6} width={3} height={3} />
          <rect x={30} y={6} width={3} height={3} />
          <rect x={3} y={9} width={3} height={6} />
          <rect x={15} y={9} width={9} height={3} />
          <rect x={33} y={9} width={3} height={6} />
          <rect x={12} y={12} width={3} height={3} />
          <rect x={24} y={12} width={3} height={3} />
          <rect x={0} y={15} width={3} height={9} />
          <rect x={9} y={15} width={3} height={9} />
          <rect x={27} y={15} width={3} height={9} />
          <rect x={36} y={15} width={3} height={9} />
          <rect x={3} y={24} width={3} height={6} />
          <rect x={12} y={24} width={3} height={3} />
          <rect x={24} y={24} width={3} height={3} />
          <rect x={33} y={24} width={3} height={6} />
          <rect x={15} y={27} width={9} height={3} />
          <rect x={6} y={30} width={3} height={3} />
          <rect x={30} y={30} width={3} height={3} />
          <rect x={9} y={33} width={3} height={6} />
          <rect x={27} y={33} width={3} height={6} />
          <rect x={12} y={39} width={3} height={3} />
          <rect x={24} y={39} width={3} height={3} />
          <rect x={15} y={42} width={3} height={6} />
          <rect x={21} y={42} width={3} height={6} />
          <rect x={18} y={48} width={3} height={3} />
        </g>

        {/* Center Cutout - White */}
        <g fill="#f5f5f5">
          <rect x={15} y={12} width={9} height={3} />
          <rect x={12} y={15} width={15} height={9} />
          <rect x={15} y={24} width={9} height={3} />
        </g>
      </g>
    </Sticker>
  );
}
