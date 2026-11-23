"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { peelStyle, usePeel } from "@/lib/peel/use-peel";

export type StickerProps = {
  /** Accessible description of the sticker. */
  alt: string;
  /** Transparent PNG/WebP cutout. Pass its intrinsic width and height too. */
  src?: string;
  /** Art width in its own units (the viewBox width for SVG children). */
  width?: number;
  /** Art height in its own units. */
  height?: number;
  /** Inline SVG art instead of `src`. */
  children?: ReactNode;
  /** Rendered width in px (or any CSS length). Default 96. */
  size?: number | string;
  /** Die-cut border thickness in art units (scales with size). Default 6. */
  outline?: number;
  /** "square" suits pixel art (default). "round" suits hand-drawn and smooth art. */
  outlineShape?: "square" | "round";
  /** Tilt toward the cursor on hover. Tuned in lib/peel/peel.config.ts. */
  peel?: boolean;
  /** Rotation angle in degrees. Default 0. */
  rotate?: number;
  /** Optional hex color tint (e.g. "#ef4444"). Omit for original colors. */
  color?: string;
  className?: string;
  style?: CSSProperties;
};

function hexToRgb01(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length === 3 && /^[0-9a-f]{3}$/i.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16) / 255;
    const g = parseInt(clean[1] + clean[1], 16) / 255;
    const b = parseInt(clean[2] + clean[2], 16) / 255;
    return [r, g, b];
  }
  if (clean.length === 6 && /^[0-9a-f]{6}$/i.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    return [r, g, b];
  }
  return null;
}

// 24 directions used to grow the silhouette into a round border.
const RING = Array.from({ length: 24 }, (_, i) => [
  Math.cos((i * Math.PI) / 12),
  Math.sin((i * Math.PI) / 12),
]);

/** Wraps any art in a white die-cut border and soft shadow. */
export function Sticker({
  alt,
  src,
  width = 100,
  height = 100,
  children,
  size = 96,
  outline = 6,
  outlineShape = "square",
  peel = false,
  rotate = 0,
  color,
  className,
  style,
}: StickerProps) {
  const id = useId().replace(/:/g, "");
  const filterId = `diecut-${id}`;
  const tintFilterId = `tint-${id}`;
  const tintRgb = color ? hexToRgb01(color) : null;
  const { ref, onPointerMove, onPointerLeave } = usePeel(peel);
  const o = outline;
  const round = outlineShape === "round";

  return (
    <svg
      ref={ref}
      role="img"
      aria-label={alt}
      viewBox={`${-o} ${-o} ${width + o * 2} ${height + o * 2}`}
      className={className}
      style={{
        width: size,
        height: "auto",
        overflow: "visible",
        rotate: rotate ? `${rotate}deg` : undefined,
        ...(peel ? peelStyle : null),
        ...style,
      }}
      onPointerMove={peel ? onPointerMove : undefined}
      onPointerLeave={peel ? onPointerLeave : undefined}
    >
      <defs>
        <filter
          id={filterId}
          filterUnits="userSpaceOnUse"
          x={-o}
          y={-o}
          width={width + o * 2}
          height={height + o * 2}
          colorInterpolationFilters="sRGB"
        >
          {round ? (
            <>
              <feMorphology in="SourceAlpha" operator="dilate" radius={+(o * 0.7).toFixed(2)} result="core" />
              {RING.map(([cx, cy], i) => (
                <feOffset
                  key={i}
                  in="SourceAlpha"
                  dx={+(cx * o).toFixed(2)}
                  dy={+(cy * o).toFixed(2)}
                  result={`r${i}`}
                />
              ))}
              <feMerge result="grown">
                <feMergeNode in="core" />
                {RING.map((_, i) => (
                  <feMergeNode key={i} in={`r${i}`} />
                ))}
              </feMerge>
            </>
          ) : (
            <feMorphology in="SourceAlpha" operator="dilate" radius={o} result="grown" />
          )}
          <feFlood floodColor="#ffffff" result="white" />
          <feComposite in="white" in2="grown" operator="in" result="cut" />
          <feDropShadow
            in="cut"
            dx="0"
            dy="2"
            stdDeviation="2"
            floodColor="#000000"
            floodOpacity="0.18"
            result="cutShadow"
          />
          <feMerge>
            <feMergeNode in="cutShadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {tintRgb && (
          <filter id={tintFilterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values={`${(0.2126 * tintRgb[0]).toFixed(4)} ${(0.7152 * tintRgb[0]).toFixed(4)} ${(0.0722 * tintRgb[0]).toFixed(4)} 0 0 ${(0.2126 * tintRgb[1]).toFixed(4)} ${(0.7152 * tintRgb[1]).toFixed(4)} ${(0.0722 * tintRgb[1]).toFixed(4)} 0 0 ${(0.2126 * tintRgb[2]).toFixed(4)} ${(0.7152 * tintRgb[2]).toFixed(4)} ${(0.0722 * tintRgb[2]).toFixed(4)} 0 0 0 0 0 1 0`}
            />
          </filter>
        )}
      </defs>
      <g filter={`url(#${filterId})`}>
        <g filter={tintRgb ? `url(#${tintFilterId})` : undefined}>
          {src ? <image href={src} width={width} height={height} /> : children}
        </g>
      </g>
    </svg>
  );
}