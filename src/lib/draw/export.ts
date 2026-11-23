import type { Bounds } from "./stroke";

export type DrawnStroke = { id: string; d: string; color: string; bounds: Bounds };

export type ArtBox = { x: number; y: number; width: number; height: number };

/** Tight box around everything drawn, rounded outward to whole units. */
export function getArtBox(strokes: DrawnStroke[]): ArtBox | null {
  if (!strokes.length) return null;
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;
  for (const { bounds: b } of strokes) {
    minX = Math.min(minX, b[0]);
    minY = Math.min(minY, b[1]);
    maxX = Math.max(maxX, b[2]);
    maxY = Math.max(maxY, b[3]);
  }
  const x = Math.floor(minX);
  const y = Math.floor(minY);
  return {
    x,
    y,
    width: Math.max(1, Math.ceil(maxX) - x),
    height: Math.max(1, Math.ceil(maxY) - y),
  };
}

/** Die-cut thickness that looks the same at any drawing size (about 3% of the longer side). */
export function outlineFor(box: ArtBox): number {
  const o = Math.max(box.width, box.height) * 0.03;
  return Math.round(Math.min(12, Math.max(4, o)));
}

/** Round die-cut: a square core plus 24 offset copies, merged. Mirrors <Sticker outlineShape="round">. */
function roundGrowMarkup(o: number): string {
  const ring = Array.from({ length: 24 }, (_, i) => {
    const dx = (Math.cos((i * Math.PI) / 12) * o).toFixed(2);
    const dy = (Math.sin((i * Math.PI) / 12) * o).toFixed(2);
    return `      <feOffset in="SourceAlpha" dx="${dx}" dy="${dy}" result="r${i}" />`;
  });
  const nodes = Array.from({ length: 24 }, (_, i) => `<feMergeNode in="r${i}" />`).join("");
  return `      <feMorphology in="SourceAlpha" operator="dilate" radius="${(o * 0.7).toFixed(2)}" result="core" />
${ring.join("\n")}
      <feMerge result="grown"><feMergeNode in="core" />${nodes}</feMerge>`;
}

const pathsMarkup = (strokes: { d: string; color: string }[], indent: string) =>
  strokes.map((s) => `${indent}<path d="${s.d}" fill="${s.color}" />`).join("\n");

/** Ready-to-paste React component that uses the project's <Sticker> wrapper. */
export function toComponentSource(strokes: DrawnStroke[], name: string): string {
  const box = getArtBox(strokes);
  if (!box) return "";
  const o = outlineFor(box);
  return `import { Sticker, type StickerProps } from "@/components/sticker";

type Props = Omit<StickerProps, "alt" | "width" | "height" | "children"> & {
  alt?: string;
};

export function ${name}({
  alt = "Hand-drawn sticker",
  outline = ${o},
  outlineShape = "round",
  ...rest
}: Props) {
  return (
    <Sticker
      alt={alt}
      width={${box.width}}
      height={${box.height}}
      outline={outline}
      outlineShape={outlineShape}
      {...rest}
    >
      <g transform="translate(${-box.x} ${-box.y})">
${pathsMarkup(strokes, "        ")}
      </g>
    </Sticker>
  );
}
`;
}

/** Standalone SVG with the die-cut border baked in, for use outside React. */
function buildSvg(box: ArtBox, o: number, paths: { d: string; color: string }[]): string {
  const { width: w, height: h } = box;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-o} ${-o} ${w + o * 2} ${h + o * 2}" width="${w + o * 2}" height="${h + o * 2}">
  <defs>
    <filter id="diecut" filterUnits="userSpaceOnUse" x="${-o}" y="${-o}" width="${w + o * 2}" height="${h + o * 2}" color-interpolation-filters="sRGB">
${roundGrowMarkup(o)}
      <feFlood flood-color="#ffffff" result="white" />
      <feComposite in="white" in2="grown" operator="in" result="cut" />
      <feDropShadow in="cut" dx="0" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.18" result="cutShadow" />
      <feMerge><feMergeNode in="cutShadow" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <g filter="url(#diecut)">
    <g transform="translate(${-box.x} ${-box.y})">
${pathsMarkup(paths, "      ")}
    </g>
  </g>
</svg>
`;
}

export function toSvgString(strokes: DrawnStroke[]): string {
  const box = getArtBox(strokes);
  return box ? buildSvg(box, outlineFor(box), strokes) : "";
}

/** Same, for a published sticker. The server already computed its box and border. */
export function artToSvgString(art: {
  box: ArtBox;
  outline: number;
  paths: { d: string; fill: string }[];
}): string {
  return buildSvg(
    art.box,
    art.outline,
    art.paths.map((p) => ({ d: p.d, color: p.fill })),
  );
}