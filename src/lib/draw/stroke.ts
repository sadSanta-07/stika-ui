import { getStroke } from "perfect-freehand";

/** x, y, pressure (0-1) */
export type Point = [number, number, number];

export type Bounds = [minX: number, minY: number, maxX: number, maxY: number];

/** Turn the outline polygon from perfect-freehand into a smooth SVG path. */
function outlineToPath(outline: number[][]): string {
  if (!outline.length) return "";
  const f = (n: number) => n.toFixed(1);
  const parts: string[] = [`M${f(outline[0][0])} ${f(outline[0][1])}Q`];
  for (let i = 0; i < outline.length; i++) {
    const [x0, y0] = outline[i];
    const [x1, y1] = outline[(i + 1) % outline.length];
    parts.push(`${f(x0)} ${f(y0)} ${f((x0 + x1) / 2)} ${f((y0 + y1) / 2)}`);
  }
  return parts.join(" ") + "Z";
}

export function buildStroke(
  points: Point[],
  size: number,
  opts: { done: boolean; simulatePressure: boolean },
): { d: string; bounds: Bounds } {
  const outline = getStroke(points, {
    size,
    thinning: 0.5,
    smoothing: 0.6,
    streamline: 0.5,
    simulatePressure: opts.simulatePressure,
    last: opts.done,
  });
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;
  for (const [x, y] of outline) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { d: outlineToPath(outline), bounds: [minX, minY, maxX, maxY] };
}