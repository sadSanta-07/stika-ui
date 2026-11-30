import { Sticker } from "@/components/sticker";

/**
 * 2. Classic Pixel Pointer Cursor (12x19 pixel grid @ 4x)
 */
export function PixelCursor({
  alt = "Classic pixel-art white arrow mouse pointer cursor",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={48} height={76} outline={outline} {...rest}>
      <g transform="scale(0.78)" shapeRendering="crispEdges">
        {/* Black Pixel Outline */}
        <g fill="#0a0a0e">
          <rect x={0} y={0} width={4} height={68} />
          <rect x={4} y={4} width={4} height={4} />
          <rect x={8} y={8} width={4} height={4} />
          <rect x={12} y={12} width={4} height={4} />
          <rect x={16} y={16} width={4} height={4} />
          <rect x={20} y={20} width={4} height={4} />
          <rect x={24} y={24} width={4} height={4} />
          <rect x={28} y={28} width={4} height={4} />
          <rect x={32} y={32} width={4} height={4} />
          <rect x={36} y={36} width={4} height={4} />
          <rect x={40} y={40} width={4} height={4} />
          <rect x={28} y={44} width={20} height={4} />
          <rect x={28} y={48} width={4} height={8} />
          <rect x={16} y={52} width={4} height={4} />
          <rect x={12} y={56} width={4} height={4} />
          <rect x={20} y={56} width={4} height={4} />
          <rect x={8} y={60} width={4} height={4} />
          <rect x={20} y={60} width={4} height={4} />
          <rect x={32} y={60} width={4} height={4} />
          <rect x={4} y={64} width={4} height={4} />
          <rect x={24} y={64} width={4} height={4} />
          <rect x={36} y={64} width={4} height={8} />
          <rect x={28} y={68} width={4} height={4} />
          <rect x={28} y={72} width={8} height={4} />
        </g>

        {/* Grey Inner Bevel Shadow */}
        <g fill="#cccccc">
          <rect x={4} y={8} width={4} height={56} />
          <rect x={28} y={40} width={16} height={4} />
          <rect x={8} y={56} width={4} height={4} />
          <rect x={12} y={52} width={4} height={4} />
          <rect x={20} y={52} width={4} height={4} />
          <rect x={24} y={56} width={4} height={8} />
          <rect x={28} y={64} width={8} height={4} />
        </g>

        {/* Crisp White Cursor Interior */}
        <g fill="#ffffff">
          <rect x={8} y={12} width={4} height={44} />
          <rect x={12} y={16} width={4} height={36} />
          <rect x={16} y={20} width={4} height={32} />
          <rect x={20} y={24} width={4} height={28} />
          <rect x={24} y={28} width={4} height={28} />
          <rect x={28} y={32} width={4} height={8} />
          <rect x={32} y={36} width={4} height={4} />
          <rect x={32} y={48} width={4} height={12} />
        </g>
      </g>
    </Sticker>
  );
}
