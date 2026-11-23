"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { BookmarkPlus, Check, Copy, Download, Moon, Redo2, Sun, Trash2, Undo2 } from "lucide-react";
import { Sticker } from "@/components/sticker";
import { buildStroke, type Point } from "@/lib/draw/stroke";
import { getArtBox, outlineFor, toComponentSource, toSvgString } from "@/lib/draw/export";
import { PublishPanel } from "./publish-panel";
import { SWATCHES, useEditorStore } from "@/store/editor-store";
import { useLibraryHydration, useLibraryStore } from "@/store/library-store";
import { cn } from "@/lib/utils";

const PAD = 400;

const pillBtn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-foreground micro-transition hover:bg-muted active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40";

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
  const [previewDark, setPreviewDark] = useState(false);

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
      /* clipboard blocked */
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
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      {/* Drawing Pad Card */}
      <section className="paper-card p-4 sm:p-5" aria-label="Drawing pad">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button type="button" className={pillBtn} onClick={undo} disabled={!strokes.length}>
              <Undo2 className="size-3.5" />
              <span>Undo</span>
            </button>
            <button type="button" className={pillBtn} onClick={redo} disabled={!redoStack.length}>
              <Redo2 className="size-3.5" />
              <span>Redo</span>
            </button>
            <button type="button" className={pillBtn} onClick={clear} disabled={!strokes.length}>
              <Trash2 className="size-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <label className="flex items-center gap-2.5 text-xs font-medium text-muted-foreground">
            <span>Brush</span>
            <input
              type="range"
              min={2}
              max={40}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="h-2 w-24 accent-foreground sm:w-28"
            />
            <span className="w-7 text-right font-mono tabular-nums text-foreground">{size}</span>
          </label>
        </div>

        <svg
          ref={padRef}
          viewBox={`0 0 ${PAD} ${PAD}`}
          role="img"
          aria-label="Drawing pad. Draw with a mouse, finger, or pen."
          className="paper-dot-grid aspect-square w-full cursor-crosshair touch-none rounded-2xl border border-border"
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
          {SWATCHES.map((s) => {
            const active = color === s.hex;
            return (
              <button
                key={s.hex}
                type="button"
                aria-label={s.name}
                aria-pressed={active}
                onClick={() => setColor(s.hex)}
                className={cn(
                  "size-8 rounded-full border border-foreground/15 micro-transition hover:scale-110 active:scale-95",
                  active && "ring-2 ring-foreground ring-offset-2",
                )}
                style={{ backgroundColor: s.hex }}
              />
            );
          })}
          <label
            title="Custom color"
            className="relative flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-[10px] font-medium text-muted-foreground hover:bg-muted/80"
          >
            <span>+</span>
            <input
              type="color"
              aria-label="Custom color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>
        </div>
      </section>

      {/* Live Preview & Export Column */}
      <section className="flex flex-col gap-5">
        <div className="paper-card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Die-cut preview</span>
            <button
              type="button"
              onClick={() => setPreviewDark((d) => !d)}
              aria-label="Toggle preview background"
              className="inline-flex size-8 items-center justify-center rounded-xl text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
            >
              {previewDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>

          <div
            className={cn(
              "blueprint-bg flex min-h-[260px] items-center justify-center rounded-2xl border border-border p-6 micro-transition",
              previewDark && "preview-dark",
            )}
          >
            {box ? (
              <Sticker
                alt="Preview of your drawing"
                width={box.width}
                height={box.height}
                outline={outlineFor(box)}
                outlineShape="round"
                size={240 * Math.min(1, box.width / box.height)}
                peel
              >
                <g transform={`translate(${-box.x} ${-box.y})`}>
                  {strokes.map((s) => (
                    <path key={s.id} d={s.d} fill={s.color} />
                  ))}
                </g>
              </Sticker>
            ) : (
              <p className="font-caveat text-2xl text-muted-foreground">
                Your sticker appears here as you draw
              </p>
            )}
          </div>
        </div>

        <div className="paper-card p-4 sm:p-5">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
            <span>Component name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/25"
            />
          </label>

          <div className="mt-3.5 flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
              disabled={!box}
              onClick={() => copy("component")}
            >
              {copied === "component" ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              <span>{copied === "component" ? "Copied" : "Copy component"}</span>
            </button>
            <button type="button" className={pillBtn} disabled={!box} onClick={() => copy("svg")}>
              {copied === "svg" ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              <span>{copied === "svg" ? "Copied" : "Copy SVG"}</span>
            </button>
            <button type="button" className={pillBtn} disabled={!box} onClick={download}>
              <Download className="size-3.5" />
              <span>SVG</span>
            </button>
            <button
              type="button"
              className={pillBtn}
              disabled={!box}
              onClick={() => {
                saveToTray(componentName, strokes);
                setSaved(true);
                setTimeout(() => setSaved(false), 1600);
              }}
            >
              {saved ? <Check className="size-3.5" /> : <BookmarkPlus className="size-3.5" />}
              <span>{saved ? "Saved" : "Save to tray"}</span>
            </button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Saved stickers appear in the{" "}
            <Link className="font-medium text-foreground underline underline-offset-2" href="/playground">
              playground
            </Link>{" "}
            tray.
          </p>

          <PublishPanel strokes={strokes} name={name} />
        </div>
      </section>
    </div>
  );
}
