"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Copy, Moon, RotateCcw, Sun, Trash2 } from "lucide-react";
import { DrawnSticker } from "@/components/sticker/drawn-sticker";
import { STICKERS } from "@/components/stickers/registry";
import { generatePlacementCode } from "@/lib/draw/placement-code";
import { useLibraryHydration, useLibraryStore } from "@/store/library-store";
import { usePlaygroundStore } from "@/store/playground-store";
import { cn } from "@/lib/utils";

const clamp = (n: number) => Math.min(100, Math.max(0, n));

const pillBtn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-foreground micro-transition hover:bg-muted active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40";

export function Playground() {
  useLibraryHydration();
  const saved = useLibraryStore((s) => s.saved);
  const { items, selectedId, add, update, select, remove, clearAll } = usePlaygroundStore();
  const stageRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [stageDark, setStageDark] = useState(false);

  const selected = items.find((i) => i.uid === selectedId) ?? null;

  const pct = (clientX: number, clientY: number) => {
    const r = stageRef.current!.getBoundingClientRect();
    return {
      x: clamp(((clientX - r.left) / r.width) * 100),
      y: clamp(((clientY - r.top) / r.height) * 100),
    };
  };

  const startDrag = (uid: string, grab: { dx: number; dy: number }) => {
    select(uid);
    const move = (ev: globalThis.PointerEvent) => {
      const p = pct(ev.clientX, ev.clientY);
      update(uid, { x: clamp(p.x - grab.dx), y: clamp(p.y - grab.dy) });
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const pullFromTray = (key: string, e: PointerEvent) => {
    e.preventDefault();
    const p = pct(e.clientX, e.clientY);
    startDrag(add(key, p.x, p.y), { dx: 0, dy: 0 });
  };

  const addAtCenter = (key: string) => {
    startDrag(add(key, 50, 50), { dx: 0, dy: 0 });
  };

  const grabPlaced = (uid: string, e: PointerEvent) => {
    e.preventDefault();
    const it = items.find((i) => i.uid === uid);
    if (!it) return;
    const p = pct(e.clientX, e.clientY);
    startDrag(uid, { dx: p.x - it.x, dy: p.y - it.y });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        e.preventDefault();
        remove(selectedId);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, remove]);

  const exportNameOf = (key: string): string | null => {
    if (key.startsWith("b:")) return STICKERS.find((s) => `b:${s.id}` === key)?.exportName ?? null;
    return saved.find((s) => `d:${s.id}` === key)?.name ?? null;
  };

  const code = useMemo(
    () => generatePlacementCode(items, exportNameOf),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, saved],
  );

  const renderSticker = (key: string, size: number) => {
    if (key.startsWith("b:")) {
      const entry = STICKERS.find((s) => `b:${s.id}` === key);
      return entry ? <entry.Component size={size} peel /> : null;
    }
    const d = saved.find((s) => `d:${s.id}` === key);
    return d ? <DrawnSticker strokes={d.strokes} size={size} peel alt={d.name} /> : null;
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      {/* Interactive Stage */}
      <div
        ref={stageRef}
        className="paper-card relative self-start overflow-hidden select-none"
        onPointerDown={(e) => {
          if (!(e.target as HTMLElement).closest("[data-placed]")) select(null);
        }}
      >
        <div
          className={cn(
            "micro-transition",
            stageDark ? "bg-[#181715] text-[#f4f4f5]" : "bg-background text-foreground",
          )}
        >
          {/* Browser chrome bar */}
          <div
            className={cn(
              "flex items-center justify-between border-b px-4 py-3",
              stageDark ? "border-white/10" : "border-border",
            )}
          >
            <div className="flex items-center gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-foreground/15 dark:bg-white/20" />
              <span className="size-2.5 rounded-full bg-foreground/15 dark:bg-white/20" />
              <span className="size-2.5 rounded-full bg-foreground/15 dark:bg-white/20" />
            </div>
            <span
              className={cn(
                "rounded-lg px-2.5 py-0.5 font-mono text-[11px]",
                stageDark ? "bg-white/10 text-white/70" : "bg-muted text-muted-foreground",
              )}
            >
              localhost:3000
            </span>
            <button
              type="button"
              onClick={() => setStageDark((d) => !d)}
              aria-label="Toggle stage theme"
              className={cn(
                "flex size-7 items-center justify-center rounded-lg micro-transition",
                stageDark
                  ? "text-white/70 hover:bg-white/10 hover:text-white"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {stageDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
            </button>
          </div>

          {/* Mock Page Content */}
          <div
            className={cn(
              "px-6 py-14 sm:py-20",
              stageDark ? "blueprint-bg preview-dark" : "blueprint-bg",
            )}
          >
            <p className="font-caveat text-xl text-primary">preview canvas</p>
            <h2 className="mt-1 max-w-[14ch] font-caveat text-[40px] font-bold leading-[1.02] sm:text-[52px]">
              Ship the thing you meant to ship.
            </h2>
            <p
              className={cn(
                "mt-3 max-w-[42ch] text-sm leading-relaxed",
                stageDark ? "text-white/70" : "text-muted-foreground",
              )}
            >
              A placeholder landing page. Drag stickers from the tray and drop them anywhere to
              generate responsive percentage coordinates.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex h-9 items-center rounded-xl px-4 text-xs font-medium",
                  stageDark ? "bg-white text-[#181715]" : "bg-foreground text-background",
                )}
              >
                Get started
              </span>
              <span
                className={cn(
                  "inline-flex h-9 items-center rounded-xl border px-4 text-xs font-medium",
                  stageDark ? "border-white/20 text-white" : "border-border text-foreground",
                )}
              >
                Read docs
              </span>
            </div>
          </div>

          <div
            className={cn(
              "grid gap-3 border-t p-5 sm:grid-cols-3",
              stageDark ? "border-white/10" : "border-border",
            )}
          >
            {["Fast", "Tactile", "Yours"].map((t) => (
              <div
                key={t}
                className={cn(
                  "rounded-2xl border p-4",
                  stageDark ? "border-white/10 bg-white/[0.03]" : "border-border bg-muted/30",
                )}
              >
                <h3 className="text-sm font-semibold">{t}</h3>
                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed",
                    stageDark ? "text-white/60" : "text-muted-foreground",
                  )}
                >
                  Drop a sticker on any corner to bring this card to life.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Placed Stickers */}
        {items.map((it) => (
          <div
            key={it.uid}
            data-placed
            onPointerDown={(e) => grabPlaced(it.uid, e)}
            className={cn(
              "absolute cursor-grab touch-none rounded-xl active:cursor-grabbing",
              it.uid === selectedId && "ring-2 ring-primary ring-offset-2",
            )}
            style={{
              left: `${it.x}%`,
              top: `${it.y}%`,
              zIndex: it.z,
              transform: `translate(-50%, -50%) rotate(${it.rot}deg)`,
            }}
          >
            <motion.div
              initial={{ scale: 1.35, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
            >
              {renderSticker(it.key, it.size)}
            </motion.div>
          </div>
        ))}

        {!items.length && (
          <div className="floating-pill pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5">
            <span className="font-caveat text-xl text-foreground">
              Drag or click a sticker from the tray
            </span>
          </div>
        )}
      </div>

      {/* Inspector Stack */}
      <div className="flex flex-col gap-5">
        {/* Tray */}
        <section className="paper-card p-4 sm:p-5" aria-label="Sticker tray">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Sticker tray</h2>
            <span className="font-mono text-[11px] text-muted-foreground">
              {STICKERS.length + saved.length} items
            </span>
          </div>

          <div className="palette-scroll mt-3 grid max-h-[240px] grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-5 lg:grid-cols-4">
            {STICKERS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Add ${s.name}`}
                title={s.name}
                onPointerDown={(e) => pullFromTray(`b:${s.id}`, e)}
                onClick={(e) => e.detail === 0 && addAtCenter(`b:${s.id}`)}
                className="group flex aspect-square touch-none items-center justify-center rounded-2xl border border-border/80 bg-muted/35 p-2 micro-transition hover:bg-muted active:scale-[0.94]"
              >
                <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1.4,0.36,1)] group-hover:-rotate-6 group-hover:scale-110">
                  <s.Component size={52} />
                </span>
              </button>
            ))}
            {saved.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Add ${s.name}`}
                title={s.name}
                onPointerDown={(e) => pullFromTray(`d:${s.id}`, e)}
                onClick={(e) => e.detail === 0 && addAtCenter(`d:${s.id}`)}
                className="group flex aspect-square touch-none items-center justify-center rounded-2xl border border-border/80 bg-muted/35 p-2 micro-transition hover:bg-muted active:scale-[0.94]"
              >
                <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1.4,0.36,1)] group-hover:-rotate-6 group-hover:scale-110">
                  <DrawnSticker strokes={s.strokes} fit={52} alt={s.name} />
                </span>
              </button>
            ))}
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Draw your own in{" "}
            <Link className="font-medium text-foreground underline underline-offset-2" href="/draw">
              /draw
            </Link>{" "}
            and save it to the tray.
          </p>
        </section>

        {/* Selected Sticker Controls */}
        <section className="paper-card p-4 sm:p-5" aria-label="Selected sticker">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Selected</h2>
            {selected && (
              <button
                type="button"
                className={pillBtn}
                onClick={() => remove(selected.uid)}
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>

          {selected ? (
            <div className="mt-3.5 flex flex-col gap-3">
              <label className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                <span className="w-12">Size</span>
                <input
                  type="range"
                  min={48}
                  max={360}
                  value={selected.size}
                  onChange={(e) => update(selected.uid, { size: Number(e.target.value) })}
                  className="h-2 flex-1 accent-foreground"
                />
                <span className="w-11 text-right font-mono tabular-nums text-foreground">
                  {Math.round(selected.size)}px
                </span>
              </label>
              <label className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                <span className="w-12">Angle</span>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  value={selected.rot}
                  onChange={(e) => update(selected.uid, { rot: Number(e.target.value) })}
                  className="h-2 flex-1 accent-foreground"
                />
                <span className="w-11 text-right font-mono tabular-nums text-foreground">
                  {Math.round(selected.rot)}°
                </span>
              </label>
            </div>
          ) : (
            <p className="mt-2 font-caveat text-xl text-muted-foreground">
              Click a sticker on the stage to resize or tilt it.
            </p>
          )}
        </section>

        {/* Generated Code */}
        <section className="paper-card p-4 sm:p-5" aria-label="Generated code">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">Generated JSX</h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className={pillBtn}
                onClick={clearAll}
                disabled={!items.length}
              >
                <RotateCcw className="size-3.5" />
                <span>Clear</span>
              </button>
              <button
                type="button"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                onClick={copyCode}
                disabled={!code}
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                <span>{copied ? "Copied" : "Copy code"}</span>
              </button>
            </div>
          </div>

          <pre className="mt-3 max-h-64 overflow-auto rounded-xl bg-muted/70 p-3.5 font-mono text-xs text-foreground">
            <code>{code || "// Place a sticker on the page to see the code."}</code>
          </pre>
          <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
            Positions are percentages so stickers stay anchored at any screen size.
          </p>
        </section>
      </div>
    </div>
  );
}
