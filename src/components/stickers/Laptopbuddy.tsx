import { Sticker, type StickerProps } from "@/components/sticker/sticker";

/**
 * PLACEHOLDER: pixel-grid vector trace of the orange laptop character.
 * Approximate (a few stray pixels near the laptop edge). Replace with your own art before launch.
 */
type Props = Omit<StickerProps, "alt" | "src" | "width" | "height" | "children"> & {
  alt?: string;
};

export function LaptopBuddy({
  alt = "Orange blocky character typing on a laptop",
  outline = 3,
  ...rest
}: Props) {
  return (
    <Sticker alt={alt} width={109} height={87} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
      <g fill="#fc8a5e">
        <rect x={22} y={3} width={71} height={1} />
        <rect x={22} y={4} width={72} height={16} />
        <rect x={22} y={20} width={11} height={10} />
        <rect x={81} y={20} width={13} height={10} />
        <rect x={38} y={20} width={38} height={13} />
        <rect x={10} y={30} width={23} height={3} />
        <rect x={81} y={30} width={25} height={3} />
        <rect x={10} y={33} width={96} height={10} />
        <rect x={22} y={43} width={72} height={3} />
        <rect x={21} y={46} width={73} height={1} />
        <rect x={20} y={47} width={12} height={1} />
        <rect x={18} y={48} width={13} height={1} />
        <rect x={17} y={49} width={13} height={1} />
        <rect x={33} y={47} width={61} height={4} />
        <rect x={17} y={50} width={12} height={1} />
        <rect x={16} y={51} width={12} height={1} />
        <rect x={33} y={51} width={46} height={2} />
        <rect x={17} y={52} width={11} height={1} />
        <rect x={54} y={53} width={23} height={1} />
        <rect x={54} y={54} width={22} height={2} />
        <rect x={80} y={51} width={14} height={6} />
        <rect x={54} y={56} width={21} height={1} />
        <rect x={54} y={57} width={20} height={1} />
        <rect x={80} y={57} width={1} height={1} />
        <rect x={83} y={57} width={10} height={1} />
        <rect x={61} y={58} width={11} height={1} />
        <rect x={59} y={59} width={13} height={1} />
        <rect x={58} y={60} width={13} height={1} />
        <rect x={58} y={61} width={12} height={1} />
        <rect x={83} y={58} width={7} height={11} />
        <rect x={58} y={62} width={11} height={8} />
        <rect x={84} y={69} width={6} height={1} />
      </g>
      <g fill="#ff9a72">
        <rect x={93} y={3} width={1} height={1} />
        <rect x={19} y={47} width={1} height={1} />
        <rect x={16} y={52} width={1} height={1} />
        <rect x={81} y={57} width={2} height={1} />
        <rect x={93} y={57} width={1} height={1} />
        <rect x={60} y={58} width={1} height={1} />
      </g>
      <g fill="#d96a48">
        <rect x={32} y={47} width={1} height={1} />
        <rect x={31} y={48} width={2} height={1} />
        <rect x={30} y={49} width={3} height={1} />
        <rect x={29} y={50} width={4} height={1} />
        <rect x={28} y={51} width={5} height={2} />
        <rect x={79} y={51} width={1} height={2} />
        <rect x={77} y={53} width={3} height={1} />
        <rect x={76} y={54} width={4} height={2} />
        <rect x={75} y={56} width={5} height={1} />
        <rect x={74} y={57} width={6} height={1} />
        <rect x={72} y={58} width={8} height={2} />
        <rect x={71} y={60} width={9} height={1} />
        <rect x={70} y={61} width={9} height={1} />
        <rect x={69} y={62} width={10} height={1} />
        <rect x={4} y={62} width={1} height={2} />
        <rect x={69} y={63} width={9} height={1} />
        <rect x={69} y={64} width={8} height={1} />
        <rect x={69} y={65} width={7} height={1} />
        <rect x={69} y={66} width={6} height={1} />
        <rect x={90} y={58} width={2} height={10} />
        <rect x={69} y={67} width={5} height={1} />
        <rect x={69} y={68} width={2} height={1} />
        <rect x={72} y={68} width={1} height={1} />
        <rect x={69} y={69} width={1} height={1} />
      </g>
      <g fill="#0a0a0e">
        <rect x={33} y={20} width={5} height={13} />
        <rect x={76} y={20} width={5} height={13} />
      </g>
      <g fill="#1c1c26">
        <rect x={4} y={55} width={46} height={1} />
        <rect x={51} y={55} width={2} height={1} />
        <rect x={3} y={56} width={50} height={3} />
        <rect x={4} y={59} width={49} height={2} />
        <rect x={4} y={61} width={50} height={1} />
        <rect x={5} y={62} width={49} height={1} />
        <rect x={5} y={63} width={16} height={2} />
        <rect x={24} y={63} width={3} height={3} />
        <rect x={30} y={63} width={24} height={3} />
        <rect x={6} y={65} width={15} height={1} />
        <rect x={33} y={66} width={22} height={1} />
        <rect x={74} y={67} width={1} height={1} />
        <rect x={6} y={66} width={24} height={3} />
        <rect x={33} y={67} width={23} height={2} />
        <rect x={73} y={68} width={2} height={1} />
        <rect x={6} y={69} width={18} height={1} />
        <rect x={36} y={69} width={20} height={1} />
        <rect x={72} y={69} width={3} height={1} />
        <rect x={37} y={70} width={19} height={1} />
        <rect x={71} y={70} width={4} height={1} />
        <rect x={27} y={69} width={6} height={3} />
        <rect x={7} y={70} width={17} height={2} />
        <rect x={36} y={71} width={20} height={1} />
        <rect x={70} y={71} width={5} height={1} />
        <rect x={69} y={72} width={5} height={1} />
        <rect x={59} y={73} width={4} height={1} />
        <rect x={68} y={73} width={5} height={1} />
        <rect x={7} y={72} width={50} height={3} />
        <rect x={67} y={74} width={6} height={1} />
        <rect x={59} y={74} width={1} height={2} />
        <rect x={65} y={75} width={6} height={1} />
        <rect x={8} y={75} width={49} height={2} />
        <rect x={64} y={76} width={7} height={1} />
        <rect x={64} y={77} width={5} height={1} />
        <rect x={63} y={78} width={6} height={1} />
        <rect x={62} y={79} width={6} height={1} />
        <rect x={8} y={77} width={50} height={4} />
        <rect x={61} y={80} width={5} height={1} />
        <rect x={9} y={81} width={49} height={1} />
        <rect x={60} y={81} width={5} height={1} />
        <rect x={9} y={82} width={55} height={1} />
        <rect x={9} y={83} width={54} height={1} />
        <rect x={10} y={84} width={52} height={1} />
      </g>
      <g fill="#484852">
        <rect x={4} y={53} width={50} height={1} />
        <rect x={3} y={54} width={51} height={1} />
        <rect x={3} y={55} width={1} height={1} />
        <rect x={50} y={55} width={1} height={1} />
        <rect x={53} y={55} width={1} height={3} />
        <rect x={53} y={58} width={2} height={3} />
        <rect x={54} y={61} width={1} height={2} />
        <rect x={54} y={63} width={2} height={2} />
        <rect x={4} y={64} width={1} height={1} />
        <rect x={54} y={65} width={3} height={1} />
        <rect x={55} y={66} width={3} height={1} />
        <rect x={56} y={67} width={1} height={1} />
        <rect x={5} y={65} width={1} height={5} />
        <rect x={6} y={70} width={1} height={1} />
        <rect x={56} y={68} width={2} height={4} />
        <rect x={57} y={72} width={1} height={2} />
        <rect x={7} y={75} width={1} height={1} />
        <rect x={71} y={75} width={1} height={1} />
        <rect x={57} y={74} width={2} height={3} />
        <rect x={69} y={77} width={1} height={1} />
        <rect x={58} y={77} width={1} height={2} />
        <rect x={66} y={80} width={1} height={1} />
        <rect x={58} y={79} width={2} height={3} />
        <rect x={64} y={82} width={1} height={1} />
        <rect x={9} y={84} width={1} height={1} />
        <rect x={62} y={84} width={1} height={1} />
      </g>
      <g fill="#323238">
        <rect x={57} y={67} width={1} height={1} />
        <rect x={71} y={68} width={1} height={1} />
        <rect x={70} y={69} width={2} height={1} />
        <rect x={58} y={70} width={13} height={1} />
        <rect x={58} y={71} width={12} height={1} />
        <rect x={58} y={72} width={11} height={1} />
        <rect x={58} y={73} width={1} height={1} />
        <rect x={63} y={73} width={5} height={1} />
        <rect x={60} y={74} width={7} height={1} />
        <rect x={60} y={75} width={5} height={1} />
        <rect x={59} y={76} width={5} height={2} />
        <rect x={59} y={78} width={4} height={1} />
        <rect x={60} y={79} width={2} height={1} />
        <rect x={60} y={80} width={1} height={1} />
      </g>
      <g fill="#dcdcdc">
        <rect x={21} y={4} width={1} height={26} />
        <rect x={21} y={43} width={1} height={3} />
        <rect x={19} y={46} width={2} height={1} />
        <rect x={16} y={50} width={1} height={1} />
        <rect x={55} y={58} width={5} height={1} />
        <rect x={3} y={59} width={1} height={1} />
        <rect x={55} y={59} width={4} height={1} />
        <rect x={55} y={60} width={3} height={3} />
        <rect x={56} y={63} width={2} height={2} />
        <rect x={21} y={63} width={3} height={3} />
        <rect x={27} y={63} width={3} height={3} />
        <rect x={57} y={65} width={1} height={1} />
        <rect x={30} y={66} width={3} height={3} />
        <rect x={90} y={68} width={1} height={1} />
        <rect x={33} y={69} width={3} height={1} />
        <rect x={83} y={69} width={1} height={1} />
        <rect x={33} y={70} width={4} height={1} />
        <rect x={24} y={69} width={3} height={3} />
        <rect x={33} y={71} width={3} height={1} />
        <rect x={74} y={72} width={1} height={1} />
        <rect x={73} y={73} width={1} height={1} />
        <rect x={6} y={71} width={1} height={4} />
        <rect x={65} y={81} width={1} height={1} />
        <rect x={63} y={83} width={1} height={1} />
      </g>
      </g>
    </Sticker>
  );
}