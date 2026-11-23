import { Sticker } from "@/components/sticker";

/**
 * 1. Retro Pixel Folder (28x24 pixel grid @ 3x)
 */
export function PixelFolder({
  alt = "Retro pixel-art yellow folder icon with a white document inside",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={84} height={72} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Black Pixel Outline */}
        <g fill="#0a0a0e">
          <rect x={3} y={0} width={30} height={3} />
          <rect x={0} y={3} width={3} height={54} />
          <rect x={33} y={3} width={3} height={3} />
          <rect x={36} y={6} width={3} height={3} />
          <rect x={39} y={9} width={36} height={3} />
          <rect x={75} y={12} width={3} height={6} />
          <rect x={24} y={18} width={57} height={3} />
          <rect x={21} y={21} width={3} height={3} />
          <rect x={81} y={21} width={3} height={6} />
          <rect x={18} y={24} width={3} height={3} />
          <rect x={24} y={27} width={60} height={3} />
          <rect x={15} y={27} width={3} height={6} />
          <rect x={21} y={30} width={3} height={3} />
          <rect x={12} y={33} width={3} height={6} />
          <rect x={18} y={33} width={3} height={6} />
          <rect x={9} y={39} width={3} height={6} />
          <rect x={15} y={39} width={3} height={6} />
          <rect x={6} y={45} width={3} height={6} />
          <rect x={12} y={45} width={3} height={6} />
          <rect x={3} y={51} width={3} height={6} />
          <rect x={9} y={51} width={3} height={6} />
          <rect x={0} y={57} width={3} height={12} />
          <rect x={6} y={57} width={3} height={6} />
          <rect x={3} y={63} width={3} height={6} />
          <rect x={81} y={30} width={3} height={9} />
          <rect x={78} y={39} width={3} height={9} />
          <rect x={75} y={48} width={3} height={9} />
          <rect x={72} y={57} width={3} height={12} />
          <rect x={3} y={69} width={69} height={3} />
        </g>

        {/* Back Tab Orange-Amber Fill */}
        <g fill="#e98b33">
          <rect x={6} y={6} width={27} height={3} />
          <rect x={6} y={9} width={30} height={3} />
          <rect x={6} y={12} width={66} height={6} />
          <rect x={6} y={18} width={18} height={3} />
          <rect x={6} y={21} width={15} height={3} />
          <rect x={6} y={24} width={12} height={3} />
          <rect x={6} y={27} width={9} height={6} />
          <rect x={6} y={33} width={6} height={6} />
          <rect x={6} y={39} width={3} height={6} />
        </g>

        {/* Peeking White Paper */}
        <g fill="#ffffff">
          <rect x={24} y={21} width={57} height={3} />
          <rect x={21} y={24} width={60} height={3} />
          <rect x={75} y={24} width={3} height={3} />
        </g>

        {/* Paper Inner Grey Shadow */}
        <g fill="#cdc6bd">
          <rect x={21} y={24} width={54} height={3} />
          <rect x={18} y={27} width={6} height={3} />
          <rect x={18} y={30} width={3} height={3} />
          <rect x={15} y={33} width={3} height={6} />
          <rect x={12} y={39} width={3} height={6} />
          <rect x={9} y={45} width={3} height={6} />
          <rect x={6} y={51} width={3} height={6} />
        </g>

        {/* Pale Lemon Top & Edge Highlights */}
        <g fill="#fff08a">
          <rect x={3} y={3} width={30} height={3} />
          <rect x={3} y={6} width={3} height={45} />
          <rect x={72} y={12} width={3} height={6} />
          <rect x={24} y={30} width={57} height={3} />
          <rect x={21} y={33} width={3} height={6} />
          <rect x={18} y={39} width={3} height={6} />
          <rect x={15} y={45} width={3} height={6} />
          <rect x={12} y={51} width={3} height={6} />
          <rect x={9} y={57} width={3} height={6} />
          <rect x={6} y={63} width={3} height={3} />
        </g>

        {/* Main Golden Yellow Front Flap */}
        <g fill="#f8c43a">
          <rect x={24} y={33} width={57} height={6} />
          <rect x={21} y={39} width={57} height={6} />
          <rect x={18} y={45} width={60} height={3} />
          <rect x={18} y={48} width={57} height={3} />
          <rect x={15} y={51} width={60} height={6} />
          <rect x={12} y={57} width={60} height={6} />
          <rect x={9} y={63} width={63} height={3} />
          <rect x={3} y={66} width={69} height={3} />
        </g>
      </g>
    </Sticker>
  );
}
