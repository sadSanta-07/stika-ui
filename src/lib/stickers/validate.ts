import { z } from "zod";
import { sanitizeSvgForPublishing } from "./sanitize-svg";
import { optimizeStickerSvg } from "./optimize-svg";

export const MAX_STROKES = 200;
export const MAX_PATH_CHARS = 40_000;
export const MAX_TOTAL_CHARS = 400_000;
export const COORD_MIN = -100;
export const COORD_MAX = 600;

const NUM = String.raw`-?\d{1,4}(?:\.\d{1,2})?`;
const PATH_RE = new RegExp(`^M${NUM} ${NUM}Q(?: ${NUM})+Z$`);
const COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function pathNumbers(d: string): number[] {
  return d.slice(1, -1).replace("Q", " ").trim().split(/\s+/).map(Number);
}

function pathGeometryOk(d: string): boolean {
  const n = pathNumbers(d);
  if (n.length < 6 || (n.length - 2) % 4 !== 0) return false;
  return n.every((v) => Number.isFinite(v) && v >= COORD_MIN && v <= COORD_MAX);
}

export function boundsOfPath(d: string): [number, number, number, number] {
  const n = pathNumbers(d);
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;

  for (let i = 0; i + 1 < n.length; i += 2) {
    minX = Math.min(minX, n[i]);
    maxX = Math.max(maxX, n[i]);
    minY = Math.min(minY, n[i + 1]);
    maxY = Math.max(maxY, n[i + 1]);
  }

  return [minX, minY, maxX, maxY];
}

const drawingSchema = z.object({
  type: z.literal("drawing").optional(),
  strokes: z
    .array(
      z.object({
        d: z
          .string()
          .max(MAX_PATH_CHARS)
          .regex(PATH_RE, "invalid path")
          .refine(pathGeometryOk, "invalid path geometry"),
        color: z.string().regex(COLOR_RE, "invalid color"),
      }),
    )
    .min(1)
    .max(MAX_STROKES)
    .refine(
      (s) => s.reduce((t, x) => t + x.d.length, 0) <= MAX_TOTAL_CHARS,
      "drawing too large",
    ),
});

const svgSchema = z.object({
  type: z.literal("svg"),
  svg: z
    .string()
    .min(1)
    .transform((raw, ctx) => {
      try {
        const sanitized = sanitizeSvgForPublishing(raw);
        const optimized = optimizeStickerSvg(sanitized.svg);
        const finalSvg = sanitizeSvgForPublishing(optimized);

        if (Buffer.byteLength(finalSvg.svg, "utf8") > 250_000) {
          throw new Error("The optimized SVG is too large.");
        }

        return finalSvg;
      } catch (error) {
        ctx.addIssue({
          code: "custom",
          message: error instanceof Error ? error.message : "Invalid SVG.",
        });
        return z.NEVER;
      }
    }),
});

export const publishSchema = z
  .object({
    name: z.string().trim().min(1).max(40),
    handle: z.string().max(40).optional(),
  })
  .and(
    z.discriminatedUnion("type", [
      drawingSchema.extend({ type: z.literal("drawing") }),
      svgSchema,
    ]),
  )
  .or(
    z.object({
      name: z.string().trim().min(1).max(40),
      handle: z.string().max(40).optional(),
      strokes: drawingSchema.shape.strokes,
      type: z.undefined().optional(),
    }),
  );

export type PublishInput = z.infer<typeof publishSchema>;

const RESERVED = new Set([
  "admin",
  "api",
  "app",
  "about",
  "docs",
  "help",
  "login",
  "logout",
  "me",
  "null",
  "official",
  "root",
  "s",
  "settings",
  "signin",
  "signup",
  "stika",
  "sticker",
  "stickers",
  "support",
  "undefined",
  "www",
]);

const HANDLE_RE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;

export function normalizeHandle(raw: string): string | null {
  const h = raw.trim().toLowerCase();
  return HANDLE_RE.test(h) && !RESERVED.has(h) ? h : null;
}

export function slugify(name: string): string {
  const s = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/, "");

  return s || "sticker";
}
