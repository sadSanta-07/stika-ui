import { Sticker } from "@/components/sticker";

/**
 * 8. Pixel White Monster Energy Can (72x100 crisp pixel grid)
 */
export function MonsterWhiteCan({
  alt = "Pixel-art white Monster Energy Ultra can with claw logo",
  outline = 3,
  ...rest
}) {
  return (
    <Sticker alt={alt} width={72} height={100} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Cast Shadow at Bottom Right */}
        <g fill="#3a374e">
          <rect x={49} y={76} width={11} height={2} />
          <rect x={49} y={78} width={16} height={2} />
          <rect x={49} y={80} width={21} height={4} />
          <rect x={49} y={84} width={19} height={4} />
          <rect x={48} y={88} width={17} height={3} />
          <rect x={45} y={91} width={16} height={3} />
          <rect x={3} y={92} width={3} height={4} />
          <rect x={6} y={94} width={50} height={3} />
          <rect x={11} y={97} width={36} height={2} />
        </g>

        {/* Can Base Silver-White Body */}
        <g fill="#e4e6ed">
          <rect x={14} y={2} width={22} height={3} />
          <rect x={10} y={5} width={30} height={4} />
          <rect x={6} y={9} width={38} height={5} />
          <rect x={2} y={14} width={46} height={76} />
          <rect x={5} y={90} width={40} height={5} />
          <rect x={10} y={95} width={30} height={3} />
        </g>

        {/* Left & Center-Left Bright Metallic Highlights */}
        <g fill="#ffffff">
          <rect x={14} y={2} width={12} height={2} />
          <rect x={11} y={5} width={14} height={2} />
          <rect x={7} y={10} width={18} height={3} />
          <rect x={4} y={14} width={19} height={75} />
          <rect x={8} y={90} width={16} height={4} />
          <rect x={12} y={95} width={12} height={2} />
        </g>

        {/* Mid-Tone Metallic Shading (Right & Top Lid) */}
        <g fill="#b5b9c7">
          <rect x={27} y={2} width={10} height={6} />
          <rect x={7} y={5} width={8} height={4} />
          <rect x={34} y={9} width={11} height={5} />
          <rect x={36} y={14} width={12} height={76} />
          <rect x={34} y={90} width={11} height={4} />
        </g>

        {/* Deep Metallic Cylinder Shadow (Right Edge & Lid Recess) */}
        <g fill="#7c8196">
          <rect x={9} y={5} width={10} height={3} />
          <rect x={29} y={5} width={11} height={4} />
          <rect x={14} y={8} width={22} height={2} />
          <rect x={41} y={14} width={7} height={76} />
          <rect x={39} y={90} width={6} height={4} />
          <rect x={12} y={95} width={26} height={2} />
        </g>

        {/* Top Pull-Tab & Rim Detail */}
        <g fill="#1c1d26">
          <rect x={22} y={5} width={9} height={2} />
          <rect x={18} y={7} width={9} height={2} />
        </g>

        {/* Crisp Black Can Outline */}
        <g fill="#0e0e14">
          <rect x={14} y={0} width={22} height={2} />
          <rect x={10} y={2} width={4} height={2} />
          <rect x={36} y={2} width={4} height={2} />
          <rect x={7} y={4} width={3} height={3} />
          <rect x={40} y={4} width={3} height={3} />
          <rect x={5} y={7} width={2} height={4} />
          <rect x={43} y={7} width={2} height={4} />
          <rect x={10} y={10} width={4} height={2} />
          <rect x={14} y={11} width={22} height={2} />
          <rect x={36} y={10} width={4} height={2} />
          <rect x={3} y={11} width={2} height={3} />
          <rect x={45} y={11} width={2} height={3} />
          <rect x={1} y={14} width={2} height={75} />
          <rect x={47} y={14} width={2} height={75} />
          <rect x={3} y={89} width={2} height={3} />
          <rect x={45} y={89} width={2} height={3} />
          <rect x={5} y={92} width={5} height={2} />
          <rect x={40} y={92} width={5} height={2} />
          <rect x={10} y={94} width={4} height={2} />
          <rect x={36} y={94} width={4} height={2} />
          <rect x={14} y={96} width={22} height={3} />
        </g>

        {/* Monster 3-Claw "M" Logo - Dark Outline */}
        <g fill="#12131a">
          {/* Left Claw */}
          <rect x={6} y={26} width={4} height={2} />
          <rect x={10} y={24} width={4} height={2} />
          <rect x={6} y={28} width={3} height={2} />
          <rect x={9} y={30} width={2} height={15} />
          <rect x={11} y={45} width={2} height={17} />
          <rect x={13} y={62} width={2} height={4} />
          <rect x={15} y={31} width={2} height={36} />
          <rect x={14} y={66} width={2} height={2} />
          {/* Middle Claw */}
          <rect x={17} y={28} width={2} height={3} />
          <rect x={19} y={25} width={3} height={2} />
          <rect x={22} y={24} width={5} height={2} />
          <rect x={27} y={26} width={2} height={4} />
          <rect x={21} y={30} width={2} height={39} />
          <rect x={23} y={69} width={2} height={2} />
          <rect x={25} y={31} width={2} height={40} />
          {/* Right Claw */}
          <rect x={29} y={28} width={5} height={2} />
          <rect x={34} y={26} width={4} height={2} />
          <rect x={38} y={27} width={2} height={15} />
          <rect x={36} y={42} width={2} height={18} />
          <rect x={34} y={60} width={2} height={6} />
          <rect x={32} y={31} width={2} height={34} />
        </g>

        {/* Monster 3-Claw "M" Logo - Silver Inner Fill */}
        <g fill="#d8dce6">
          <rect x={11} y={26} width={3} height={19} />
          <rect x={13} y={45} width={2} height={21} />
          <rect x={23} y={26} width={2} height={43} />
          <rect x={34} y={28} width={4} height={14} />
          <rect x={34} y={42} width={2} height={18} />
        </g>

        {/* "MONSTER" Pixel Text */}
        <g fill="#12131a">
          {/* M */}
          <rect x={4} y={70} width={2} height={8} />
          <rect x={6} y={72} width={1} height={2} />
          <rect x={7} y={73} width={1} height={2} />
          <rect x={8} y={72} width={1} height={2} />
          <rect x={9} y={70} width={2} height={8} />
          {/* O (with slash) */}
          <rect x={13} y={71} width={4} height={2} />
          <rect x={12} y={73} width={2} height={4} />
          <rect x={16} y={73} width={2} height={4} />
          <rect x={13} y={77} width={4} height={2} />
          <rect x={14} y={70} width={2} height={10} />
          {/* N */}
          <rect x={20} y={71} width={2} height={8} />
          <rect x={22} y={73} width={1} height={2} />
          <rect x={23} y={75} width={1} height={2} />
          <rect x={24} y={71} width={2} height={8} />
          {/* S */}
          <rect x={28} y={72} width={4} height={2} />
          <rect x={28} y={74} width={2} height={1} />
          <rect x={28} y={75} width={4} height={2} />
          <rect x={30} y={77} width={2} height={1} />
          <rect x={28} y={78} width={4} height={2} />
          {/* T */}
          <rect x={33} y={72} width={5} height={2} />
          <rect x={35} y={74} width={2} height={6} />
          {/* E */}
          <rect x={39} y={72} width={4} height={2} />
          <rect x={39} y={74} width={2} height={4} />
          <rect x={41} y={75} width={2} height={1} />
          <rect x={39} y={78} width={4} height={2} />
          {/* R */}
          <rect x={44} y={71} width={2} height={8} />
          <rect x={46} y={71} width={2} height={2} />
          <rect x={47} y={73} width={1} height={2} />
          <rect x={46} y={75} width={2} height={2} />
          <rect x={47} y={77} width={2} height={2} />
        </g>

        {/* "ENERGY" Pixel Subtitle */}
        <g fill="#5b6073">
          {/* E */}
          <rect x={9} y={81} width={3} height={1} />
          <rect x={9} y={82} width={1} height={3} />
          <rect x={10} y={83} width={2} height={1} />
          <rect x={9} y={85} width={3} height={1} />
          {/* N */}
          <rect x={14} y={81} width={1} height={5} />
          <rect x={15} y={82} width={1} height={2} />
          <rect x={16} y={81} width={1} height={5} />
          {/* E */}
          <rect x={19} y={81} width={3} height={1} />
          <rect x={19} y={82} width={1} height={3} />
          <rect x={20} y={83} width={2} height={1} />
          <rect x={19} y={85} width={3} height={1} />
          {/* R */}
          <rect x={24} y={81} width={1} height={5} />
          <rect x={25} y={81} width={2} height={1} />
          <rect x={26} y={82} width={1} height={1} />
          <rect x={25} y={83} width={2} height={1} />
          <rect x={26} y={84} width={1} height={2} />
          {/* G */}
          <rect x={29} y={81} width={3} height={1} />
          <rect x={29} y={82} width={1} height={3} />
          <rect x={31} y={83} width={1} height={2} />
          <rect x={29} y={85} width={3} height={1} />
          {/* Y */}
          <rect x={34} y={81} width={1} height={2} />
          <rect x={36} y={81} width={1} height={2} />
          <rect x={35} y={83} width={1} height={3} />
        </g>
      </g>
    </Sticker>
  );
}
