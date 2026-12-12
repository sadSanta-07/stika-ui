"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  FileImage,
  Moon,
  Redo2,
  Sun,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import { Sticker } from "@/components/sticker";
import { buildStroke, type Point } from "@/lib/draw/stroke";
import {
  getArtBox,
  outlineFor,
  toComponentSource,
  toSvgString,
} from "@/lib/draw/export";
import {
  sanitizeImportedSvg,
  toDieCutSvgString,
  type ImportedSvg,
} from "@/lib/draw/import-svg";
import { PublishPanel } from "./publish-panel";
import { SWATCHES, useEditorStore } from "@/store/editor-store";
import { useLibraryHydration, useLibraryStore } from "@/store/library-store";
import { cn } from "@/lib/utils";

const PAD = 400;

const pillBtn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-foreground micro-transition hover:bg-muted active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40";

type Live = {
  points: Point[];
  simulate: boolean;
  color: string;
  size: number;
};

type Source = "drawing" | "svg";

function safeName(raw: string) {
  const cleaned = raw.replace(/[^a-zA-Z0-9]/g, "");
  if (!cleaned) return "MyDoodle";
  const pascal = cleaned[0].toUpperCase() + cleaned.slice(1);
  return /^[0-9]/.test(pascal) ? `Sticker${pascal}` : pascal;
}

export function StickerEditor() {
  useLibraryHydration();

  const saveToTray = useLibraryStore((s) => s.save);
  const saveSvgToTray = useLibraryStore((s) => s.saveSvg);

  const [saved, setSaved] = useState(false);
  const [activeSource, setActiveSource] = useState<Source>("drawing");
  const [importedSvg, setImportedSvg] = useState<ImportedSvg | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const {
    strokes,
    redoStack,
    color,
    size,
    commit,
    undo,
    redo,
    clear,
    setColor,
    setSize,
  } = useEditorStore();

  const padRef = useRef<SVGSVGElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const toPoint = (e: {
    clientX: number;
    clientY: number;
    pressure: number;
  }): Point => {
    const r = padRef.current!.getBoundingClientRect();

    return [
      ((e.clientX - r.left) * PAD) / r.width,
      ((e.clientY - r.top) * PAD) / r.height,
      e.pressure || 0.5,
    ];
  };

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    setActiveSource("drawing");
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

    commit({
      id: crypto.randomUUID(),
      d,
      color: live.color,
      bounds,
    });

    setLive(null);
  };

  const liveStroke = live
    ? buildStroke(live.points, live.size, {
      done: false,
      simulatePressure: live.simulate,
    })
    : null;

  const box = getArtBox(strokes);
  const componentName = safeName(name);

  const hasArtwork =
    activeSource === "svg" ? importedSvg !== null : box !== null;

  const svgExport =
    activeSource === "svg" && importedSvg
      ? toDieCutSvgString(
        importedSvg.svg,
        importedSvg.width,
        importedSvg.height,
      )
      : toSvgString(strokes);

  const importSvg = async (file: File) => {
    setImportError(null);

    if (
      !file.name.toLowerCase().endsWith(".svg") &&
      file.type !== "image/svg+xml"
    ) {
      setImportError("Please select an SVG file.");
      return;
    }

    try {
      const raw = await file.text();
      const result = sanitizeImportedSvg(raw);

      setImportedSvg(result);
      setActiveSource("svg");

      const fileName = file.name.replace(/\.svg$/i, "");
      setName(fileName || "ImportedSticker");
    } catch (error) {
      setImportError(
        error instanceof Error
          ? error.message
          : "Could not import this SVG file.",
      );
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeImportedSvg = () => {
    setImportedSvg(null);
    setImportError(null);
    setActiveSource("drawing");
  };

  const copy = async (kind: "component" | "svg") => {
    if (kind === "component" && activeSource === "svg") return;

    const text =
      kind === "component"
        ? toComponentSource(strokes, componentName)
        : svgExport;

    try {
      await navigator.clipboard.writeText(text);
      posthog.capture("sticker_exported", {
        export_format: kind === "component" ? "component" : "svg_copy",
        artwork_source: activeSource,
      });
      setCopied(kind);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      // Clipboard access may be blocked by the browser.
    }
  };

  const download = () => {
    const url = URL.createObjectURL(
      new Blob([svgExport], { type: "image/svg+xml" }),
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = `${componentName}.svg`;
    a.click();

    URL.revokeObjectURL(url);
    posthog.capture("sticker_exported", {
      export_format: "svg_download",
      artwork_source: activeSource,
    });
  };

  const saveSticker = () => {
    if (activeSource === "svg" && importedSvg) {
      saveSvgToTray(
        componentName,
        importedSvg.svg,
        importedSvg.width,
        importedSvg.height,
      );
    } else if (box) {
      saveToTray(componentName, strokes);
    }

    posthog.capture("sticker_saved_to_tray", {
      artwork_source: activeSource,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      {/* Drawing Pad Card */}
      <section className="paper-card p-4 sm:p-5" aria-label="Drawing pad">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className={pillBtn}
              onClick={() => {
                setActiveSource("drawing");
                undo();
              }}
              disabled={!strokes.length}
            >
              <Undo2 className="size-3.5" />
              <span>Undo</span>
            </button>

            <button
              type="button"
              className={pillBtn}
              onClick={() => {
                setActiveSource("drawing");
                redo();
              }}
              disabled={!redoStack.length}
            >
              <Redo2 className="size-3.5" />
              <span>Redo</span>
            </button>

            <button
              type="button"
              className={pillBtn}
              onClick={() => {
                setActiveSource("drawing");
                clear();
              }}
              disabled={!strokes.length}
            >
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
            <span className="w-7 text-right font-mono tabular-nums text-foreground">
              {size}
            </span>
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

          {live && liveStroke && (
            <path d={liveStroke.d} fill={live.color} />
          )}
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
                onClick={() => {
                  setActiveSource("drawing");
                  setColor(s.hex);
                }}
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
              onChange={(e) => {
                setActiveSource("drawing");
                setColor(e.target.value);
              }}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-foreground">
                Import existing artwork
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Bring an SVG into the editor as a separate sticker.
              </p>
            </div>

            <button
              type="button"
              className={pillBtn}
              onClick={() => fileInputRef.current?.click()}
            >
              <FileImage className="size-3.5" />
              <span>Import SVG</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".svg,image/svg+xml"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void importSvg(file);
              }}
            />
          </div>

          {importError && (
            <p role="alert" className="mt-3 text-xs text-destructive">
              {importError}
            </p>
          )}

          {importedSvg && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2">
              <div className="min-w-0">
                <p className="text-xs font-medium text-foreground">
                  SVG imported
                </p>
                <p className="text-xs text-muted-foreground">
                  {importedSvg.width} × {importedSvg.height} units
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={pillBtn}
                  onClick={() => setActiveSource("svg")}
                >
                  Use imported SVG
                </button>

                <button
                  type="button"
                  aria-label="Remove imported SVG"
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                  onClick={removeImportedSvg}
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Live Preview & Export Column */}
      <section className="flex flex-col gap-5">
        <div className="paper-card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-muted-foreground">
                Die-cut preview
              </span>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {activeSource === "svg" ? "Imported SVG" : "Drawing"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPreviewDark((d) => !d)}
              aria-label="Toggle preview background"
              className="inline-flex size-8 items-center justify-center rounded-xl text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
            >
              {previewDark ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </button>
          </div>

          <div
            className={cn(
              "blueprint-bg flex min-h-[260px] items-center justify-center rounded-2xl border border-border p-6 micro-transition",
              previewDark && "preview-dark",
            )}
          >
            {activeSource === "svg" && importedSvg ? (
              <Sticker
                src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(importedSvg.svg)}`}
                alt="Preview of your imported SVG"
                width={importedSvg.width}
                height={importedSvg.height}
                outline={outlineFor({
                  x: 0,
                  y: 0,
                  width: importedSvg.width,
                  height: importedSvg.height,
                })}
                outlineShape="round"
                size={
                  240 *
                  Math.min(1, importedSvg.width / importedSvg.height)
                }
                peel
              />
            ) : activeSource === "drawing" && box ? (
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
                {activeSource === "svg"
                  ? "Import an SVG to preview it here"
                  : "Your sticker appears here as you draw"}
              </p>
            )}
          </div>

          {activeSource === "svg" && importedSvg && (
            <button
              type="button"
              className="mt-3 text-xs font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground"
              onClick={() => setActiveSource("drawing")}
            >
              Switch back to drawing
            </button>
          )}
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
            {activeSource === "drawing" && (
              <button
                type="button"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                disabled={!box}
                onClick={() => copy("component")}
              >
                {copied === "component" ? (
                  <Check className="size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                <span>
                  {copied === "component" ? "Copied" : "Copy component"}
                </span>
              </button>
            )}

            <button
              type="button"
              className={pillBtn}
              disabled={!hasArtwork}
              onClick={() => copy("svg")}
            >
              {copied === "svg" ? (
                <Check className="size-3.5" />
              ) : (
                <Copy className="size-3.5" />
              )}
              <span>{copied === "svg" ? "Copied" : "Copy SVG"}</span>
            </button>

            <button
              type="button"
              className={pillBtn}
              disabled={!hasArtwork}
              onClick={download}
            >
              <Download className="size-3.5" />
              <span>SVG</span>
            </button>

            <button
              type="button"
              className={pillBtn}
              disabled={!hasArtwork}
              onClick={saveSticker}
            >
              {saved ? (
                <Check className="size-3.5" />
              ) : (
                <BookmarkPlus className="size-3.5" />
              )}
              <span>{saved ? "Saved" : "Save to tray"}</span>
            </button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Saved stickers appear in the{" "}
            <Link
              className="font-medium text-foreground underline underline-offset-2"
              href="/playground"
            >
              playground
            </Link>{" "}
            tray.
          </p>

          {hasArtwork && (
            <PublishPanel
              name={name}
              artwork={
                activeSource === "svg" && importedSvg
                  ? {
                    type: "svg",
                    svg: importedSvg.svg,
                  }
                  : {
                    type: "drawing",
                    strokes,
                  }
              }
            />
          )}
        </div>
      </section>
    </div>
  );
}