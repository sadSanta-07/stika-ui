import { Sticker, type StickerProps } from "@/components/sticker/sticker";

type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function Spotify({
  alt = "Pixel art green Spotify badge icon",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={138} height={138} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Base Circle - Spotify Green */}
        <g fill="#3da65e">
          <rect x={54} y={6} width={30} height={3} />
          <rect x={45} y={9} width={9} height={3} />
          <rect x={39} y={12} width={6} height={3} />
          <rect x={54} y={12} width={30} height={3} />
          <rect x={45} y={15} width={48} height={3} />
          <rect x={30} y={18} width={3} height={3} />
          <rect x={39} y={18} width={60} height={3} />
          <rect x={33} y={21} width={72} height={3} />
          <rect x={30} y={24} width={78} height={3} />
          <rect x={27} y={27} width={84} height={3} />
          <rect x={18} y={30} width={3} height={3} />
          <rect x={24} y={30} width={90} height={3} />
          <rect x={21} y={33} width={96} height={3} />
          <rect x={21} y={36} width={18} height={3} />
          <rect x={78} y={36} width={42} height={3} />
          <rect x={18} y={39} width={12} height={3} />
          <rect x={90} y={39} width={30} height={3} />
          <rect x={18} y={42} width={9} height={3} />
          <rect x={99} y={42} width={21} height={3} />
          <rect x={15} y={45} width={12} height={6} />
          <rect x={105} y={45} width={18} height={3} />
          <rect x={111} y={48} width={12} height={3} />
          <rect x={12} y={51} width={18} height={3} />
          <rect x={42} y={51} width={33} height={3} />
          <rect x={114} y={51} width={9} height={3} />
          <rect x={12} y={54} width={75} height={3} />
          <rect x={114} y={54} width={12} height={6} />
          <rect x={12} y={57} width={27} height={3} />
          <rect x={75} y={57} width={24} height={3} />
          <rect x={12} y={60} width={21} height={3} />
          <rect x={87} y={60} width={15} height={3} />
          <rect x={111} y={60} width={15} height={3} />
          <rect x={12} y={63} width={18} height={6} />
          <rect x={93} y={63} width={30} height={3} />
          <rect x={99} y={66} width={24} height={3} />
          <rect x={12} y={69} width={21} height={3} />
          <rect x={45} y={69} width={27} height={3} />
          <rect x={102} y={69} width={21} height={3} />
          <rect x={12} y={72} width={69} height={3} />
          <rect x={105} y={72} width={18} height={6} />
          <rect x={12} y={75} width={33} height={3} />
          <rect x={72} y={75} width={15} height={3} />
          <rect x={12} y={78} width={24} height={3} />
          <rect x={81} y={78} width={12} height={3} />
          <rect x={102} y={78} width={21} height={3} />
          <rect x={12} y={81} width={21} height={3} />
          <rect x={87} y={81} width={36} height={3} />
          <rect x={9} y={84} width={24} height={3} />
          <rect x={93} y={84} width={30} height={3} />
          <rect x={15} y={87} width={21} height={3} />
          <rect x={45} y={87} width={24} height={3} />
          <rect x={96} y={87} width={27} height={3} />
          <rect x={15} y={90} width={63} height={3} />
          <rect x={96} y={90} width={24} height={3} />
          <rect x={18} y={93} width={66} height={3} />
          <rect x={96} y={93} width={21} height={3} />
          <rect x={15} y={96} width={75} height={3} />
          <rect x={93} y={96} width={27} height={3} />
          <rect x={24} y={99} width={93} height={3} />
          <rect x={21} y={102} width={3} height={3} />
          <rect x={27} y={102} width={84} height={3} />
          <rect x={24} y={105} width={84} height={3} />
          <rect x={27} y={108} width={78} height={3} />
          <rect x={30} y={111} width={75} height={3} />
          <rect x={33} y={114} width={66} height={3} />
          <rect x={39} y={117} width={57} height={3} />
          <rect x={45} y={120} width={42} height={3} />
        </g>

        {/* Outline & Sound Waves - Deep Black */}
        <g fill="#131514">
          <rect x={48} y={0} width={42} height={3} />
          <rect x={39} y={3} width={60} height={3} />
          <rect x={33} y={6} width={15} height={3} />
          <rect x={90} y={6} width={15} height={3} />
          <rect x={30} y={9} width={9} height={3} />
          <rect x={99} y={9} width={9} height={3} />
          <rect x={24} y={12} width={9} height={3} />
          <rect x={105} y={12} width={9} height={3} />
          <rect x={21} y={15} width={9} height={3} />
          <rect x={108} y={15} width={9} height={3} />
          <rect x={18} y={18} width={9} height={3} />
          <rect x={111} y={18} width={9} height={3} />
          <rect x={15} y={21} width={9} height={3} />
          <rect x={114} y={21} width={9} height={3} />
          <rect x={12} y={24} width={9} height={3} />
          <rect x={117} y={24} width={9} height={3} />
          <rect x={12} y={27} width={6} height={3} />
          <rect x={120} y={27} width={6} height={3} />
          <rect x={9} y={30} width={6} height={6} />
          <rect x={123} y={30} width={6} height={6} />
          <rect x={6} y={36} width={6} height={6} />
          <rect x={39} y={36} width={39} height={3} />
          <rect x={126} y={36} width={6} height={6} />
          <rect x={30} y={39} width={60} height={3} />
          <rect x={3} y={42} width={6} height={9} />
          <rect x={27} y={42} width={72} height={3} />
          <rect x={129} y={42} width={6} height={9} />
          <rect x={27} y={45} width={78} height={3} />
          <rect x={30} y={48} width={12} height={3} />
          <rect x={78} y={48} width={33} height={3} />
          <rect x={0} y={51} width={6} height={36} />
          <rect x={90} y={51} width={24} height={3} />
          <rect x={132} y={51} width={6} height={36} />
          <rect x={99} y={54} width={15} height={3} />
          <rect x={39} y={57} width={36} height={3} />
          <rect x={102} y={57} width={9} height={3} />
          <rect x={33} y={60} width={54} height={3} />
          <rect x={30} y={63} width={63} height={3} />
          <rect x={33} y={66} width={12} height={3} />
          <rect x={75} y={66} width={24} height={3} />
          <rect x={84} y={69} width={18} height={3} />
          <rect x={90} y={72} width={15} height={3} />
          <rect x={45} y={75} width={27} height={3} />
          <rect x={96} y={75} width={6} height={3} />
          <rect x={36} y={78} width={45} height={3} />
          <rect x={33} y={81} width={54} height={3} />
          <rect x={36} y={84} width={9} height={3} />
          <rect x={72} y={84} width={21} height={3} />
          <rect x={3} y={87} width={6} height={9} />
          <rect x={81} y={87} width={15} height={3} />
          <rect x={129} y={87} width={6} height={9} />
          <rect x={87} y={90} width={9} height={3} />
          <rect x={90} y={93} width={3} height={3} />
          <rect x={6} y={96} width={6} height={6} />
          <rect x={126} y={96} width={6} height={6} />
          <rect x={9} y={102} width={6} height={6} />
          <rect x={123} y={102} width={6} height={6} />
          <rect x={12} y={108} width={6} height={3} />
          <rect x={120} y={108} width={6} height={3} />
          <rect x={12} y={111} width={9} height={3} />
          <rect x={117} y={111} width={9} height={3} />
          <rect x={15} y={114} width={9} height={3} />
          <rect x={114} y={114} width={9} height={3} />
          <rect x={18} y={117} width={9} height={3} />
          <rect x={111} y={117} width={9} height={3} />
          <rect x={21} y={120} width={9} height={3} />
          <rect x={108} y={120} width={9} height={3} />
          <rect x={24} y={123} width={9} height={3} />
          <rect x={102} y={123} width={12} height={3} />
          <rect x={30} y={126} width={9} height={3} />
          <rect x={99} y={126} width={9} height={3} />
          <rect x={33} y={129} width={15} height={3} />
          <rect x={90} y={129} width={15} height={3} />
          <rect x={39} y={132} width={60} height={3} />
          <rect x={48} y={135} width={42} height={3} />
        </g>

        {/* Rim Shadow - Dark Forest Green */}
        <g fill="#225639">
          <rect x={48} y={6} width={3} height={3} />
          <rect x={84} y={6} width={6} height={3} />
          <rect x={39} y={9} width={6} height={3} />
          <rect x={93} y={9} width={6} height={3} />
          <rect x={33} y={12} width={6} height={3} />
          <rect x={99} y={12} width={3} height={3} />
          <rect x={102} y={15} width={6} height={3} />
          <rect x={105} y={18} width={3} height={3} />
          <rect x={111} y={21} width={3} height={3} />
          <rect x={111} y={24} width={6} height={3} />
          <rect x={114} y={27} width={3} height={3} />
          <rect x={117} y={30} width={3} height={3} />
          <rect x={120} y={33} width={3} height={3} />
          <rect x={9} y={42} width={3} height={3} />
          <rect x={123} y={42} width={3} height={3} />
          <rect x={27} y={48} width={3} height={3} />
          <rect x={42} y={48} width={36} height={3} />
          <rect x={33} y={51} width={9} height={3} />
          <rect x={78} y={51} width={12} height={3} />
          <rect x={126} y={51} width={3} height={3} />
          <rect x={93} y={54} width={6} height={3} />
          <rect x={108} y={60} width={3} height={3} />
          <rect x={30} y={66} width={3} height={3} />
          <rect x={45} y={66} width={30} height={3} />
          <rect x={33} y={69} width={12} height={3} />
          <rect x={75} y={69} width={9} height={3} />
          <rect x={87} y={72} width={3} height={3} />
          <rect x={90} y={75} width={6} height={3} />
          <rect x={102} y={75} width={3} height={3} />
          <rect x={96} y={78} width={6} height={3} />
          <rect x={6} y={81} width={3} height={6} />
          <rect x={126} y={81} width={3} height={9} />
          <rect x={33} y={84} width={3} height={3} />
          <rect x={45} y={84} width={27} height={3} />
          <rect x={36} y={87} width={9} height={3} />
          <rect x={72} y={87} width={9} height={3} />
          <rect x={9} y={90} width={3} height={3} />
          <rect x={84} y={90} width={3} height={3} />
          <rect x={87} y={93} width={3} height={3} />
          <rect x={93} y={93} width={3} height={3} />
          <rect x={123} y={93} width={3} height={3} />
          <rect x={12} y={96} width={3} height={6} />
          <rect x={120} y={99} width={3} height={3} />
          <rect x={15} y={102} width={3} height={6} />
          <rect x={114} y={105} width={3} height={3} />
          <rect x={18} y={108} width={3} height={3} />
          <rect x={111} y={108} width={3} height={3} />
          <rect x={21} y={111} width={3} height={3} />
          <rect x={108} y={111} width={6} height={3} />
          <rect x={24} y={114} width={3} height={3} />
          <rect x={108} y={114} width={3} height={3} />
          <rect x={27} y={117} width={3} height={3} />
          <rect x={33} y={120} width={3} height={3} />
          <rect x={99} y={120} width={6} height={3} />
          <rect x={36} y={123} width={6} height={3} />
          <rect x={96} y={123} width={3} height={3} />
          <rect x={45} y={126} width={3} height={3} />
          <rect x={90} y={126} width={6} height={3} />
          <rect x={48} y={129} width={42} height={3} />
        </g>

        {/* Shading - Medium Green */}
        <g fill="#358f54">
          <rect x={84} y={9} width={6} height={3} />
          <rect x={93} y={12} width={6} height={3} />
          <rect x={33} y={15} width={3} height={3} />
          <rect x={99} y={15} width={3} height={3} />
          <rect x={102} y={18} width={3} height={3} />
          <rect x={24} y={21} width={3} height={3} />
          <rect x={105} y={21} width={3} height={3} />
          <rect x={21} y={24} width={6} height={3} />
          <rect x={108} y={24} width={3} height={3} />
          <rect x={18} y={27} width={3} height={3} />
          <rect x={111} y={27} width={3} height={3} />
          <rect x={114} y={30} width={3} height={3} />
          <rect x={12} y={39} width={3} height={3} />
          <rect x={120} y={39} width={3} height={6} />
          <rect x={9} y={45} width={3} height={6} />
          <rect x={75} y={51} width={3} height={3} />
          <rect x={123} y={51} width={3} height={3} />
          <rect x={6} y={54} width={3} height={27} />
          <rect x={87} y={54} width={3} height={3} />
          <rect x={123} y={63} width={3} height={24} />
          <rect x={72} y={69} width={3} height={3} />
          <rect x={81} y={72} width={3} height={3} />
          <rect x={87} y={75} width={3} height={3} />
          <rect x={93} y={78} width={3} height={3} />
          <rect x={69} y={87} width={3} height={3} />
          <rect x={12} y={90} width={3} height={3} />
          <rect x={78} y={90} width={3} height={3} />
          <rect x={120} y={90} width={3} height={3} />
          <rect x={84} y={93} width={3} height={3} />
          <rect x={117} y={93} width={3} height={3} />
          <rect x={15} y={99} width={3} height={3} />
          <rect x={111} y={102} width={3} height={3} />
          <rect x={21} y={105} width={3} height={3} />
          <rect x={108} y={105} width={3} height={3} />
          <rect x={24} y={108} width={3} height={3} />
          <rect x={105} y={108} width={3} height={3} />
          <rect x={27} y={111} width={3} height={3} />
          <rect x={30} y={114} width={3} height={3} />
          <rect x={99} y={114} width={3} height={3} />
          <rect x={33} y={117} width={6} height={3} />
          <rect x={96} y={117} width={3} height={3} />
          <rect x={39} y={120} width={6} height={3} />
          <rect x={87} y={120} width={9} height={3} />
          <rect x={48} y={123} width={39} height={3} />
          <rect x={54} y={126} width={6} height={3} />
        </g>

        {/* Rim Shading - Deep Green */}
        <g fill="#286f45">
          <rect x={51} y={6} width={3} height={3} />
          <rect x={90} y={9} width={3} height={3} />
          <rect x={30} y={15} width={3} height={3} />
          <rect x={27} y={18} width={3} height={3} />
          <rect x={108} y={21} width={3} height={3} />
          <rect x={15} y={30} width={3} height={6} />
          <rect x={117} y={33} width={3} height={3} />
          <rect x={12} y={36} width={3} height={3} />
          <rect x={120} y={36} width={3} height={3} />
          <rect x={123} y={45} width={3} height={6} />
          <rect x={6} y={51} width={3} height={3} />
          <rect x={30} y={51} width={3} height={3} />
          <rect x={90} y={54} width={3} height={3} />
          <rect x={126} y={54} width={3} height={27} />
          <rect x={99} y={57} width={3} height={3} />
          <rect x={111} y={57} width={3} height={3} />
          <rect x={102} y={60} width={6} height={3} />
          <rect x={84} y={72} width={3} height={3} />
          <rect x={9} y={87} width={3} height={3} />
          <rect x={123} y={87} width={3} height={6} />
          <rect x={81} y={90} width={3} height={3} />
          <rect x={12} y={93} width={3} height={3} />
          <rect x={120} y={93} width={3} height={6} />
          <rect x={90} y={96} width={3} height={3} />
          <rect x={117} y={99} width={3} height={3} />
          <rect x={18} y={102} width={3} height={6} />
          <rect x={114} y={102} width={6} height={3} />
          <rect x={111} y={105} width={3} height={3} />
          <rect x={21} y={108} width={3} height={3} />
          <rect x={108} y={108} width={3} height={3} />
          <rect x={24} y={111} width={3} height={3} />
          <rect x={105} y={111} width={3} height={3} />
          <rect x={27} y={114} width={3} height={3} />
          <rect x={102} y={114} width={6} height={3} />
          <rect x={30} y={117} width={3} height={3} />
          <rect x={99} y={117} width={6} height={3} />
          <rect x={36} y={120} width={3} height={3} />
          <rect x={96} y={120} width={3} height={3} />
          <rect x={42} y={123} width={6} height={3} />
          <rect x={87} y={123} width={9} height={3} />
          <rect x={48} y={126} width={6} height={3} />
          <rect x={60} y={126} width={30} height={3} />
        </g>

        {/* Outer Edge Shadow - Dark Pine */}
        <g fill="#1e3d2e">
          <rect x={102} y={12} width={3} height={3} />
          <rect x={108} y={18} width={3} height={3} />
          <rect x={117} y={27} width={3} height={3} />
          <rect x={120} y={30} width={3} height={3} />
          <rect x={123} y={36} width={3} height={6} />
          <rect x={126} y={42} width={3} height={9} />
          <rect x={129} y={51} width={3} height={36} />
          <rect x={126} y={90} width={3} height={6} />
          <rect x={9} y={93} width={3} height={3} />
          <rect x={123} y={96} width={3} height={6} />
          <rect x={120} y={102} width={3} height={3} />
          <rect x={117} y={105} width={6} height={3} />
          <rect x={114} y={108} width={6} height={3} />
          <rect x={114} y={111} width={3} height={3} />
          <rect x={111} y={114} width={3} height={3} />
          <rect x={105} y={117} width={6} height={3} />
          <rect x={30} y={120} width={3} height={3} />
          <rect x={105} y={120} width={3} height={3} />
          <rect x={33} y={123} width={3} height={3} />
          <rect x={99} y={123} width={3} height={3} />
          <rect x={39} y={126} width={6} height={3} />
          <rect x={96} y={126} width={3} height={3} />
        </g>

        {/* Gloss Highlight - Pale Mint */}
        <g fill="#a6d6a4">
          <rect x={39} y={15} width={3} height={3} />
          <rect x={36} y={18} width={3} height={3} />
          <rect x={30} y={21} width={3} height={3} />
          <rect x={27} y={24} width={3} height={3} />
          <rect x={24} y={27} width={3} height={3} />
          <rect x={21} y={30} width={3} height={3} />
          <rect x={18} y={33} width={3} height={6} />
          <rect x={15} y={39} width={3} height={6} />
          <rect x={12} y={45} width={3} height={6} />
          <rect x={9} y={51} width={3} height={30} />
        </g>

        {/* Highlight - Soft Mint Green */}
        <g fill="#8dd094">
          <rect x={54} y={9} width={27} height={3} />
          <rect x={45} y={12} width={9} height={3} />
          <rect x={42} y={15} width={3} height={3} />
          <rect x={33} y={18} width={3} height={3} />
        </g>

        {/* Highlight Transition - Light Green */}
        <g fill="#4fb26c">
          <rect x={81} y={9} width={3} height={3} />
          <rect x={90} y={12} width={3} height={3} />
          <rect x={96} y={15} width={3} height={3} />
          <rect x={99} y={18} width={3} height={3} />
          <rect x={21} y={27} width={3} height={3} />
          <rect x={15} y={36} width={3} height={3} />
          <rect x={18} y={99} width={6} height={3} />
          <rect x={24} y={102} width={3} height={3} />
        </g>

        {/* Highlight Accent - Bright Leaf Green */}
        <g fill="#5fb774">
          <rect x={36} y={15} width={3} height={3} />
          <rect x={93} y={15} width={3} height={3} />
          <rect x={27} y={21} width={3} height={3} />
          <rect x={12} y={42} width={3} height={3} />
          <rect x={9} y={81} width={3} height={3} />
          <rect x={12} y={87} width={3} height={3} />
          <rect x={15} y={93} width={3} height={3} />
        </g>

        {/* Highlight Blend - Mint */}
        <g fill="#72c585">
          <rect x={84} y={12} width={6} height={3} />
        </g>
      </g>
    </Sticker>
  );
}
