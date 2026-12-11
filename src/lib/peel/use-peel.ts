"use client";

import { useCallback, useEffect, useRef } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { peelConfig as c } from "./peel.config";

export type UsePeelOptions = {
  /** Allow grabbing and dragging the sticker around before sticking it back down. */
  draggable?: boolean;
};

/**
 * Pointer-tracking 3D peel tilt, dynamic corner hinge, elevation shadow, and sheen vars.
 * Spread `peelStyle` on the same element you attach `ref` to.
 */
export const peelStyle: CSSProperties = {
  transform: `perspective(${c.perspective}px) translate3d(var(--peel-tx, 0px), calc(var(--peel-ty, 0px) + var(--peel-lift, 0) * -${c.lift}px), 0px) rotateX(var(--peel-rx, 0deg)) rotateY(var(--peel-ry, 0deg)) scale(calc(1 + var(--peel-lift, 0) * ${c.scale}))`,
  transformOrigin: "var(--peel-ox, 50%) var(--peel-oy, 50%)",
  filter: `drop-shadow(0px calc(var(--peel-lift, 0) * ${c.liftShadowY}px) calc(var(--peel-lift, 0) * ${c.liftShadowBlur}px) rgba(0, 0, 0, calc(var(--peel-lift, 0) * ${c.liftShadowAlpha})))`,
  willChange: "transform, filter",
};

const SETTLE = `transform ${c.settleMs}ms ${c.settleEase}, filter ${Math.round(c.settleMs * 0.8)}ms ease-out`;

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function usePeel<T extends HTMLElement | SVGElement = SVGSVGElement>(
  enabled = false,
  options: UsePeelOptions = {},
) {
  const { draggable = false } = options;
  const ref = useRef<T>(null);
  const frame = useRef(0);
  const active = useRef(false);
  const tickRef = useRef<FrameRequestCallback>(() => {});

  const state = useRef({
    curRx: 0,
    curRy: 0,
    curLift: 0,
    curOx: 50,
    curOy: 50,
    targetRx: 0,
    targetRy: 0,
    targetLift: 0,
    targetOx: 50,
    targetOy: 50,
    // Optional drag state
    held: false,
    tx: 0,
    ty: 0,
    dragStartX: 0,
    dragStartY: 0,
    dragOrigX: 0,
    dragOrigY: 0,
    lastMoveX: 0,
    lastMoveY: 0,
    lastMoveT: 0,
  });

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const tick = useCallback(() => {
    const el = ref.current;
    if (!el) {
      frame.current = 0;
      return;
    }

    const s = state.current;
    const k = c.smoothing;

    s.curRx += (s.targetRx - s.curRx) * k;
    s.curRy += (s.targetRy - s.curRy) * k;
    s.curLift += (s.targetLift - s.curLift) * k;
    s.curOx += (s.targetOx - s.curOx) * k;
    s.curOy += (s.targetOy - s.curOy) * k;

    const maxDeg = c.maxTilt;
    const tiltMag = Math.min(
      1,
      Math.hypot(s.curRx, s.curRy) / Math.max(0.001, maxDeg),
    );
    const sheenOpacity = smoothstep(0.06, 1, tiltMag) * c.sheenStrength;
    const sheenX = (s.curRy / Math.max(0.001, maxDeg)) * 38;
    const sheenY = (-s.curRx / Math.max(0.001, maxDeg)) * 38;

    el.style.transition = "none";
    el.style.setProperty("--peel-rx", `${s.curRx.toFixed(3)}deg`);
    el.style.setProperty("--peel-ry", `${s.curRy.toFixed(3)}deg`);
    el.style.setProperty("--peel-lift", s.curLift.toFixed(4));
    el.style.setProperty("--peel-ox", `${s.curOx.toFixed(2)}%`);
    el.style.setProperty("--peel-oy", `${s.curOy.toFixed(2)}%`);
    el.style.setProperty("--peel-sheen-opacity", sheenOpacity.toFixed(3));
    el.style.setProperty("--peel-sheen-x", `${sheenX.toFixed(2)}%`);
    el.style.setProperty("--peel-sheen-y", `${sheenY.toFixed(2)}%`);

    const settled =
      Math.abs(s.targetRx - s.curRx) < 0.01 &&
      Math.abs(s.targetRy - s.curRy) < 0.01 &&
      Math.abs(s.targetLift - s.curLift) < 0.005;

    if (active.current || s.held || !settled) {
      frame.current = requestAnimationFrame(tickRef.current);
    } else {
      frame.current = 0;
    }
  }, []);

  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const ensureLoop = useCallback(() => {
    if (!frame.current) {
      frame.current = requestAnimationFrame(tickRef.current);
    }
  }, []);

  const onPointerMove = useCallback(
    (e: PointerEvent) => {
      const el = ref.current;
      const s = state.current;
      if (!enabled || !el || s.held) return;
      if (e.pointerType !== "mouse" && !draggable) return;
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
      const py = (e.clientY - r.top) / r.height - 0.5;

      active.current = true;
      s.targetRx = -py * c.maxTilt * 2;
      s.targetRy = px * c.maxTilt * 2;
      s.targetLift = 1;
      // Shift pivot opposite the cursor so the hovered corner peels up first
      s.targetOx = 50 - px * c.hingeShift * 2;
      s.targetOy = 50 - py * c.hingeShift * 2;
      ensureLoop();
    },
    [enabled, draggable, ensureLoop],
  );

  const onPointerLeave = useCallback(() => {
    const s = state.current;
    if (!enabled || s.held) return;
    active.current = false;
    cancelAnimationFrame(frame.current);
    frame.current = 0;

    s.curRx = 0;
    s.curRy = 0;
    s.curLift = 0;
    s.curOx = 50;
    s.curOy = 50;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetLift = 0;
    s.targetOx = 50;
    s.targetOy = 50;

    const el = ref.current;
    if (!el) return;
    el.style.transition = SETTLE;
    el.style.setProperty("--peel-rx", "0deg");
    el.style.setProperty("--peel-ry", "0deg");
    el.style.setProperty("--peel-lift", "0");
    el.style.setProperty("--peel-ox", "50%");
    el.style.setProperty("--peel-oy", "50%");
    el.style.setProperty("--peel-sheen-opacity", "0");
  }, [enabled]);

  // Optional drag-to-peel handlers (only active when `draggable` is true)
  const onPointerDown = useCallback(
    (e: PointerEvent) => {
      if (!enabled || !draggable) return;
      const el = ref.current;
      if (!el) return;
      e.preventDefault();

      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;

      const s = state.current;
      s.held = true;
      s.dragStartX = e.clientX;
      s.dragStartY = e.clientY;
      s.dragOrigX = s.tx;
      s.dragOrigY = s.ty;
      s.lastMoveX = e.clientX;
      s.lastMoveY = e.clientY;
      s.lastMoveT = performance.now();
      s.targetLift = 1.45;
      s.targetOx = 50 - px * c.hingeShift * 2;
      s.targetOy = 50 - py * c.hingeShift * 2;
      el.style.cursor = "grabbing";
      ensureLoop();
    },
    [enabled, draggable, ensureLoop],
  );

  useEffect(() => {
    if (!enabled || !draggable) return;

    const handleWindowMove = (e: globalThis.PointerEvent) => {
      const s = state.current;
      const el = ref.current;
      if (!s.held || !el) return;

      s.tx = s.dragOrigX + (e.clientX - s.dragStartX);
      s.ty = s.dragOrigY + (e.clientY - s.dragStartY);
      el.style.setProperty("--peel-tx", `${s.tx.toFixed(1)}px`);
      el.style.setProperty("--peel-ty", `${s.ty.toFixed(1)}px`);

      const now = performance.now();
      const dt = Math.max(1, now - s.lastMoveT);
      const vx = ((e.clientX - s.lastMoveX) / dt) * 16;
      const vy = ((e.clientY - s.lastMoveY) / dt) * 16;
      s.lastMoveX = e.clientX;
      s.lastMoveY = e.clientY;
      s.lastMoveT = now;

      const maxDragTilt = c.maxTilt * 1.8;
      s.targetRy = Math.max(-maxDragTilt, Math.min(maxDragTilt, vx * 1.6));
      s.targetRx = Math.max(-maxDragTilt, Math.min(maxDragTilt, -vy * 1.6));
      ensureLoop();
    };

    const handleWindowUp = () => {
      const s = state.current;
      const el = ref.current;
      if (!s.held || !el) return;

      s.held = false;
      active.current = false;
      cancelAnimationFrame(frame.current);
      frame.current = 0;

      s.curRx = 0;
      s.curRy = 0;
      s.curLift = 0;
      s.curOx = 50;
      s.curOy = 50;
      s.targetRx = 0;
      s.targetRy = 0;
      s.targetLift = 0;
      s.targetOx = 50;
      s.targetOy = 50;

      el.style.cursor = "grab";
      el.style.transition = SETTLE;
      el.style.setProperty("--peel-rx", "0deg");
      el.style.setProperty("--peel-ry", "0deg");
      el.style.setProperty("--peel-lift", "0");
      el.style.setProperty("--peel-ox", "50%");
      el.style.setProperty("--peel-oy", "50%");
      el.style.setProperty("--peel-sheen-opacity", "0");
    };

    window.addEventListener("pointermove", handleWindowMove);
    window.addEventListener("pointerup", handleWindowUp);
    return () => {
      window.removeEventListener("pointermove", handleWindowMove);
      window.removeEventListener("pointerup", handleWindowUp);
    };
  }, [enabled, draggable, ensureLoop]);

  return { ref, onPointerMove, onPointerLeave, onPointerDown };
}
