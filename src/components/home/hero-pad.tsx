"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { buildStroke, type Point } from "@/lib/draw/stroke";
import type { DrawnStroke } from "@/lib/draw/export";
import { SWATCHES, useEditorStore } from "@/store/editor-store";

const PAD = 300;
const outlineBtn =
  "inline-flex min-h-11 items-center justify-center rounded-md border-2 border-ink px-4 font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-40";

type Live = { points: Point[]; simulate: boolean; color: string; size: number };

/**
 * A small drawing pad for the home page. It shares its strokes with the full editor, so
 * "Open in the editor" continues exactly where the visitor left off.
 */
export function HeroPad({
  onStick,
  last,
}: {
  onStick: (strokes: DrawnStroke[]) => void;
  last: DrawnStroke[] | null;
}) {
  const { strokes, color, size, commit, undo, clear, setColor, setSize } = useEditorStore();
  // The pad is small, so start with a chunkier brush than the full editor.
  useEffect(() => setSize(16), [setSize]);
  const ref = useRef<SVGSVGElement>(null);
  const [live, setLive] = useState<Live | null>(null);

  const toPoint = (e: { clientX: number; clientY: number; pressure: number }): Point => {
    const r = ref.current!.getBoundingClientRect();
    return [((e.clientX - r.left) * PAD) / r.width, ((e.clientY - r.top) * PAD) / r.height, e.pressure || 0.5];
  };

  const down = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setLive({ points: [toPoint(e)], simulate: e.pointerType !== "pen", color, size });
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (!live) return;
    const evs = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
    const added = evs.map(toPoint);
    setLive((l) => (l ? { ...l, points: [...l.points, ...added] } : l));
  };
  const up = () => {
    if (!live) return;
    const { d, bounds } = buildStroke(live.points, live.size, { done: true, simulatePressure: live.simulate });
    commit({ id: crypto.randomUUID(), d, color: live.color, bounds });
    setLive(null);
  };
  const liveStroke = live ? buildStroke(live.points, live.size, { done: false, simulatePressure: live.simulate }) : null;

  const keepEditing = () => {
    if (last) useEditorStore.setState({ strokes: last, redoStack: [] });
  };

  return (
    <div className="sheet w-full max-w-[380px] p-4">
      <h2 className="text-h3 font-semibold">Try it. Draw anything.</h2>
      <svg
        ref={ref}
        viewBox={`0 0 ${PAD} ${PAD}`}
        role="img"
        aria-label="Drawing pad. Draw with a mouse, finger, or pen."
        className="mt-3 aspect-square w-full cursor-crosshair touch-none rounded-md border border-line"
        style={{ backgroundImage: "radial-gradient(var(--color-line) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {strokes.map((s) => (
          <path key={s.id} d={s.d} fill={s.color} />
        ))}
        {live && liveStroke && <path d={liveStroke.d} fill={live.color} />}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {SWATCHES.slice(0, 6).map((s) => (
          <button
            key={s.hex}
            aria-label={s.name}
            aria-pressed={color === s.hex}
            onClick={() => setColor(s.hex)}
            className={`size-8 rounded-full border-2 border-line ${color === s.hex ? "ring-2 ring-ink ring-offset-2" : ""}`}
            style={{ backgroundColor: s.hex }}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button className={outlineBtn} onClick={undo} disabled={!strokes.length}>
          Undo
        </button>
        <button className={outlineBtn} onClick={clear} disabled={!strokes.length}>
          Clear
        </button>
        <button
          className="sticker-button"
          disabled={!strokes.length}
          onClick={() => {
            onStick(strokes);
            clear();
          }}
        >
          Stick it
        </button>
      </div>

      {last && (
        <p className="mt-3 text-sm text-ink-soft">
          Stuck.{" "}
          <Link href="/draw" onClick={keepEditing} className="font-semibold text-ink underline">
            Open it in the editor
          </Link>{" "}
          to publish it.
        </p>
      )}
    </div>
  );
}