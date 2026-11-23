import { Sticker } from "@/components/sticker";

/**
 * 4. Retro Pixel Golden Crown (18x14 pixel grid @ 5x)
 */
export function PixelCrown({
  alt = "Pixel-art golden yellow and orange three-point crown",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={90} height={70} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Black Pixel Outline */}
        <g fill="#0a0a0e">
          <rect x={5} y={0} width={5} height={5} />
          <rect x={40} y={0} width={10} height={5} />
          <rect x={80} y={0} width={5} height={5} />
          <rect x={0} y={5} width={5} height={45} />
          <rect x={10} y={5} width={5} height={10} />
          <rect x={35} y={5} width={5} height={10} />
          <rect x={50} y={5} width={5} height={10} />
          <rect x={75} y={5} width={5} height={10} />
          <rect x={85} y={5} width={5} height={45} />
          <rect x={15} y={15} width={5} height={10} />
          <rect x={30} y={15} width={5} height={10} />
          <rect x={55} y={15} width={5} height={10} />
          <rect x={70} y={15} width={5} height={10} />
          <rect x={20} y={25} width={10} height={5} />
          <rect x={60} y={25} width={10} height={5} />
          <rect x={5} y={50} width={5} height={5} />
          <rect x={80} y={50} width={5} height={5} />
          <rect x={0} y={55} width={5} height={10} />
          <rect x={85} y={55} width={5} height={10} />
          <rect x={5} y={65} width={80} height={5} />
        </g>

        {/* Warm Orange Left Half */}
        <g fill="#fe9505">
          <rect x={5} y={5} width={5} height={45} />
          <rect x={15} y={25} width={5} height={25} />
          <rect x={20} y={30} width={10} height={20} />
          <rect x={30} y={25} width={5} height={25} />
          <rect x={35} y={15} width={5} height={35} />
          <rect x={5} y={55} width={5} height={10} />
          <rect x={15} y={55} width={25} height={10} />
        </g>

        {/* Bright Gold Right Half + Left Vertical Shine */}
        <g fill="#fce500">
          <rect x={40} y={5} width={10} height={45} />
          <rect x={10} y={15} width={5} height={35} />
          <rect x={50} y={15} width={5} height={35} />
          <rect x={75} y={15} width={10} height={35} />
          <rect x={80} y={5} width={5} height={10} />
          <rect x={65} y={25} width={10} height={25} />
          <rect x={10} y={55} width={5} height={10} />
          <rect x={40} y={55} width={15} height={10} />
          <rect x={65} y={55} width={20} height={10} />
        </g>

        {/* Pale Lemon Right Vertical Highlight */}
        <g fill="#fcffae">
          <rect x={55} y={25} width={5} height={25} />
          <rect x={60} y={30} width={5} height={20} />
          <rect x={55} y={55} width={10} height={10} />
        </g>

        {/* Burnt Orange Horizontal Band */}
        <rect x={10} y={50} width={70} height={5} fill="#d46e0a" />
      </g>
    </Sticker>
  );
}
