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
  className?: string;
  style?: CSSProperties;
};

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
  className,
  style,
}: StickerProps) {
  const id = useId().replace(/:/g, "");
  const filterId = `diecut-${id}`;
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
      </defs>
      <g filter={`url(#${filterId})`}>
        {src ? <image href={src} width={width} height={height} /> : children}
      </g>
    </svg>
  );
}