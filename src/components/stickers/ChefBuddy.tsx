import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function ChefBuddy({
  alt = "Orange blocky chef character cooking with a frying pan",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={96} height={63} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Chef Hat - Bright White */}
        <g fill="#faf8f6">
          <rect x={27} y={0} width={12} height={3} />
          <rect x={12} y={3} width={9} height={3} />
          <rect x={24} y={3} width={18} height={3} />
          <rect x={9} y={6} width={12} height={3} />
          <rect x={24} y={6} width={18} height={3} />
          <rect x={45} y={6} width={6} height={3} />
          <rect x={9} y={9} width={45} height={3} />
          <rect x={9} y={12} width={15} height={3} />
          <rect x={27} y={12} width={15} height={3} />
          <rect x={45} y={12} width={9} height={3} />
          <rect x={12} y={15} width={9} height={3} />
          <rect x={30} y={15} width={9} height={3} />
          <rect x={15} y={21} width={33} height={3} />
        </g>

        {/* Chef Hat - Warm Grey Shading */}
        <g fill="#e0dbd5">
          <rect x={21} y={6} width={3} height={3} />
          <rect x={42} y={6} width={3} height={3} />
          <rect x={6} y={9} width={3} height={6} />
          <rect x={24} y={12} width={3} height={3} />
          <rect x={42} y={12} width={3} height={3} />
          <rect x={9} y={15} width={3} height={3} />
          <rect x={21} y={15} width={9} height={3} />
          <rect x={39} y={15} width={12} height={3} />
          <rect x={12} y={18} width={36} height={3} />
          <rect x={12} y={21} width={3} height={3} />
          <rect x={12} y={24} width={36} height={3} />
        </g>

        {/* Character Body - Main Orange */}
        <g fill="#ff7b4d">
          <rect x={18} y={27} width={30} height={3} />
          <rect x={15} y={30} width={27} height={3} />
          <rect x={48} y={30} width={6} height={3} />
          <rect x={15} y={33} width={9} height={9} />
          <rect x={30} y={33} width={15} height={9} />
          <rect x={51} y={33} width={3} height={9} />
          <rect x={6} y={42} width={57} height={3} />
          <rect x={6} y={45} width={51} height={3} />
          <rect x={15} y={48} width={39} height={3} />
          <rect x={60} y={48} width={3} height={3} />
          <rect x={15} y={51} width={39} height={3} />
          <rect x={15} y={54} width={3} height={3} />
          <rect x={42} y={54} width={3} height={3} />
          <rect x={51} y={54} width={3} height={3} />
          {/* Legs Right Highlight */}
          <rect x={15} y={57} width={3} height={6} />
          <rect x={24} y={57} width={3} height={6} />
          <rect x={42} y={57} width={3} height={6} />
          <rect x={51} y={57} width={3} height={6} />
        </g>

        {/* Character Body - Shaded Orange-Brown */}
        <g fill="#c85a38">
          <rect x={12} y={27} width={6} height={3} />
          <rect x={9} y={30} width={6} height={12} />
          <rect x={3} y={42} width={3} height={3} />
          <rect x={0} y={45} width={6} height={3} />
          <rect x={0} y={48} width={15} height={3} />
          <rect x={54} y={48} width={6} height={3} />
          <rect x={9} y={51} width={6} height={6} />
          <rect x={18} y={54} width={24} height={3} />
          <rect x={45} y={54} width={6} height={3} />
          {/* Legs Left Shadow */}
          <rect x={12} y={57} width={3} height={6} />
          <rect x={21} y={57} width={3} height={6} />
          <rect x={39} y={57} width={3} height={6} />
          <rect x={48} y={57} width={3} height={6} />
        </g>

        {/* Eyes & Raised Eyebrow */}
        <g fill="#0a0a0e">
          <rect x={48} y={27} width={3} height={3} />
          <rect x={42} y={30} width={6} height={3} />
          <rect x={24} y={33} width={6} height={9} />
          <rect x={45} y={33} width={6} height={9} />
        </g>

        {/* Frying Pan */}
        <g fill="#4a4a52">
          <rect x={66} y={39} width={30} height={3} />
        </g>
        <g fill="#3c3c44">
          <rect x={63} y={45} width={3} height={3} />
        </g>
        <g fill="#1e1e24">
          <rect x={66} y={42} width={27} height={6} />
          <rect x={72} y={48} width={18} height={3} />
        </g>
        <g fill="#0d0d11">
          <rect x={63} y={42} width={3} height={3} />
          <rect x={93} y={42} width={3} height={3} />
          <rect x={57} y={45} width={6} height={3} />
          <rect x={69} y={48} width={3} height={3} />
        </g>

        {/* Sizzling Yellow Sparks */}
        <g fill="#ffd147">
          <rect x={78} y={18} width={3} height={3} />
          <rect x={75} y={21} width={3} height={3} />
          <rect x={63} y={24} width={3} height={3} />
          <rect x={84} y={24} width={3} height={6} />
          <rect x={66} y={27} width={3} height={3} />
          <rect x={78} y={27} width={6} height={6} />
          <rect x={72} y={33} width={3} height={3} />
        </g>
      </g>
    </Sticker>
  );
}