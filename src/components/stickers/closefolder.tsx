import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function CloseFolder({
  alt = "Pixel art yellow file folder with documents",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={87} height={75} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Folder Front - Warm Yellow */}
        <g fill="#f8c43a">
          <rect x={6} y={6} width={24} height={3} />
          <rect x={6} y={9} width={27} height={3} />
          <rect x={6} y={12} width={30} height={3} />
          <rect x={6} y={15} width={48} height={3} />
          <rect x={6} y={18} width={51} height={3} />
          <rect x={6} y={21} width={54} height={3} />
          <rect x={6} y={24} width={57} height={45} />
          <rect x={63} y={69} width={3} height={3} />
        </g>

        {/* Outline - Deep Black */}
        <g fill="#050402">
          <rect x={3} y={0} width={45} height={3} />
          <rect x={0} y={3} width={3} height={66} />
          <rect x={30} y={3} width={3} height={3} />
          <rect x={45} y={3} width={6} height={3} />
          <rect x={33} y={6} width={3} height={3} />
          <rect x={48} y={6} width={6} height={3} />
          <rect x={36} y={9} width={18} height={3} />
          <rect x={54} y={12} width={3} height={3} />
          <rect x={57} y={15} width={21} height={3} />
          <rect x={60} y={18} width={3} height={3} />
          <rect x={72} y={18} width={9} height={3} />
          <rect x={63} y={21} width={3} height={3} />
          <rect x={72} y={21} width={3} height={48} />
          <rect x={78} y={21} width={3} height={3} />
          <rect x={66} y={24} width={3} height={45} />
          <rect x={78} y={24} width={6} height={3} />
          <rect x={78} y={27} width={3} height={42} />
          <rect x={84} y={27} width={3} height={45} />
          <rect x={3} y={69} width={3} height={3} />
          <rect x={6} y={72} width={78} height={3} />
        </g>

        {/* Folder Edge Shadow - Amber Orange */}
        <g fill="#e78b34">
          <rect x={3} y={6} width={3} height={63} />
          <rect x={6} y={69} width={57} height={3} />
          <rect x={66} y={69} width={15} height={3} />
        </g>

        {/* Folder Rim Highlight - Pale Yellow */}
        <g fill="#fcf289">
          <rect x={3} y={3} width={27} height={3} />
          <rect x={30} y={6} width={3} height={3} />
          <rect x={33} y={9} width={3} height={3} />
          <rect x={36} y={12} width={18} height={3} />
          <rect x={54} y={15} width={3} height={3} />
          <rect x={57} y={18} width={3} height={3} />
          <rect x={60} y={21} width={3} height={3} />
          <rect x={63} y={24} width={3} height={45} />
        </g>

        {/* Tab & Side Shadow - Russet Brown */}
        <g fill="#ae5c27">
          <rect x={33} y={3} width={12} height={3} />
          <rect x={36} y={6} width={12} height={3} />
          <rect x={81} y={27} width={3} height={45} />
        </g>

        {/* Document Page - Pure White */}
        <g fill="#ffffff">
          <rect x={63} y={18} width={9} height={3} />
          <rect x={66} y={21} width={6} height={3} />
          <rect x={69} y={24} width={3} height={45} />
        </g>

        {/* Document Page - Warm Grey */}
        <g fill="#cac6be">
          <rect x={75} y={21} width={3} height={48} />
        </g>
      </g>
    </Sticker>
  );
}
