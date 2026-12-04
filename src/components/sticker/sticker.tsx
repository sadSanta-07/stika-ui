
"use client";

import {
  useId,
  useRef,
  type CSSProperties,
  type ReactNode,
  type KeyboardEvent,
} from "react";

import { peelConfig } from "@/lib/peel/peel.config";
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
  /** Lighting reflection mode when `peel` is enabled. */
  sheen?: "sheen" | "holo" | "none";
  /** Allow grabbing and dragging the sticker around. */
  draggable?: boolean;
  /** Rotation angle in degrees. Default 0. */
  rotate?: number;
  /** Optional hex color tint (e.g. "#ef4444"). Omit for original colors. */
  color?: string;
  className?: string;
  style?: CSSProperties;
  /** Allow clicking the sticker to trigger a 360° spin. */
  spinOnClick?: boolean;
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
  sheen = peelConfig.sheenMode,
  draggable = false,
  rotate = 0,
  color,
  className,
  style,
  spinOnClick = false,
}: StickerProps) {
  const id = useId().replace(/:/g, "");
  const filterId = `diecut-${id}`;
  const tintFilterId = `tint-${id}`;
  const artId = `art-${id}`;
  const maskId = `mask-${id}`;
  const alphaFilterId = `alpha-${id}`;
  const gradId = `grad-${id}`;

  const tintRgb = color ? hexToRgb01(color) : null;

  const { ref, onPointerMove, onPointerLeave, onPointerDown } = usePeel(
    peel,
    { draggable },
  );

  const wrapperRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<Animation | null>(null);

  const o = outline;
  const round = outlineShape === "round";
  const showSheen = peel && sheen !== "none";

  const artNode = src ? (
    <image href={src} width={width} height={height} />
  ) : (
    children
  );

  function handleSpin() {
    const element = wrapperRef.current;

    if (!spinOnClick || !element) return;

    // Ignore additional clicks until the current spin finishes.
    if (animationRef.current?.playState === "running") return;

    // Respect reduced-motion preferences.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Prevent a finished animation from being reused.
    animationRef.current?.cancel();

    animationRef.current = element.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(360deg)" },
      ],
      {
        duration: 650,
        easing: "ease-in-out",
      },
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    handleSpin();
  }

  return (
    <span
      ref={wrapperRef}
      role={spinOnClick ? "button" : undefined}
      tabIndex={spinOnClick ? 0 : undefined}
      aria-label={spinOnClick ? `Spin ${alt}` : undefined}
      onClick={spinOnClick ? handleSpin : undefined}
      onKeyDown={spinOnClick ? handleKeyDown : undefined}
      style={{
        display: "inline-block",
        lineHeight: 0,
        verticalAlign: "middle",
        transformOrigin: "center center",
        cursor: spinOnClick ? "pointer" : "inherit",
      }}
    >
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
          cursor: peel && draggable ? "grab" : undefined,
          touchAction: peel && draggable ? "none" : undefined,
          rotate: rotate ? `${rotate}deg` : undefined,
          ...(peel ? peelStyle : null),
          ...style,
        }}
        onPointerMove={peel ? onPointerMove : undefined}
        onPointerLeave={peel ? onPointerLeave : undefined}
        onPointerDown={peel && draggable ? onPointerDown : undefined}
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
                <feMorphology
                  in="SourceAlpha"
                  operator="dilate"
                  radius={+(o * 0.7).toFixed(2)}
                  result="core"
                />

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
              <feMorphology
                in="SourceAlpha"
                operator="dilate"
                radius={o}
                result="grown"
              />
            )}

            <feFlood floodColor="#ffffff" result="white" />
            <feComposite
              in="white"
              in2="grown"
              operator="in"
              result="cut"
            />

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

          {showSheen && (
            <>
              <g id={artId}>{artNode}</g>

              {/* Converts art into pure white with original alpha for masking. */}
              <filter id={alphaFilterId} colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"
                />
              </filter>

              <mask id={maskId}>
                <g filter={`url(#${alphaFilterId})`}>
                  <use href={`#${artId}`} />
                </g>
              </mask>

              {sheen === "holo" ? (
                <linearGradient
                  id={gradId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ff4d4d" stopOpacity="0" />
                  <stop offset="22%" stopColor="#ff4d4d" stopOpacity="0.85" />
                  <stop offset="38%" stopColor="#ffd633" stopOpacity="0.9" />
                  <stop offset="52%" stopColor="#33ff99" stopOpacity="0.9" />
                  <stop offset="68%" stopColor="#3399ff" stopOpacity="0.9" />
                  <stop offset="82%" stopColor="#cc66ff" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#cc66ff" stopOpacity="0" />
                </linearGradient>
              ) : (
                <linearGradient
                  id={gradId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="20%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="80%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              )}
            </>
          )}
        </defs>

        <g filter={`url(#${filterId})`}>
          <g filter={tintRgb ? `url(#${tintFilterId})` : undefined}>
            {showSheen ? <use href={`#${artId}`} /> : artNode}
          </g>

          {showSheen && (
            <g mask={`url(#${maskId})`} style={{ pointerEvents: "none" }}>
              <rect
                x={-width * 0.5}
                y={-height * 0.5}
                width={width * 2}
                height={height * 2}
                fill={`url(#${gradId})`}
                style={{
                  mixBlendMode: sheen === "holo" ? "color-dodge" : "overlay",
                  opacity: "var(--peel-sheen-opacity, 0)",
                  transform:
                    "translate(var(--peel-sheen-x, 0%), var(--peel-sheen-y, 0%))",
                }}
              />
            </g>
          )}
        </g>
      </svg>
    </span>
  );
}
