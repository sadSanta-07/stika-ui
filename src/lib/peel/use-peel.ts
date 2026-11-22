"use client";

import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import { peelConfig as c } from "./peel.config";

/**
 * Pointer-tracking tilt. Writes CSS variables straight to the element (no setState,
 * so no re-render per mouse move). Mouse only. Respects prefers-reduced-motion.
 * Spread `peelStyle` on the same element you attach `ref` to.
 */
export const peelStyle = {
  transform: `perspective(${c.perspective}px) rotateX(var(--peel-rx, 0deg)) rotateY(var(--peel-ry, 0deg)) translateY(calc(var(--peel-lift, 0) * -${c.lift}px)) scale(calc(1 + var(--peel-lift, 0) * ${c.scale}))`,
  transformOrigin: "center",
  willChange: "transform",
} as const;

const FOLLOW = `transform ${c.followMs}ms ease-out`;
const SETTLE = `transform ${c.settleMs}ms ${c.settleEase}`;

export function usePeel<T extends HTMLElement | SVGElement = SVGSVGElement>(
  enabled = false,
) {
  const ref = useRef<T>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const apply = useCallback(
    (rx: number, ry: number, lift: number, transition: string) => {
      const el = ref.current;
      if (!el) return;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.transition = transition;
        el.style.setProperty("--peel-rx", `${rx}deg`);
        el.style.setProperty("--peel-ry", `${ry}deg`);
        el.style.setProperty("--peel-lift", String(lift));
      });
    },
    [],
  );

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const el = ref.current;
      if (!enabled || !el || e.pointerType !== "mouse") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
      const py = (e.clientY - r.top) / r.height - 0.5;
      apply(-py * c.maxTilt * 2, px * c.maxTilt * 2, 1, FOLLOW);
    },
    [enabled, apply],
  );

  const onPointerLeave = useCallback(() => {
    if (enabled) apply(0, 0, 0, SETTLE);
  }, [enabled, apply]);

  return { ref, onPointerMove, onPointerLeave };
}