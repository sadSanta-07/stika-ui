import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function PopCat({
  alt = "Pixel art cat with a wide open mouth",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={78} height={99} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Black Outline & Eyes */}
        <g fill="#0a0a0e">
          {/* Ear Tips */}
          <rect x={9} y={0} width={6} height={3} />
          <rect x={63} y={0} width={6} height={3} />
          {/* Left Ear Outer & Inner Outline */}
          <rect x={6} y={3} width={3} height={24} />
          <rect x={18} y={3} width={3} height={3} />
          <rect x={21} y={6} width={3} height={3} />
          <rect x={24} y={9} width={3} height={3} />
          {/* Top Head Outline */}
          <rect x={39} y={9} width={18} height={3} />
          {/* Right Ear Inner & Outer Outline */}
          <rect x={60} y={3} width={3} height={3} />
          <rect x={57} y={6} width={3} height={3} />
          <rect x={54} y={9} width={3} height={3} />
          <rect x={69} y={3} width={3} height={24} />
          {/* Left Eye */}
          <rect x={30} y={21} width={9} height={3} />
          <rect x={27} y={24} width={6} height={3} />
          <rect x={36} y={24} width={6} height={3} />
          <rect x={27} y={27} width={12} height={3} />
          {/* Right Eye */}
          <rect x={60} y={21} width={6} height={3} />
          <rect x={57} y={24} width={3} height={3} />
          <rect x={63} y={24} width={6} height={3} />
          <rect x={57} y={27} width={9} height={3} />
          {/* Cheek & Neck Outline */}
          <rect x={9} y={27} width={3} height={6} />
          <rect x={72} y={27} width={3} height={9} />
          <rect x={12} y={33} width={3} height={12} />
          <rect x={75} y={36} width={3} height={15} />
          <rect x={15} y={45} width={3} height={6} />
          <rect x={72} y={51} width={3} height={6} />
          <rect x={18} y={51} width={3} height={6} />
          <rect x={69} y={57} width={3} height={21} />
          <rect x={21} y={57} width={3} height={9} />
          <rect x={18} y={66} width={3} height={6} />
          <rect x={15} y={72} width={3} height={6} />
          <rect x={12} y={78} width={3} height={6} />
          <rect x={6} y={84} width={3} height={6} />
          <rect x={0} y={90} width={3} height={9} />
          <rect x={69} y={78} width={3} height={21} />
          {/* Open Mouth Outline */}
          <rect x={30} y={39} width={36} height={3} />
          <rect x={27} y={42} width={3} height={6} />
          <rect x={66} y={42} width={3} height={6} />
          <rect x={30} y={48} width={3} height={6} />
          <rect x={63} y={48} width={3} height={6} />
          <rect x={33} y={54} width={3} height={3} />
          <rect x={60} y={54} width={3} height={3} />
        </g>

        {/* Cream / Off-White Face Fur */}
        <g fill="#f5efe6">
          <rect x={39} y={12} width={18} height={3} />
          <rect x={36} y={15} width={24} height={3} />
          <rect x={30} y={18} width={33} height={3} />
          <rect x={39} y={21} width={21} height={3} />
          <rect x={42} y={24} width={15} height={3} />
          <rect x={39} y={27} width={6} height={3} />
          <rect x={54} y={27} width={3} height={3} />
          <rect x={66} y={27} width={6} height={3} />
          <rect x={24} y={30} width={24} height={3} />
          <rect x={51} y={30} width={21} height={3} />
          <rect x={24} y={33} width={48} height={3} />
          <rect x={24} y={36} width={6} height={3} />
          <rect x={66} y={36} width={9} height={3} />
          <rect x={24} y={39} width={3} height={6} />
          <rect x={69} y={39} width={6} height={9} />
          <rect x={72} y={48} width={3} height={3} />
          {/* Back Shoulder Highlight */}
          <rect x={9} y={84} width={3} height={6} />
          <rect x={3} y={90} width={6} height={9} />
        </g>

        {/* Eye Glints */}
        <g fill="#ffffff">
          <rect x={33} y={24} width={3} height={3} />
          <rect x={60} y={24} width={3} height={3} />
        </g>

        {/* Dark Brown Tabby Stripes */}
        <g fill="#4d351c">
          <rect x={9} y={3} width={9} height={3} />
          <rect x={9} y={6} width={3} height={3} />
          <rect x={15} y={6} width={6} height={3} />
          <rect x={18} y={9} width={6} height={3} />
          <rect x={24} y={12} width={15} height={3} />
          <rect x={57} y={12} width={3} height={3} />
          <rect x={57} y={6} width={3} height={3} />
          <rect x={21} y={33} width={3} height={3} />
          <rect x={15} y={36} width={3} height={3} />
          <rect x={21} y={36} width={3} height={3} />
          <rect x={15} y={39} width={9} height={6} />
          <rect x={18} y={45} width={6} height={6} />
          <rect x={21} y={51} width={3} height={6} />
        </g>

        {/* Inner Ear Pink-Tan */}
        <g fill="#d99b8c">
          <rect x={63} y={3} width={6} height={6} />
          <rect x={12} y={6} width={3} height={3} />
          <rect x={9} y={9} width={3} height={15} />
          <rect x={60} y={9} width={9} height={12} />
          <rect x={63} y={21} width={6} height={3} />
          <rect x={12} y={30} width={3} height={3} />
        </g>

        {/* Inner Ear Shadow */}
        <g fill="#c48274">
          <rect x={12} y={9} width={6} height={15} />
          <rect x={12} y={24} width={6} height={6} />
          <rect x={15} y={30} width={3} height={3} />
        </g>

        {/* Medium Tan Fur */}
        <g fill="#b59e84">
          <rect x={18} y={12} width={6} height={3} />
          <rect x={18} y={15} width={18} height={3} />
          <rect x={60} y={15} width={3} height={3} />
          <rect x={18} y={18} width={12} height={3} />
          <rect x={18} y={21} width={12} height={3} />
          <rect x={18} y={24} width={9} height={3} />
          <rect x={18} y={27} width={9} height={3} />
          <rect x={18} y={30} width={6} height={3} />
          <rect x={15} y={33} width={6} height={3} />
          <rect x={18} y={36} width={3} height={3} />
          <rect x={30} y={36} width={36} height={3} />
          <rect x={27} y={39} width={3} height={3} />
          <rect x={66} y={39} width={3} height={3} />
          <rect x={24} y={45} width={3} height={3} />
          <rect x={24} y={48} width={6} height={3} />
          <rect x={66} y={48} width={6} height={3} />
          <rect x={24} y={51} width={6} height={3} />
          <rect x={66} y={51} width={6} height={3} />
          <rect x={24} y={54} width={9} height={3} />
          <rect x={63} y={54} width={9} height={3} />
          <rect x={24} y={57} width={12} height={3} />
          <rect x={60} y={57} width={9} height={3} />
          <rect x={24} y={60} width={45} height={6} />
          <rect x={30} y={66} width={36} height={6} />
          <rect x={33} y={72} width={33} height={6} />
          <rect x={36} y={78} width={33} height={6} />
          <rect x={39} y={84} width={30} height={6} />
          <rect x={42} y={90} width={27} height={9} />
        </g>

        {/* Light Beige Chest Shading */}
        <g fill="#c4ae94">
          <rect x={21} y={66} width={9} height={6} />
          <rect x={18} y={72} width={15} height={6} />
          <rect x={15} y={78} width={21} height={6} />
          <rect x={12} y={84} width={27} height={6} />
          <rect x={9} y={90} width={33} height={9} />
        </g>

        {/* Pink Nose */}
        <g fill="#e65c58">
          <rect x={45} y={27} width={9} height={3} />
          <rect x={48} y={30} width={3} height={3} />
        </g>

        {/* Open Mouth Interior & Tongue */}
        <g fill="#5e1914">
          <rect x={30} y={42} width={36} height={6} />
          <rect x={33} y={48} width={30} height={3} />
        </g>
        <g fill="#c46258">
          <rect x={33} y={51} width={30} height={3} />
          <rect x={36} y={54} width={24} height={3} />
        </g>
        <g fill="#7a492e">
          <rect x={36} y={57} width={24} height={3} />
        </g>
      </g>
    </Sticker>
  );
}