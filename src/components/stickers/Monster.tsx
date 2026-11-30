import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

type MonsterCanColors = {
  castShadow?: string;
  bodyBase: string;
  bodyHighlight: string;
  bodyMidTone: string;
  bodyDeepShadow: string;
  pullTab?: string;
  canOutline?: string;
  clawOutline?: string;
  clawFill: string;
  monsterText?: string;
  energyText?: string;
};

export type MonsterCanProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

type MonsterCanBaseProps = MonsterCanProps & {
  alt: string;
  colors: MonsterCanColors;
};

/**
 * Shared 72x100 crisp pixel grid Monster Energy Can renderer
 * preserving exact geometry, shading bands, 3-claw logo, and lettering.
 */
function MonsterCanBase({
  alt,
  outline = 3,
  colors,
  ...rest
}: MonsterCanBaseProps) {
  const {
    castShadow = "#3a374e",
    bodyBase,
    bodyHighlight,
    bodyMidTone,
    bodyDeepShadow,
    pullTab = "#1c1d26",
    canOutline = "#0e0e14",
    clawOutline = "#12131a",
    clawFill,
    monsterText = "#12131a",
    energyText = "#5b6073",
  } = colors;

  return (
    <Sticker alt={alt} width={72} height={100} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        {/* Cast Shadow at Bottom Right */}
        <g fill={castShadow}>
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

        {/* Can Base Body */}
        <g fill={bodyBase}>
          <rect x={14} y={2} width={22} height={3} />
          <rect x={10} y={5} width={30} height={4} />
          <rect x={6} y={9} width={38} height={5} />
          <rect x={2} y={14} width={46} height={76} />
          <rect x={5} y={90} width={40} height={5} />
          <rect x={10} y={95} width={30} height={3} />
        </g>

        {/* Left & Center-Left Bright Metallic Highlights */}
        <g fill={bodyHighlight}>
          <rect x={14} y={2} width={12} height={2} />
          <rect x={11} y={5} width={14} height={2} />
          <rect x={7} y={10} width={18} height={3} />
          <rect x={4} y={14} width={19} height={75} />
          <rect x={8} y={90} width={16} height={4} />
          <rect x={12} y={95} width={12} height={2} />
        </g>

        {/* Mid-Tone Metallic Shading (Right & Top Lid) */}
        <g fill={bodyMidTone}>
          <rect x={27} y={2} width={10} height={6} />
          <rect x={7} y={5} width={8} height={4} />
          <rect x={34} y={9} width={11} height={5} />
          <rect x={36} y={14} width={12} height={76} />
          <rect x={34} y={90} width={11} height={4} />
        </g>

        {/* Deep Metallic Cylinder Shadow (Right Edge & Lid Recess) */}
        <g fill={bodyDeepShadow}>
          <rect x={9} y={5} width={10} height={3} />
          <rect x={29} y={5} width={11} height={4} />
          <rect x={14} y={8} width={22} height={2} />
          <rect x={41} y={14} width={7} height={76} />
          <rect x={39} y={90} width={6} height={4} />
          <rect x={12} y={95} width={26} height={2} />
        </g>

        {/* Top Pull-Tab & Rim Detail */}
        <g fill={pullTab}>
          <rect x={22} y={5} width={9} height={2} />
          <rect x={18} y={7} width={9} height={2} />
        </g>

        {/* Crisp Black Can Outline */}
        <g fill={canOutline}>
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
        <g fill={clawOutline}>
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

        {/* Monster 3-Claw "M" Logo - Inner Fill */}
        <g fill={clawFill}>
          <rect x={11} y={26} width={3} height={19} />
          <rect x={13} y={45} width={2} height={21} />
          <rect x={23} y={26} width={2} height={43} />
          <rect x={34} y={28} width={4} height={14} />
          <rect x={34} y={42} width={2} height={18} />
        </g>

        {/* "MONSTER" Pixel Text */}
        <g fill={monsterText}>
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
        <g fill={energyText}>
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

/**
 * Original: Pixel White Monster Energy Can (72x100 crisp pixel grid)
 */
export function MonsterWhiteCan({
  alt = "Pixel-art white Monster Energy Ultra can with claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        castShadow: "#3a374e",
        bodyBase: "#e4e6ed",
        bodyHighlight: "#ffffff",
        bodyMidTone: "#b5b9c7",
        bodyDeepShadow: "#7c8196",
        pullTab: "#1c1d26",
        canOutline: "#0e0e14",
        clawOutline: "#12131a",
        clawFill: "#d8dce6",
        monsterText: "#12131a",
        energyText: "#5b6073",
      }}
      {...rest}
    />
  );
}

/**
 * Row 1, Col 1: Pixel Monster Ultra Citron Can (Lemon Yellow + White Claw)
 */
export function MonsterUltraCitronCan({
  alt = "Pixel-art yellow Monster Energy Ultra Citron can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fdf888",
        bodyHighlight: "#fffde0",
        bodyMidTone: "#e6de65",
        bodyDeepShadow: "#c4bb3d",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#5c5824",
      }}
      {...rest}
    />
  );
}

/**
 * Row 1, Col 2: Pixel Monster Ultra Rosa Can (Soft Pink + White Claw)
 */
export function MonsterUltraRosaCan({
  alt = "Pixel-art pink Monster Energy Ultra Rosa can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fc869e",
        bodyHighlight: "#ffdbe5",
        bodyMidTone: "#df6881",
        bodyDeepShadow: "#b8465f",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#632836",
      }}
      {...rest}
    />
  );
}

/**
 * Row 1, Col 3: Pixel Monster Zero Ultra Can (Ice White-Lavender + White Claw)
 */
export function MonsterZeroUltraCan({
  alt = "Pixel-art ice white Monster Energy Zero Ultra can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#e4e5f7",
        bodyHighlight: "#ffffff",
        bodyMidTone: "#c2c3de",
        bodyDeepShadow: "#9697ba",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#555673",
      }}
      {...rest}
    />
  );
}

/**
 * Row 1, Col 4: Pixel Monster Mango Loco Can (Sky Blue + Gold Claw)
 */
export function MonsterMangoLocoCan({
  alt = "Pixel-art sky blue Monster Energy Mango Loco can with gold claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#87c4fb",
        bodyHighlight: "#d6f3ff",
        bodyMidTone: "#63a3e3",
        bodyDeepShadow: "#3f7cbf",
        clawFill: "#faad0b",
        monsterText: "#12131a",
        energyText: "#23466b",
      }}
      {...rest}
    />
  );
}

/**
 * Row 1, Col 5: Pixel Monster Ultra Red Can (Crimson Red + White Claw)
 */
export function MonsterUltraRedCan({
  alt = "Pixel-art red Monster Energy Ultra Red can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fc504a",
        bodyHighlight: "#ffa8b0",
        bodyMidTone: "#d93430",
        bodyDeepShadow: "#a81816",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#591414",
      }}
      {...rest}
    />
  );
}

/**
 * Row 2, Col 1: Pixel Monster Lo-Carb Can (Matte Black + Electric Blue Claw)
 */
export function MonsterLoCarbBlackCan({
  alt = "Pixel-art black Monster Energy Lo-Carb can with electric blue claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        castShadow: "#252433",
        bodyBase: "#2b2a2d",
        bodyHighlight: "#545257",
        bodyMidTone: "#1e1d20",
        bodyDeepShadow: "#131215",
        pullTab: "#09090c",
        canOutline: "#050508",
        clawOutline: "#050508",
        clawFill: "#56bdf8",
        monsterText: "#68676e",
        energyText: "#0a0a0d",
      }}
      {...rest}
    />
  );
}

/**
 * Row 2, Col 2: Pixel Monster Ultra Violet Can (Orchid Purple + White Claw)
 */
export function MonsterUltraVioletCan({
  alt = "Pixel-art purple Monster Energy Ultra Violet can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#df87fc",
        bodyHighlight: "#f6d6ff",
        bodyMidTone: "#bd67dc",
        bodyDeepShadow: "#9444b3",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#4f2261",
      }}
      {...rest}
    />
  );
}

/**
 * Row 2, Col 3: Pixel Monster Pipeline Punch Can (Coral Salmon + Yellow Claw)
 */
export function MonsterPipelinePunchCan({
  alt = "Pixel-art coral Monster Energy Pipeline Punch can with yellow claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fd9987",
        bodyHighlight: "#ffd9d4",
        bodyMidTone: "#df7967",
        bodyDeepShadow: "#b85544",
        clawFill: "#fee050",
        monsterText: "#12131a",
        energyText: "#632d25",
      }}
      {...rest}
    />
  );
}

/**
 * Row 2, Col 4: Pixel Monster Pacific Punch Can (Cream Peach + Crimson Red Claw)
 */
export function MonsterPacificPunchCan({
  alt = "Pixel-art cream peach Monster Energy Pacific Punch can with red claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fed8a7",
        bodyHighlight: "#fff6ea",
        bodyMidTone: "#e2b781",
        bodyDeepShadow: "#bd9059",
        clawFill: "#fb0808",
        monsterText: "#12131a",
        energyText: "#61492c",
      }}
      {...rest}
    />
  );
}

/**
 * Row 2, Col 5: Pixel Monster Ultra Blue Can (Ice Blue + White Claw)
 */
export function MonsterUltraBlueCan({
  alt = "Pixel-art blue Monster Energy Ultra Blue can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#87c9fd",
        bodyHighlight: "#d8f5ff",
        bodyMidTone: "#65a8e0",
        bodyDeepShadow: "#4383bd",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#234769",
      }}
      {...rest}
    />
  );
}

/**
 * Row 3, Col 1: Pixel Monster Ultra Sunrise Can (Tangerine Orange + White Claw)
 */
export function MonsterUltraSunriseCan({
  alt = "Pixel-art orange Monster Energy Ultra Sunrise can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#ffab87",
        bodyHighlight: "#ffe1d4",
        bodyMidTone: "#e48762",
        bodyDeepShadow: "#bd623e",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#663421",
      }}
      {...rest}
    />
  );
}

/**
 * Row 3, Col 2: Pixel Monster Original Green Can (Matte Black + Neon Green Claw)
 */
export function MonsterOriginalGreenCan({
  alt = "Pixel-art black Monster Energy Original can with neon green claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        castShadow: "#252433",
        bodyBase: "#2b2a29",
        bodyHighlight: "#545350",
        bodyMidTone: "#1e1d1c",
        bodyDeepShadow: "#131211",
        pullTab: "#09090b",
        canOutline: "#050507",
        clawOutline: "#050507",
        clawFill: "#03fc04",
        monsterText: "#686765",
        energyText: "#0a0a09",
      }}
      {...rest}
    />
  );
}

/**
 * Row 3, Col 3: Pixel Monster Ultra Strawberry Dreams Can (Bubblegum Pink + White Claw)
 */
export function MonsterUltraStrawberryCan({
  alt = "Pixel-art strawberry pink Monster Energy Ultra can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fc86ba",
        bodyHighlight: "#ffd9ec",
        bodyMidTone: "#dd669b",
        bodyDeepShadow: "#b54477",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#612540",
      }}
      {...rest}
    />
  );
}

/**
 * Row 3, Col 4: Pixel Monster Ultra Fiesta Mango Can (Aqua Turquoise + White Claw)
 */
export function MonsterUltraFiestaCan({
  alt = "Pixel-art aqua turquoise Monster Energy Ultra Fiesta can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#95e0f1",
        bodyHighlight: "#dcf9ff",
        bodyMidTone: "#70bed2",
        bodyDeepShadow: "#4b96a8",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#254f59",
      }}
      {...rest}
    />
  );
}

/**
 * Row 3, Col 5: Pixel Monster Ultra Fantasy Ruby Red Can (Magenta Pink + White Claw)
 */
export function MonsterUltraFantasyRubyCan({
  alt = "Pixel-art magenta pink Monster Energy Ultra Fantasy Ruby Red can with white claw logo",
  outline = 3,
  ...rest
}: MonsterCanProps) {
  return (
    <MonsterCanBase
      alt={alt}
      outline={outline}
      colors={{
        bodyBase: "#fd86d6",
        bodyHighlight: "#ffd6f3",
        bodyMidTone: "#dd64b6",
        bodyDeepShadow: "#b3408e",
        clawFill: "#ffffff",
        monsterText: "#12131a",
        energyText: "#61224d",
      }}
      {...rest}
    />
  );
}

export const MONSTER_CANS = {
  MonsterWhiteCan,
  MonsterUltraCitronCan,
  MonsterUltraRosaCan,
  MonsterZeroUltraCan,
  MonsterMangoLocoCan,
  MonsterUltraRedCan,
  MonsterLoCarbBlackCan,
  MonsterUltraVioletCan,
  MonsterPipelinePunchCan,
  MonsterPacificPunchCan,
  MonsterUltraBlueCan,
  MonsterUltraSunriseCan,
  MonsterOriginalGreenCan,
  MonsterUltraStrawberryCan,
  MonsterUltraFiestaCan,
  MonsterUltraFantasyRubyCan,
};