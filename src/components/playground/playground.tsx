"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { motion } from "motion/react";
import { DrawnSticker } from "@/components/sticker/drawn-sticker";
import { STICKERS } from "@/components/stickers/registry";
import { generatePlacementCode } from "@/lib/draw/placement-code";
import { useLibraryHydration, useLibraryStore } from "@/store/library-store";
import { usePlaygroundStore } from "@/store/playground-store";

const clamp = (n: number) => Math.min(100, Math.max(0, n));

const outlineBtn =
  "inline-flex min-h-11 items-center justify-center rounded-md border-2 border-ink px-4 font-semibold text-ink transition-transform duration-150 ease-ui hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0";

export function Playground() {
  useLibraryHydration();
  const saved = useLibraryStore((s) => s.saved);
  const { items, selectedId, add, update, select, remove, clearAll } = usePlaygroundStore();
  const stageRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const selected = items.find((i) => i.uid === selectedId) ?? null;

  const pct = (clientX: number, clientY: number) => {
    const r = stageRef.current!.getBoundingClientRect();
    return {
      x: clamp(((clientX - r.left) / r.width) * 100),
      y: clamp(((clientY - r.top) / r.height) * 100),
    };
  };

  /** Drag via window listeners so the sticker keeps following even outside the stage. */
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

  // Delete / Backspace removes the selected sticker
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
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      {/* The page being decorated */}
      <div
        ref={stageRef}
        className="relative self-start overflow-hidden rounded-lg shadow-sheet select-none"
        onPointerDown={(e) => {
          if (!(e.target as HTMLElement).closest("[data-placed]")) select(null);
        }}
      >
        <div className="bg-sheet text-ink">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <span className="text-h3 font-extrabold">Acme</span>
            <nav className="hidden gap-6 text-sm sm:flex">
              <span>Product</span>
              <span>Pricing</span>
              <span>Docs</span>
            </nav>
          </div>
          <div className="bg-sky px-6 py-16 sm:py-24">
            <h2 className="max-w-[14ch] text-h2 font-extrabold sm:text-h1">
              Ship the thing you meant to ship.
            </h2>
            <p className="mt-4 max-w-[44ch]">
              A placeholder landing page. Pull stickers from the tray and put them anywhere.
            </p>
            <div className="mt-8">
              <span className="sticker-button">Get started</span>
            </div>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-3">
            {["Fast", "Simple", "Yours"].map((t) => (
              <div key={t} className="rounded-md border border-line p-4">
                <h3 className="text-h3 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-ink-soft">Placeholder copy for a feature card.</p>
              </div>
            ))}
          </div>
        </div>

        {items.map((it) => (
          <div
            key={it.uid}
            data-placed
            onPointerDown={(e) => grabPlaced(it.uid, e)}
            className={`absolute cursor-grab touch-none active:cursor-grabbing ${
              it.uid === selectedId ? "outline-2 outline-offset-4 outline-dashed outline-ink" : ""
            }`}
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
          <p className="sheet pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 text-sm">
            Drag a sticker from the tray onto the page.
          </p>
        )}
      </div>

      {/* Tray, controls, code */}
      <div className="flex flex-col gap-6">
        <section className="sheet p-4 sm:p-6" aria-label="Sticker tray">
          <h2 className="text-h3 font-semibold">Tray</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {STICKERS.map((s) => (
              <button
                key={s.id}
                aria-label={`Add ${s.name}`}
                title={s.name}
                onPointerDown={(e) => pullFromTray(`b:${s.id}`, e)}
                onClick={(e) => e.detail === 0 && addAtCenter(`b:${s.id}`)}
                className="flex h-24 w-24 touch-none items-center justify-center rounded-md border border-line"
              >
                <s.Component size={64} />
              </button>
            ))}
            {saved.map((s) => (
              <button
                key={s.id}
                aria-label={`Add ${s.name}`}
                title={s.name}
                onPointerDown={(e) => pullFromTray(`d:${s.id}`, e)}
                onClick={(e) => e.detail === 0 && addAtCenter(`d:${s.id}`)}
                className="flex h-24 w-24 touch-none items-center justify-center rounded-md border border-line"
              >
                <DrawnSticker strokes={s.strokes} fit={64} alt={s.name} />
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Draw your own at <a className="text-sky underline" href="/draw">/draw</a> and save it to
            the tray.
          </p>
        </section>

        <section className="sheet p-4 sm:p-6" aria-label="Selected sticker">
          <h2 className="text-h3 font-semibold">Selected</h2>
          {selected ? (
            <div className="mt-4 flex flex-col gap-3">
              <label className="flex items-center gap-3 text-sm font-semibold text-ink-soft">
                Size {Math.round(selected.size)}
                <input
                  type="range"
                  min={48}
                  max={360}
                  value={selected.size}
                  onChange={(e) => update(selected.uid, { size: Number(e.target.value) })}
                  className="accent-accent h-11 flex-1"
                />
              </label>
              <label className="flex items-center gap-3 text-sm font-semibold text-ink-soft">
                Rotate {Math.round(selected.rot)}°
                <input
                  type="range"
                  min={-45}
                  max={45}
                  value={selected.rot}
                  onChange={(e) => update(selected.uid, { rot: Number(e.target.value) })}
                  className="accent-accent h-11 flex-1"
                />
              </label>
              <button className={outlineBtn} onClick={() => remove(selected.uid)}>
                Remove
              </button>
            </div>
          ) : (
            <p className="mt-4 text-sm text-ink-soft">Click a sticker on the page to adjust it.</p>
          )}
        </section>

        <section className="sheet p-4 sm:p-6" aria-label="Generated code">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-h3 font-semibold">Code</h2>
            <div className="flex gap-2">
              <button className={outlineBtn} onClick={clearAll} disabled={!items.length}>
                Clear all
              </button>
              <button className="sticker-button" onClick={copyCode} disabled={!code}>
                {copied ? "Copied" : "Copy code"}
              </button>
            </div>
          </div>
          <pre className="mt-4 max-h-80 overflow-auto rounded-md bg-ink p-4 text-sheet">
            <code>{code || "Place a sticker to see the code."}</code>
          </pre>
          <p className="mt-3 text-sm text-ink-soft">
            Positions are percentages, so they follow the page at any screen size. Stickers you
            drew need their component copied from /draw into components/stickers first.
          </p>
        </section>
      </div>
    </div>
  );
}