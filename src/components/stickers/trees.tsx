import type { ComponentProps } from "react";
import { Sticker } from "@/components/sticker";

type TreeColors = {
  shadow?: string;
  outline?: string;
  canopyDark: string;
  canopyLight: string;
  trunkBase?: string;
  trunkHighlight?: string;
};

export type TreeProps = Omit<
  ComponentProps<typeof Sticker>,
  "alt" | "width" | "height" | "children"
> & {
  alt?: string;
};

const DEFAULT_COLORS: TreeColors = {
  shadow: "#b8b6be",
  outline: "#19232c",
  canopyDark: "#2b9a72",
  canopyLight: "#86d97e",
  trunkBase: "#c97856",
  trunkHighlight: "#eba573",
};

/**
 * Row 1, Col 1: Tall Oval Pixel Tree (40x85)
 */
export function TreeTallOval({
  alt = "Pixel-art tall oval tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={40} height={85} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={70} width={5} height={5} />
          <rect x={0} y={75} width={5} height={5} />
          <rect x={35} y={75} width={5} height={5} />
          <rect x={5} y={80} width={30} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={10} y={5} width={5} height={55} />
          <rect x={5} y={10} width={5} height={45} />
          <rect x={15} y={10} width={5} height={10} />
          <rect x={15} y={25} width={5} height={20} />
          <rect x={20} y={35} width={5} height={5} />
          <rect x={15} y={50} width={5} height={15} />
          <rect x={30} y={50} width={5} height={5} />
          <rect x={20} y={55} width={10} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={15} y={5} width={15} height={5} />
          <rect x={20} y={10} width={15} height={25} />
          <rect x={15} y={20} width={5} height={5} />
          <rect x={25} y={35} width={10} height={15} />
          <rect x={20} y={40} width={5} height={15} />
          <rect x={15} y={45} width={5} height={5} />
          <rect x={25} y={50} width={5} height={5} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={15} y={65} width={5} height={10} />
          <rect x={20} y={70} width={5} height={5} />
          <rect x={10} y={75} width={5} height={5} />
          <rect x={25} y={75} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={20} y={60} width={5} height={10} />
          <rect x={25} y={70} width={5} height={5} />
          <rect x={15} y={75} width={10} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={10} y={0} width={20} height={5} />
          <rect x={5} y={5} width={5} height={5} />
          <rect x={30} y={5} width={5} height={5} />
          <rect x={0} y={10} width={5} height={45} />
          <rect x={35} y={10} width={5} height={45} />
          <rect x={5} y={55} width={5} height={5} />
          <rect x={30} y={55} width={5} height={5} />
          <rect x={10} y={60} width={5} height={15} />
          <rect x={25} y={60} width={5} height={10} />
          <rect x={30} y={70} width={5} height={10} />
          <rect x={5} y={75} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 1, Col 2: Slim Cypress Pixel Tree (50x85)
 */
export function TreeSlimCypress({
  alt = "Pixel-art slim cypress tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={50} height={85} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={70} width={5} height={5} />
          <rect x={40} y={70} width={5} height={5} />
          <rect x={0} y={75} width={5} height={5} />
          <rect x={45} y={75} width={5} height={5} />
          <rect x={5} y={80} width={40} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={20} y={5} width={10} height={10} />
          <rect x={15} y={15} width={10} height={15} />
          <rect x={10} y={30} width={10} height={5} />
          <rect x={10} y={35} width={5} height={15} />
          <rect x={35} y={35} width={5} height={5} />
          <rect x={15} y={40} width={5} height={15} />
          <rect x={20} y={45} width={5} height={5} />
          <rect x={35} y={45} width={5} height={5} />
          <rect x={30} y={50} width={5} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={25} y={15} width={10} height={35} />
          <rect x={20} y={30} width={5} height={15} />
          <rect x={35} y={30} width={5} height={5} />
          <rect x={15} y={35} width={5} height={5} />
          <rect x={35} y={40} width={5} height={5} />
          <rect x={20} y={50} width={10} height={10} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={20} y={60} width={10} height={5} />
          <rect x={15} y={65} width={5} height={15} />
          <rect x={20} y={70} width={5} height={5} />
          <rect x={10} y={75} width={5} height={5} />
          <rect x={25} y={75} width={5} height={5} />
          <rect x={35} y={75} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={20} y={65} width={10} height={5} />
          <rect x={25} y={70} width={10} height={5} />
          <rect x={20} y={75} width={5} height={5} />
          <rect x={30} y={75} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={20} y={0} width={10} height={5} />
          <rect x={15} y={5} width={5} height={10} />
          <rect x={30} y={5} width={5} height={10} />
          <rect x={10} y={15} width={5} height={15} />
          <rect x={35} y={15} width={5} height={15} />
          <rect x={5} y={30} width={5} height={20} />
          <rect x={40} y={30} width={5} height={15} />
          <rect x={10} y={50} width={5} height={5} />
          <rect x={35} y={50} width={5} height={5} />
          <rect x={15} y={55} width={5} height={10} />
          <rect x={30} y={55} width={5} height={15} />
          <rect x={10} y={65} width={5} height={10} />
          <rect x={35} y={70} width={5} height={5} />
          <rect x={5} y={75} width={5} height={5} />
          <rect x={40} y={75} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 1, Col 3: Round Oak Pixel Tree with Berries (60x75)
 */
export function TreeRoundOak({
  alt = "Pixel-art round oak tree with red berries",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={60} height={75} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={60} width={5} height={5} />
          <rect x={50} y={60} width={5} height={5} />
          <rect x={0} y={65} width={5} height={5} />
          <rect x={55} y={65} width={5} height={5} />
          <rect x={5} y={70} width={50} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={15} y={5} width={15} height={5} />
          <rect x={35} y={5} width={5} height={5} />
          <rect x={10} y={10} width={15} height={5} />
          <rect x={45} y={10} width={5} height={5} />
          <rect x={5} y={15} width={15} height={5} />
          <rect x={5} y={20} width={5} height={20} />
          <rect x={15} y={20} width={15} height={5} />
          <rect x={10} y={25} width={15} height={20} />
          <rect x={40} y={25} width={5} height={5} />
          <rect x={50} y={25} width={5} height={5} />
          <rect x={25} y={35} width={5} height={5} />
          <rect x={50} y={35} width={5} height={5} />
          <rect x={30} y={40} width={5} height={5} />
          <rect x={15} y={45} width={15} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={30} y={5} width={5} height={30} />
          <rect x={40} y={5} width={5} height={15} />
          <rect x={25} y={10} width={5} height={10} />
          <rect x={35} y={10} width={5} height={40} />
          <rect x={20} y={15} width={5} height={5} />
          <rect x={45} y={15} width={10} height={10} />
          <rect x={25} y={25} width={5} height={10} />
          <rect x={45} y={25} width={5} height={20} />
          <rect x={40} y={30} width={5} height={20} />
          <rect x={50} y={30} width={5} height={5} />
          <rect x={25} y={40} width={5} height={5} />
          <rect x={30} y={45} width={5} height={5} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={10} y={20} width={5} height={5} />
          <rect x={40} y={20} width={5} height={5} />
          <rect x={30} y={35} width={5} height={5} />
          <rect x={20} y={50} width={20} height={5} />
          <rect x={20} y={55} width={15} height={5} />
          <rect x={15} y={60} width={10} height={5} />
          <rect x={35} y={60} width={5} height={5} />
          <rect x={10} y={65} width={10} height={5} />
          <rect x={30} y={65} width={5} height={5} />
          <rect x={45} y={65} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={35} y={55} width={10} height={5} />
          <rect x={25} y={60} width={10} height={5} />
          <rect x={40} y={60} width={5} height={10} />
          <rect x={20} y={65} width={10} height={5} />
          <rect x={35} y={65} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={15} y={0} width={30} height={5} />
          <rect x={10} y={5} width={5} height={5} />
          <rect x={45} y={5} width={5} height={5} />
          <rect x={5} y={10} width={5} height={5} />
          <rect x={50} y={10} width={5} height={5} />
          <rect x={0} y={15} width={5} height={25} />
          <rect x={55} y={15} width={5} height={25} />
          <rect x={5} y={40} width={5} height={5} />
          <rect x={50} y={40} width={5} height={5} />
          <rect x={10} y={45} width={5} height={5} />
          <rect x={45} y={45} width={5} height={5} />
          <rect x={15} y={50} width={5} height={10} />
          <rect x={40} y={50} width={5} height={5} />
          <rect x={45} y={55} width={5} height={10} />
          <rect x={10} y={60} width={5} height={5} />
          <rect x={5} y={65} width={5} height={5} />
          <rect x={50} y={65} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 2, Col 1: Narrow Tapered Pine Pixel Tree (40x85)
 */
export function TreeNarrowPine({
  alt = "Pixel-art narrow tapered pine tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={40} height={85} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={70} width={5} height={5} />
          <rect x={30} y={70} width={5} height={5} />
          <rect x={0} y={75} width={5} height={5} />
          <rect x={35} y={75} width={5} height={5} />
          <rect x={5} y={80} width={30} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={15} y={5} width={10} height={15} />
          <rect x={10} y={20} width={10} height={20} />
          <rect x={25} y={25} width={5} height={5} />
          <rect x={20} y={35} width={5} height={5} />
          <rect x={5} y={40} width={10} height={20} />
          <rect x={25} y={40} width={10} height={5} />
          <rect x={15} y={50} width={5} height={5} />
          <rect x={10} y={60} width={10} height={5} />
          <rect x={25} y={60} width={5} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={20} y={20} width={10} height={5} />
          <rect x={20} y={25} width={5} height={10} />
          <rect x={25} y={30} width={5} height={10} />
          <rect x={15} y={40} width={10} height={10} />
          <rect x={25} y={45} width={10} height={15} />
          <rect x={20} y={50} width={5} height={15} />
          <rect x={15} y={55} width={5} height={5} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={15} y={65} width={5} height={5} />
          <rect x={10} y={75} width={10} height={5} />
          <rect x={25} y={75} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={20} y={65} width={5} height={15} />
          <rect x={15} y={70} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={15} y={0} width={10} height={5} />
          <rect x={10} y={5} width={5} height={15} />
          <rect x={25} y={5} width={5} height={15} />
          <rect x={5} y={20} width={5} height={20} />
          <rect x={30} y={20} width={5} height={20} />
          <rect x={0} y={40} width={5} height={20} />
          <rect x={35} y={40} width={5} height={20} />
          <rect x={5} y={60} width={5} height={5} />
          <rect x={30} y={60} width={5} height={5} />
          <rect x={10} y={65} width={5} height={10} />
          <rect x={25} y={65} width={5} height={10} />
          <rect x={5} y={75} width={5} height={5} />
          <rect x={30} y={75} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 2, Col 2: Square Canopy Pixel Tree (65x85)
 */
export function TreeSquareCanopy({
  alt = "Pixel-art square canopy tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={65} height={85} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={10} y={70} width={5} height={5} />
          <rect x={50} y={70} width={5} height={5} />
          <rect x={5} y={75} width={5} height={5} />
          <rect x={55} y={75} width={5} height={5} />
          <rect x={10} y={80} width={45} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={5} y={5} width={20} height={45} />
          <rect x={40} y={5} width={5} height={5} />
          <rect x={45} y={35} width={5} height={15} />
          <rect x={30} y={40} width={5} height={10} />
          <rect x={50} y={40} width={5} height={10} />
          <rect x={25} y={45} width={5} height={5} />
          <rect x={35} y={45} width={10} height={5} />
          <rect x={55} y={45} width={5} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={25} y={5} width={15} height={35} />
          <rect x={45} y={5} width={15} height={30} />
          <rect x={40} y={10} width={5} height={35} />
          <rect x={50} y={35} width={10} height={5} />
          <rect x={25} y={40} width={5} height={5} />
          <rect x={35} y={40} width={5} height={5} />
          <rect x={55} y={40} width={5} height={5} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={25} y={50} width={15} height={10} />
          <rect x={45} y={50} width={5} height={5} />
          <rect x={25} y={60} width={5} height={20} />
          <rect x={40} y={60} width={5} height={5} />
          <rect x={20} y={65} width={5} height={15} />
          <rect x={30} y={65} width={10} height={5} />
          <rect x={15} y={75} width={5} height={5} />
          <rect x={40} y={75} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={20} y={55} width={5} height={5} />
          <rect x={30} y={60} width={10} height={5} />
          <rect x={45} y={60} width={5} height={5} />
          <rect x={30} y={70} width={15} height={5} />
          <rect x={30} y={75} width={10} height={5} />
          <rect x={45} y={75} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={5} y={0} width={55} height={5} />
          <rect x={0} y={5} width={5} height={45} />
          <rect x={60} y={5} width={5} height={45} />
          <rect x={5} y={50} width={20} height={5} />
          <rect x={40} y={50} width={5} height={10} />
          <rect x={50} y={50} width={10} height={5} />
          <rect x={15} y={55} width={5} height={5} />
          <rect x={45} y={55} width={5} height={5} />
          <rect x={20} y={60} width={5} height={5} />
          <rect x={50} y={60} width={5} height={5} />
          <rect x={15} y={65} width={5} height={10} />
          <rect x={40} y={65} width={10} height={5} />
          <rect x={45} y={70} width={5} height={5} />
          <rect x={10} y={75} width={5} height={5} />
          <rect x={50} y={75} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 2, Col 3: Compact Round Bush Pixel Tree (55x65)
 */
export function TreeCompactBush({
  alt = "Pixel-art compact round bush tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={55} height={65} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={50} width={5} height={5} />
          <rect x={45} y={50} width={5} height={5} />
          <rect x={0} y={55} width={5} height={5} />
          <rect x={50} y={55} width={5} height={5} />
          <rect x={5} y={60} width={45} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={20} y={5} width={15} height={5} />
          <rect x={10} y={10} width={20} height={5} />
          <rect x={35} y={10} width={5} height={5} />
          <rect x={15} y={15} width={10} height={5} />
          <rect x={5} y={20} width={15} height={15} />
          <rect x={25} y={20} width={5} height={5} />
          <rect x={35} y={25} width={5} height={5} />
          <rect x={45} y={30} width={5} height={5} />
          <rect x={10} y={35} width={15} height={10} />
          <rect x={30} y={35} width={5} height={5} />
          <rect x={25} y={40} width={5} height={10} />
          <rect x={40} y={40} width={5} height={5} />
          <rect x={20} y={45} width={5} height={5} />
          <rect x={30} y={45} width={5} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={30} y={10} width={5} height={25} />
          <rect x={40} y={10} width={5} height={30} />
          <rect x={25} y={15} width={5} height={5} />
          <rect x={35} y={15} width={5} height={5} />
          <rect x={20} y={20} width={5} height={10} />
          <rect x={45} y={20} width={5} height={10} />
          <rect x={25} y={25} width={5} height={15} />
          <rect x={35} y={30} width={5} height={15} />
          <rect x={30} y={40} width={5} height={5} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={10} y={15} width={5} height={5} />
          <rect x={35} y={20} width={5} height={5} />
          <rect x={20} y={30} width={5} height={5} />
          <rect x={15} y={50} width={15} height={5} />
          <rect x={35} y={50} width={5} height={5} />
          <rect x={10} y={55} width={10} height={5} />
          <rect x={30} y={55} width={5} height={5} />
          <rect x={40} y={55} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={35} y={45} width={5} height={5} />
          <rect x={30} y={50} width={5} height={5} />
          <rect x={20} y={55} width={10} height={5} />
          <rect x={35} y={55} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={20} y={0} width={15} height={5} />
          <rect x={10} y={5} width={10} height={5} />
          <rect x={35} y={5} width={10} height={5} />
          <rect x={5} y={10} width={5} height={10} />
          <rect x={45} y={10} width={5} height={10} />
          <rect x={0} y={20} width={5} height={15} />
          <rect x={50} y={20} width={5} height={15} />
          <rect x={5} y={35} width={5} height={10} />
          <rect x={45} y={35} width={5} height={10} />
          <rect x={10} y={45} width={10} height={5} />
          <rect x={40} y={45} width={5} height={10} />
          <rect x={10} y={50} width={5} height={5} />
          <rect x={5} y={55} width={5} height={5} />
          <rect x={45} y={55} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 3, Col 1: Lush Tall Oval Pixel Tree (55x90)
 */
export function TreeLushOval({
  alt = "Pixel-art lush oval leafy tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={55} height={90} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={65} width={5} height={5} />
          <rect x={10} y={75} width={5} height={5} />
          <rect x={40} y={75} width={5} height={5} />
          <rect x={5} y={80} width={5} height={5} />
          <rect x={45} y={80} width={5} height={5} />
          <rect x={10} y={85} width={35} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={15} y={5} width={10} height={15} />
          <rect x={30} y={5} width={5} height={5} />
          <rect x={10} y={10} width={5} height={55} />
          <rect x={25} y={15} width={5} height={5} />
          <rect x={15} y={20} width={5} height={50} />
          <rect x={40} y={20} width={5} height={10} />
          <rect x={5} y={25} width={5} height={35} />
          <rect x={45} y={25} width={5} height={5} />
          <rect x={20} y={40} width={5} height={10} />
          <rect x={40} y={40} width={5} height={5} />
          <rect x={25} y={45} width={5} height={5} />
          <rect x={45} y={45} width={5} height={5} />
          <rect x={45} y={60} width={5} height={5} />
          <rect x={30} y={65} width={5} height={5} />
          <rect x={40} y={65} width={5} height={5} />
          <rect x={25} y={70} width={5} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={25} y={5} width={5} height={10} />
          <rect x={35} y={5} width={5} height={55} />
          <rect x={30} y={10} width={5} height={55} />
          <rect x={40} y={10} width={5} height={10} />
          <rect x={20} y={20} width={10} height={20} />
          <rect x={40} y={30} width={10} height={10} />
          <rect x={25} y={40} width={5} height={5} />
          <rect x={45} y={40} width={5} height={5} />
          <rect x={40} y={45} width={5} height={20} />
          <rect x={20} y={50} width={10} height={10} />
          <rect x={45} y={50} width={5} height={10} />
          <rect x={25} y={60} width={5} height={10} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={20} y={60} width={5} height={25} />
          <rect x={35} y={60} width={5} height={5} />
          <rect x={30} y={70} width={5} height={10} />
          <rect x={25} y={75} width={5} height={5} />
          <rect x={15} y={80} width={5} height={5} />
          <rect x={35} y={80} width={5} height={5} />
        </g>
        <rect x={25} y={80} width={10} height={5} fill={c.trunkHighlight} />
        <g fill={c.outline}>
          <rect x={15} y={0} width={25} height={5} />
          <rect x={10} y={5} width={5} height={5} />
          <rect x={40} y={5} width={5} height={5} />
          <rect x={5} y={10} width={5} height={15} />
          <rect x={45} y={10} width={5} height={15} />
          <rect x={0} y={25} width={5} height={35} />
          <rect x={50} y={25} width={5} height={40} />
          <rect x={5} y={60} width={5} height={5} />
          <rect x={10} y={65} width={5} height={5} />
          <rect x={35} y={65} width={5} height={15} />
          <rect x={45} y={65} width={5} height={5} />
          <rect x={15} y={70} width={5} height={10} />
          <rect x={40} y={70} width={5} height={5} />
          <rect x={10} y={80} width={5} height={5} />
          <rect x={40} y={80} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 3, Col 2: Twin-Canopy Bonsai Pixel Tree (70x75)
 */
export function TreeTwinCanopy({
  alt = "Pixel-art twin canopy bonsai tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={70} height={75} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={15} y={60} width={5} height={5} />
          <rect x={55} y={60} width={5} height={5} />
          <rect x={10} y={65} width={5} height={5} />
          <rect x={60} y={65} width={5} height={5} />
          <rect x={15} y={70} width={45} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={30} y={5} width={15} height={10} />
          <rect x={45} y={10} width={10} height={5} />
          <rect x={30} y={15} width={10} height={10} />
          <rect x={40} y={20} width={10} height={5} />
          <rect x={5} y={25} width={10} height={25} />
          <rect x={35} y={25} width={10} height={10} />
          <rect x={15} y={30} width={5} height={5} />
          <rect x={45} y={30} width={20} height={5} />
          <rect x={15} y={45} width={20} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={45} y={5} width={20} height={5} />
          <rect x={55} y={10} width={10} height={20} />
          <rect x={40} y={15} width={15} height={5} />
          <rect x={50} y={20} width={5} height={10} />
          <rect x={15} y={25} width={20} height={5} />
          <rect x={45} y={25} width={5} height={5} />
          <rect x={20} y={30} width={15} height={15} />
          <rect x={15} y={35} width={5} height={10} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={35} y={35} width={5} height={10} />
          <rect x={50} y={35} width={5} height={15} />
          <rect x={45} y={45} width={5} height={5} />
          <rect x={20} y={50} width={25} height={5} />
          <rect x={25} y={55} width={15} height={5} />
          <rect x={25} y={60} width={5} height={10} />
          <rect x={45} y={60} width={5} height={5} />
          <rect x={20} y={65} width={5} height={5} />
          <rect x={30} y={65} width={10} height={5} />
          <rect x={50} y={65} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={40} y={40} width={5} height={10} />
          <rect x={45} y={50} width={5} height={5} />
          <rect x={40} y={55} width={5} height={15} />
          <rect x={30} y={60} width={10} height={5} />
          <rect x={45} y={65} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={30} y={0} width={35} height={5} />
          <rect x={25} y={5} width={5} height={20} />
          <rect x={65} y={5} width={5} height={30} />
          <rect x={5} y={20} width={20} height={5} />
          <rect x={0} y={25} width={5} height={25} />
          <rect x={40} y={35} width={10} height={5} />
          <rect x={55} y={35} width={10} height={5} />
          <rect x={45} y={40} width={5} height={5} />
          <rect x={55} y={40} width={5} height={5} />
          <rect x={35} y={45} width={5} height={5} />
          <rect x={5} y={50} width={15} height={5} />
          <rect x={50} y={50} width={5} height={5} />
          <rect x={20} y={55} width={5} height={10} />
          <rect x={45} y={55} width={5} height={5} />
          <rect x={50} y={60} width={5} height={5} />
          <rect x={15} y={65} width={5} height={5} />
          <rect x={55} y={65} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

/**
 * Row 3, Col 3: Slender Spire Conifer Pixel Tree (50x85)
 */
export function TreeSlenderSpire({
  alt = "Pixel-art slender spire conifer tree",
  outline = 3,
  ...rest
}: TreeProps) {
  const c = DEFAULT_COLORS;
  return (
    <Sticker alt={alt} width={50} height={85} outline={outline} {...rest}>
      <g shapeRendering="crispEdges">
        <g fill={c.shadow}>
          <rect x={5} y={70} width={5} height={5} />
          <rect x={40} y={70} width={5} height={5} />
          <rect x={0} y={75} width={5} height={5} />
          <rect x={45} y={75} width={5} height={5} />
          <rect x={5} y={80} width={40} height={5} />
        </g>
        <g fill={c.canopyDark}>
          <rect x={20} y={5} width={10} height={15} />
          <rect x={15} y={20} width={10} height={5} />
          <rect x={15} y={25} width={5} height={30} />
          <rect x={20} y={30} width={5} height={15} />
          <rect x={10} y={45} width={5} height={25} />
          <rect x={20} y={50} width={5} height={5} />
          <rect x={15} y={60} width={5} height={15} />
          <rect x={20} y={65} width={5} height={5} />
          <rect x={35} y={65} width={5} height={5} />
          <rect x={30} y={70} width={5} height={5} />
        </g>
        <g fill={c.canopyLight}>
          <rect x={25} y={20} width={10} height={45} />
          <rect x={20} y={25} width={5} height={5} />
          <rect x={20} y={45} width={5} height={5} />
          <rect x={35} y={45} width={5} height={20} />
          <rect x={15} y={55} width={10} height={5} />
          <rect x={20} y={60} width={5} height={5} />
          <rect x={30} y={65} width={5} height={5} />
        </g>
        <g fill={c.trunkBase}>
          <rect x={25} y={65} width={5} height={5} />
          <rect x={20} y={70} width={5} height={5} />
          <rect x={10} y={75} width={10} height={5} />
          <rect x={25} y={75} width={5} height={5} />
          <rect x={35} y={75} width={5} height={5} />
        </g>
        <g fill={c.trunkHighlight}>
          <rect x={25} y={70} width={5} height={5} />
          <rect x={20} y={75} width={5} height={5} />
          <rect x={30} y={75} width={5} height={5} />
        </g>
        <g fill={c.outline}>
          <rect x={20} y={0} width={10} height={5} />
          <rect x={15} y={5} width={5} height={15} />
          <rect x={30} y={5} width={5} height={15} />
          <rect x={10} y={20} width={5} height={25} />
          <rect x={35} y={20} width={5} height={25} />
          <rect x={5} y={45} width={5} height={25} />
          <rect x={40} y={45} width={5} height={25} />
          <rect x={10} y={70} width={5} height={5} />
          <rect x={35} y={70} width={5} height={5} />
          <rect x={5} y={75} width={5} height={5} />
          <rect x={40} y={75} width={5} height={5} />
        </g>
      </g>
    </Sticker>
  );
}

export const TREES = {
  TreeTallOval,
  TreeSlimCypress,
  TreeRoundOak,
  TreeCompactBush,
  TreeNarrowPine,
  TreeSquareCanopy,
  TreeLushOval,
  TreeTwinCanopy,
  TreeSlenderSpire,
};