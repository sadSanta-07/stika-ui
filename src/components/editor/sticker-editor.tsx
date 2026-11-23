"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Sticker } from "@/components/sticker";
import { buildStroke, type Point } from "@/lib/draw/stroke";
import {
  getArtBox,
  outlineFor,
  toComponentSource,
  toSvgString,
} from "@/lib/draw/export";
import { PublishPanel } from "./publish-panel";
import { SWATCHES, useEditorStore } from "@/store/editor-store";
import { useLibraryHydration, useLibraryStore } from "@/store/library-store";

const PAD = 400; // drawing pad is 400 x 400 art units

const outlineBtn =
  "inline-flex min-h-11 items-center justify-center rounded-md border-2 border-ink px-4 font-semibold text-ink transition-transform duration-150 ease-ui hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0";

type Live = { points: Point[]; simulate: boolean; color: string; size: number };

function safeName(raw: string) {
  const cleaned = raw.replace(/[^a-zA-Z0-9]/g, "");
  if (!cleaned) return "MyDoodle";
  const pascal = cleaned[0].toUpperCase() + cleaned.slice(1);
  return /^[0-9]/.test(pascal) ? `Sticker${pascal}` : pascal;
}

export function StickerEditor() {
  useLibraryHydration();
  const saveToTray = useLibraryStore((s) => s.save);
  const [saved, setSaved] = useState(false);
  const { strokes, redoStack, color, size, commit, undo, redo, clear, setColor, setSize } =
    useEditorStore();
  const padRef = useRef<SVGSVGElement>(null);
  const [live, setLive] = useState<Live | null>(null);
  const [name, setName] = useState("MyDoodle");
  const [copied, setCopied] = useState<"component" | "svg" | null>(null);

  // Ctrl/Cmd+Z undo, Ctrl/Cmd+Shift+Z or Ctrl+Y redo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      const k = e.key.toLowerCase();
      if (k === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (k === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  const toPoint = (e: { clientX: number; clientY: number; pressure: number }): Point => {
    const r = padRef.current!.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * PAD) / r.width,
      ((e.clientY - r.top) * PAD) / r.height,
      e.pressure || 0.5,
    ];
  };

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setLive({
      points: [toPoint(e)],
      simulate: e.pointerType !== "pen",
      color,
      size,
    });
  };

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!live) return;
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
    const added = events.map(toPoint);
    setLive((l) => (l ? { ...l, points: [...l.points, ...added] } : l));
  };

  const finish = () => {
    if (!live) return;
    const { d, bounds } = buildStroke(live.points, live.size, {
      done: true,
      simulatePressure: live.simulate,
    });
    commit({ id: crypto.randomUUID(), d, color: live.color, bounds });
    setLive(null);
  };

  const liveStroke = live
    ? buildStroke(live.points, live.size, { done: false, simulatePressure: live.simulate })
    : null;

  const box = getArtBox(strokes);
  const componentName = safeName(name);

  const copy = async (kind: "component" | "svg") => {
    const text = kind === "component" ? toComponentSource(strokes, componentName) : toSvgString(strokes);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard blocked: user can use Download instead */
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([toSvgString(strokes)], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${componentName}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <section className="sheet p-4 sm:p-6" aria-label="Drawing pad">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button className={outlineBtn} onClick={undo} disabled={!strokes.length}>
            Undo
          </button>
          <button className={outlineBtn} onClick={redo} disabled={!redoStack.length}>
            Redo
          </button>
          <button className={outlineBtn} onClick={clear} disabled={!strokes.length}>
            Clear
          </button>
        </div>

        <svg
          ref={padRef}
          viewBox={`0 0 ${PAD} ${PAD}`}
          role="img"
          aria-label="Drawing pad. Draw with a mouse, finger, or pen."
          className="aspect-square w-full cursor-crosshair touch-none rounded-md border border-line"
          style={{
            backgroundImage: "radial-gradient(var(--color-line) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finish}
          onPointerCancel={finish}
        >
          {strokes.map((s) => (
            <path key={s.id} d={s.d} fill={s.color} />
          ))}
          {live && liveStroke && <path d={liveStroke.d} fill={live.color} />}
        </svg>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {SWATCHES.map((s) => (
            <button
              key={s.hex}
              aria-label={s.name}
              aria-pressed={color === s.hex}
              onClick={() => setColor(s.hex)}
              className={`h-11 w-11 rounded-full border-2 border-line ${
                color === s.hex ? "ring-2 ring-ink ring-offset-2" : ""
              }`}
              style={{ backgroundColor: s.hex }}
            />
          ))}
          <input
            type="color"
            aria-label="Custom color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-11 w-11 cursor-pointer rounded-full border-2 border-line bg-transparent p-0"
          />
        </div>

        <label className="mt-4 flex items-center gap-3 text-sm font-semibold text-ink-soft">
          Brush {size}
          <input
            type="range"
            min={2}
            max={40}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="accent-accent h-11 flex-1"
          />
        </label>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex min-h-[340px] items-center justify-center">
          {box ? (
            <Sticker
              alt="Preview of your drawing"
              width={box.width}
              height={box.height}
              outline={outlineFor(box)}
              outlineShape="round"
              size={300 * Math.min(1, box.width / box.height)}
              peel
            >
              <g transform={`translate(${-box.x} ${-box.y})`}>
                {strokes.map((s) => (
                  <path key={s.id} d={s.d} fill={s.color} />
                ))}
              </g>
            </Sticker>
          ) : (
            <p className="text-center">Your sticker shows up here as you draw.</p>
          )}
        </div>

        <div className="sheet p-4 sm:p-6">
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink-soft">
            Component name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-11 rounded-sm border border-line px-3 py-2.5 font-mono text-ink"
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="sticker-button" disabled={!box} onClick={() => copy("component")}>
              {copied === "component" ? "Copied" : "Copy component"}
            </button>
            <button className={outlineBtn} disabled={!box} onClick={() => copy("svg")}>
              {copied === "svg" ? "Copied" : "Copy SVG"}
            </button>
            <button className={outlineBtn} disabled={!box} onClick={download}>
              Download SVG
            </button>
            <button
              className={outlineBtn}
              disabled={!box}
              onClick={() => {
                saveToTray(componentName, strokes);
                setSaved(true);
                setTimeout(() => setSaved(false), 1600);
              }}
            >
              {saved ? "Saved to tray" : "Save to tray"}
            </button>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            Saved stickers show up in the <a className="text-sky underline" href="/playground">playground</a> tray.
          </p>
          <PublishPanel strokes={strokes} name={name} />
        </div>
      </section>
    </div>
  );
}