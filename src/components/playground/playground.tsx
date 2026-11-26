"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type UIEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, domAnimation, LazyMotion, m } from "motion/react";
import {
  Check,
  Code2,
  Copy,
  Image as ImageIcon,
  Layers,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { DrawnSticker } from "@/components/sticker/drawn-sticker";
import { STICKERS, type StickerEntry } from "@/components/stickers/registry";
import { generatePlacementCode } from "@/lib/draw/placement-code";
import { useLibraryHydration, useLibraryStore } from "@/store/library-store";
import { usePlaygroundStore } from "@/store/playground-store";
import { cn } from "@/lib/utils";

const clamp = (n: number) => Math.min(100, Math.max(0, n));

const STAGE_BACKGROUNDS = [
  { id: "bg-1", label: "BG 1", src: "/backgroundBg/bg-1.png" },
  { id: "bg-2", label: "BG 2", src: "/backgroundBg/bg-2.png" },
  { id: "bg-3", label: "BG 3", src: "/backgroundBg/bg-3.png" },
  { id: "bg-4", label: "BG 4", src: "/backgroundBg/bg-4.png" },
] as const;

const VARIANT_FAMILIES = [
  {
    id: "kyodo-cat",
    label: "Cat Colors",
    baseExport: "kyodoCat",
    match: (exportName: string) =>
      exportName === "kyodoCat" || exportName.startsWith("KyodoCat"),
  },
  {
    id: "monster",
    label: "Flavors",
    baseExport: "MonsterMangoLocoCan",
    match: (exportName: string) => exportName.startsWith("Monster"),
  },
] as const;

function getVariantFamily(exportName: string) {
  return VARIANT_FAMILIES.find((f) => f.match(exportName)) ?? null;
}

const toolbarBtn =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-medium text-foreground micro-transition hover:bg-muted active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40";

function useScrollIndicator() {
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.dataset.scrolling = "true";
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      delete el.dataset.scrolling;
    }, 650);
  };
}

export function Playground() {
  useLibraryHydration();

  const saved = useLibraryStore((s) => s.saved);
  const { items, selectedId, add, update, select, remove, clearAll } =
    usePlaygroundStore();

  const stageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const onSidebarScroll = useScrollIndicator();
  const onSwatchScroll = useScrollIndicator();

  const [copied, setCopied] = useState(false);
  const [stageDark, setStageDark] = useState(false);
  const [activeBg, setActiveBg] = useState<string>("default");
  const [customBgUrl, setCustomBgUrl] = useState<string | null>(null);
  const [failedBgs, setFailedBgs] = useState<Record<string, boolean>>({});
  const [codeOpen, setCodeOpen] = useState(false);

  const selected = items.find((i) => i.uid === selectedId) ?? null;

  // Deduplicated base stickers. Variants remain available in the inspector.
  const dockStickers = useMemo(() => {
    return STICKERS.filter((entry) => {
      const family = getVariantFamily(entry.exportName);
      return !family || entry.exportName === family.baseExport;
    }).map((entry) => {
      const family = getVariantFamily(entry.exportName);
      const variantCount = family
        ? STICKERS.filter((s) => family.match(s.exportName)).length
        : 1;

      return { entry, variantCount };
    });
  }, []);

  // Resolve the selected sticker and its sibling variants.
  const selectedMeta = useMemo(() => {
    if (!selected || !selected.key.startsWith("b:")) return null;

    const entry =
      STICKERS.find((s) => `b:${s.id}` === selected.key) ?? null;

    if (!entry) return null;

    const family = getVariantFamily(entry.exportName);
    const variants: StickerEntry[] = family
      ? STICKERS.filter((s) => family.match(s.exportName))
      : [];

    return { entry, family, variants };
  }, [selected]);

  const pct = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();

    if (!rect || !rect.width || !rect.height) {
      return { x: 50, y: 50 };
    }

    return {
      x: clamp(((clientX - rect.left) / rect.width) * 100),
      y: clamp(((clientY - rect.top) / rect.height) * 100),
    };
  };

  const startDrag = (
    uid: string,
    grab: { dx: number; dy: number },
  ) => {
    select(uid);

    const move = (ev: globalThis.PointerEvent) => {
      const p = pct(ev.clientX, ev.clientY);

      update(uid, {
        x: clamp(p.x - grab.dx),
        y: clamp(p.y - grab.dy),
      });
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

    startDrag(add(key, p.x, p.y), {
      dx: 0,
      dy: 0,
    });
  };

  const addAtCenter = (key: string) => {
    startDrag(add(key, 50, 50), {
      dx: 0,
      dy: 0,
    });
  };

  const grabPlaced = (uid: string, e: PointerEvent) => {
    e.preventDefault();

    const item = items.find((i) => i.uid === uid);
    if (!item) return;

    const p = pct(e.clientX, e.clientY);

    startDrag(uid, {
      dx: p.x - item.x,
      dy: p.y - item.y,
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;

      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (
        (e.key === "Delete" || e.key === "Backspace") &&
        selectedId
      ) {
        e.preventDefault();
        remove(selectedId);
      }

      if (e.key === "Escape") {
        select(null);
        setCodeOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, remove, select]);

  // Clean up temporary background URLs.
  useEffect(() => {
    return () => {
      if (customBgUrl) {
        URL.revokeObjectURL(customBgUrl);
      }
    };
  }, [customBgUrl]);

  const exportNameOf = (key: string): string | null => {
    if (key.startsWith("b:")) {
      return (
        STICKERS.find((s) => `b:${s.id}` === key)?.exportName ?? null
      );
    }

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

    const drawing = saved.find((s) => `d:${s.id}` === key);

    return drawing ? (
      <DrawnSticker
        strokes={drawing.strokes}
        size={size}
        peel
        alt={drawing.name}
      />
    ) : null;
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access may be blocked by the browser.
    }
  };

  const handleCustomBgUpload = (file?: File) => {
    if (!file) return;

    const url = URL.createObjectURL(file);

    setCustomBgUrl(url);
    setActiveBg("custom");
  };

  const resolvedBgSrc =
    activeBg === "custom"
      ? customBgUrl
      : STAGE_BACKGROUNDS.find((bg) => bg.id === activeBg)?.src ?? null;

  return (
    <LazyMotion features={domAnimation}>
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-2.5 select-none lg:max-w-[min(1320px,calc((100dvh-260px)*16/9+200px))]">
        {/* Compact Header Strip */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-0.5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="font-caveat text-[34px] font-bold leading-none text-foreground sm:text-[40px]">
              Playground
            </h1>
            <p className="font-caveat text-lg leading-none text-muted-foreground sm:text-xl">
              Drop stickers onto the 16:9 stage and export responsive JSX
            </p>
          </div>

          <span className="hidden font-mono text-[11px] text-muted-foreground md:inline">
            Del remove · Esc deselect
          </span>
        </div>

        {/* Top Floating Toolbars */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Background & Theme Island */}
          <div className="paper-card flex flex-wrap items-center gap-1 p-1.5">
            <span className="inline-flex items-center gap-1.5 px-2 text-xs font-medium text-muted-foreground">
              <ImageIcon className="size-3.5" />
              <span className="hidden sm:inline">Canvas</span>
            </span>

            <button
              type="button"
              onClick={() => setActiveBg("default")}
              aria-pressed={activeBg === "default"}
              className={cn(
                toolbarBtn,
                activeBg === "default"
                  ? "bg-foreground text-background hover:bg-foreground/90"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Default
            </button>

            {STAGE_BACKGROUNDS.filter((bg) => !failedBgs[bg.id]).map(
              (bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => setActiveBg(bg.id)}
                  aria-pressed={activeBg === bg.id}
                  title={`${bg.label} (2048×1152)`}
                  className={cn(
                    "group relative flex h-8 items-center gap-1.5 overflow-hidden rounded-xl border px-1.5 text-xs font-medium micro-transition",
                    activeBg === bg.id
                      ? "border-foreground bg-muted text-foreground ring-1 ring-foreground/20"
                      : "border-border/70 text-muted-foreground hover:border-border hover:text-foreground",
                  )}
                >
                  <span className="relative block aspect-video h-5 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={bg.src}
                      alt={bg.label}
                      width={40}
                      height={23}
                      onError={() =>
                        setFailedBgs((prev) => ({
                          ...prev,
                          [bg.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span className="pr-1">{bg.label}</span>
                </button>
              ),
            )}

            {customBgUrl && (
              <button
                type="button"
                onClick={() => setActiveBg("custom")}
                aria-pressed={activeBg === "custom"}
                className={cn(
                  toolbarBtn,
                  activeBg === "custom"
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Custom
              </button>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Preview a local 2048×1152 background"
              aria-label="Upload custom background"
              className={cn(
                toolbarBtn,
                "text-muted-foreground hover:text-foreground",
              )}
            >
              <Plus className="size-3.5" />
              <span className="hidden md:inline">Custom</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                handleCustomBgUpload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            {activeBg === "default" && (
              <>
                <span className="mx-0.5 h-4 w-px bg-border" aria-hidden />

                <button
                  type="button"
                  onClick={() => setStageDark((d) => !d)}
                  aria-label="Toggle stage theme"
                  aria-pressed={stageDark}
                  className={toolbarBtn}
                >
                  {stageDark ? (
                    <Sun className="size-3.5" />
                  ) : (
                    <Moon className="size-3.5" />
                  )}

                  <span className="hidden sm:inline">
                    {stageDark ? "Light" : "Dark"}
                  </span>
                </button>
              </>
            )}
          </div>

          {/* Actions & JSX Export Island */}
          <div className="paper-card flex items-center gap-1 p-1.5">
            <button
              type="button"
              className={toolbarBtn}
              onClick={clearAll}
              disabled={!items.length}
            >
              <RotateCcw className="size-3.5" />
              <span>Clear</span>
            </button>

            <button
              type="button"
              onClick={() => setCodeOpen((o) => !o)}
              aria-expanded={codeOpen}
              className={cn(toolbarBtn, codeOpen && "bg-muted text-foreground")}
            >
              <Code2 className="size-3.5" />
              <span>JSX</span>

              {items.length > 0 && (
                <span className="rounded-md bg-foreground/10 px-1.5 py-0.5 font-mono text-[10px] tabular-nums">
                  {items.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={copyCode}
              disabled={!code}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-foreground px-3 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
            >
              {copied ? (
                <Check className="size-3.5" />
              ) : (
                <Copy className="size-3.5" />
              )}

              <span>{copied ? "Copied" : "Copy JSX"}</span>
            </button>
          </div>
        </div>

        {/* Workspace: Sticker Sidebar (exact height of 16:9 Stage on sm+) + Main 16:9 Canvas */}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-[176px_minmax(0,1fr)] lg:grid-cols-[188px_minmax(0,1fr)]">
          {/* Left Sticker Sidebar — locked to exact height of the 16:9 stage on sm+ */}
          <div className="sm:relative">
            <aside
              aria-label="Sticker library"
              className="paper-card flex flex-col gap-2 p-2.5 sm:absolute sm:inset-0"
            >
              <div className="flex shrink-0 items-center justify-between px-1">
                <span className="font-caveat text-[22px] font-bold leading-none text-foreground">
                  Stickers
                </span>

                <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                  {dockStickers.length + saved.length}
                </span>
              </div>

              {/* Scrollable Sticker Grid */}
              <div
                onScroll={onSidebarScroll}
                className="palette-scroll grid max-h-[152px] min-h-0 flex-1 grid-cols-4 content-start gap-1.5 overflow-y-auto overscroll-contain pr-0.5 sm:max-h-none sm:grid-cols-2"
              >
                {dockStickers.map(({ entry, variantCount }) => (
                  <button
                    key={entry.id}
                    type="button"
                    aria-label={`Add ${entry.name}`}
                    title={
                      variantCount > 1
                        ? `${entry.name} (${variantCount} variants)`
                        : entry.name
                    }
                    onPointerDown={(e) =>
                      pullFromTray(`b:${entry.id}`, e)
                    }
                    onClick={(e) =>
                      e.detail === 0 && addAtCenter(`b:${entry.id}`)
                    }
                    className="group relative flex aspect-square touch-none items-center justify-center rounded-xl border border-border/80 bg-muted/35 p-1.5 micro-transition hover:bg-muted active:scale-95"
                  >
                    <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1.4,0.36,1)] group-hover:-rotate-6 group-hover:scale-110">
                      <entry.Component size={40} />
                    </span>

                    {variantCount > 1 && (
                      <span
                        aria-hidden
                        className="absolute bottom-1 right-1 flex items-center gap-0.5 rounded-full bg-background/90 px-1 py-0.5 shadow-xs ring-1 ring-border/80"
                      >
                        <Layers className="size-2.5 text-muted-foreground" />
                      </span>
                    )}
                  </button>
                ))}

                {saved.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Add ${s.name}`}
                    title={s.name}
                    onPointerDown={(e) =>
                      pullFromTray(`d:${s.id}`, e)
                    }
                    onClick={(e) =>
                      e.detail === 0 && addAtCenter(`d:${s.id}`)
                    }
                    className="group flex aspect-square touch-none items-center justify-center rounded-xl border border-border/80 bg-muted/35 p-1.5 micro-transition hover:bg-muted active:scale-95"
                  >
                    <DrawnSticker
                      strokes={s.strokes}
                      fit={40}
                      alt={s.name}
                    />
                  </button>
                ))}
              </div>

              <div className="shrink-0 border-t border-border/70 pt-2">
                <Link
                  href="/draw"
                  className="flex h-8.5 items-center justify-center gap-1.5 rounded-xl border border-dashed border-border text-xs font-medium text-muted-foreground micro-transition hover:border-foreground/40 hover:bg-muted/50 hover:text-foreground"
                >
                  <Plus className="size-3.5" />
                  <span>Draw sticker</span>
                </Link>
              </div>
            </aside>
          </div>

          {/* Main 16:9 (2048x1152) Stage */}
          <div className="min-w-0">
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                if (
                  !(e.target as HTMLElement).closest(
                    "[data-placed], [data-stage-ui]",
                  )
                ) {
                  select(null);
                }
              }}
              className="paper-card relative aspect-[2048/1152] w-full overflow-hidden"
            >
              {resolvedBgSrc ? (
                activeBg === "custom" ? (
                  /* Local blob URL preview */
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resolvedBgSrc}
                    alt="Playground scene background"
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover select-none"
                  />
                ) : (
                  /* 2048x1152 Scene Background */
                  <Image
                    src={resolvedBgSrc}
                    alt="Playground scene background"
                    fill
                    sizes="(max-width: 1120px) 100vw, 1120px"
                    draggable={false}
                    className="pointer-events-none object-cover select-none"
                  />
                )
              ) : (
                /* Default Mock Page Stage */
                <div
                  className={cn(
                    "flex h-full w-full flex-col justify-between micro-transition",
                    stageDark
                      ? "bg-[#181715] text-[#f4f4f5]"
                      : "bg-background text-foreground",
                  )}
                >
                  {/* Browser chrome bar */}
                  <div
                    className={cn(
                      "flex shrink-0 items-center justify-between border-b px-4 py-2",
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
                        stageDark
                          ? "bg-white/10 text-white/70"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      localhost:3000
                    </span>

                    <span className="w-10" aria-hidden />
                  </div>

                  {/* Mock Hero Content */}
                  <div
                    className={cn(
                      "flex min-h-0 flex-1 flex-col justify-center px-5 py-3 sm:px-8 sm:py-4 lg:px-12 lg:py-6",
                      stageDark
                        ? "blueprint-bg preview-dark"
                        : "blueprint-bg",
                    )}
                  >
                    <p className="font-caveat text-lg leading-none text-primary sm:text-xl lg:text-2xl">
                      preview canvas
                    </p>

                    <h2 className="mt-1 max-w-[16ch] font-caveat text-[clamp(24px,3.6vw,52px)] font-bold leading-[1.02]">
                      Ship the thing you meant to ship.
                    </h2>

                    <p
                      className={cn(
                        "mt-2 max-w-[46ch] text-[11px] leading-relaxed sm:text-xs lg:text-sm",
                        stageDark
                          ? "text-white/70"
                          : "text-muted-foreground",
                      )}
                    >
                      A placeholder landing page. Drag stickers from the
                      sidebar and drop them anywhere to generate responsive
                      percentage coordinates.
                    </p>

                    <div className="mt-3.5 flex items-center gap-2 lg:mt-5">
                      <span
                        className={cn(
                          "inline-flex h-8 items-center rounded-xl px-3.5 text-xs font-medium lg:h-9 lg:px-4",
                          stageDark
                            ? "bg-white text-[#181715]"
                            : "bg-foreground text-background",
                        )}
                      >
                        Get started
                      </span>

                      <span
                        className={cn(
                          "inline-flex h-8 items-center rounded-xl border px-3.5 text-xs font-medium lg:h-9 lg:px-4",
                          stageDark
                            ? "border-white/20 text-white"
                            : "border-border text-foreground",
                        )}
                      >
                        Read docs
                      </span>
                    </div>
                  </div>

                  {/* Bottom feature cards */}
                  <div
                    className={cn(
                      "hidden shrink-0 gap-2.5 border-t p-3 sm:grid sm:grid-cols-3 lg:gap-3 lg:p-4",
                      stageDark ? "border-white/10" : "border-border",
                    )}
                  >
                    {[
                      {
                        title: "Fast",
                        desc: "Zero runtime bloat, crisp vector peel.",
                      },
                      {
                        title: "Tactile",
                        desc: "Drop a sticker on any corner to bring cards to life.",
                      },
                      {
                        title: "Yours",
                        desc: "Responsive % coordinates hold across viewports.",
                      },
                    ].map((card) => (
                      <div
                        key={card.title}
                        className={cn(
                          "rounded-2xl border p-2.5 lg:p-3.5",
                          stageDark
                            ? "border-white/10 bg-white/[0.03]"
                            : "border-border bg-muted/30",
                        )}
                      >
                        <h3 className="text-xs font-semibold lg:text-sm">
                          {card.title}
                        </h3>

                        <p
                          className={cn(
                            "mt-0.5 text-[11px] leading-snug lg:mt-1 lg:text-xs lg:leading-relaxed",
                            stageDark
                              ? "text-white/60"
                              : "text-muted-foreground",
                          )}
                        >
                          {card.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Placed Stickers */}
              {items.map((it) => (
                <div
                  key={it.uid}
                  data-placed=""
                  onPointerDown={(e) => grabPlaced(it.uid, e)}
                  className={cn(
                    "absolute cursor-grab touch-none rounded-xl active:cursor-grabbing",
                    it.uid === selectedId &&
                      "ring-2 ring-primary ring-offset-2",
                  )}
                  style={{
                    left: `${it.x}%`,
                    top: `${it.y}%`,
                    zIndex: it.z,
                    transform: `translate(-50%, -50%) rotate(${it.rot}deg)`,
                  }}
                >
                  <m.div
                    initial={{ scale: 1.35, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 22,
                    }}
                  >
                    {renderSticker(it.key, it.size)}
                  </m.div>
                </div>
              ))}

              {/* Floating Left Sticker Inspector */}
              <AnimatePresence>
                {selected && (
                  <m.aside
                    key="tweaker"
                    data-stage-ui=""
                    aria-label="Sticker properties"
                    initial={{ opacity: 0, x: -12, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -12, scale: 0.97 }}
                    transition={{
                      duration: 0.16,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="paper-card absolute left-3 top-3 z-30 w-[248px] max-w-[calc(100%-1.5rem)] p-3.5 shadow-lg sm:left-4 sm:top-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-foreground">
                        {selectedMeta?.entry.name ?? "Drawn Sticker"}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => remove(selected.uid)}
                          aria-label="Remove sticker"
                          title="Remove (Delete)"
                          className="flex size-7 items-center justify-center rounded-lg text-muted-foreground micro-transition hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => select(null)}
                          aria-label="Close inspector"
                          className="flex size-7 items-center justify-center rounded-lg text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Variant Swatches */}
                    {selectedMeta &&
                      selectedMeta.variants.length > 1 && (
                        <div className="mt-3 border-t border-border/70 pt-2.5">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="text-[11px] font-medium text-muted-foreground">
                              {selectedMeta.family?.label ?? "Variants"}
                            </span>

                            <span className="font-mono text-[10px] text-muted-foreground">
                              {selectedMeta.variants.length}
                            </span>
                          </div>

                          <div
                            onScroll={onSwatchScroll}
                            className="palette-scroll grid max-h-[116px] grid-cols-4 gap-1.5 overflow-y-auto pr-0.5"
                          >
                            {selectedMeta.variants.map((variant) => {
                              const isActive =
                                selected.key === `b:${variant.id}`;

                              return (
                                <button
                                  key={variant.id}
                                  type="button"
                                  title={variant.name}
                                  aria-label={variant.name}
                                  onClick={() =>
                                    update(selected.uid, {
                                      key: `b:${variant.id}`,
                                    })
                                  }
                                  className={cn(
                                    "flex aspect-square items-center justify-center rounded-xl border p-1 micro-transition",
                                    isActive
                                      ? "border-foreground bg-muted ring-1 ring-foreground/25"
                                      : "border-border/70 bg-background/60 hover:bg-muted",
                                  )}
                                >
                                  <variant.Component size={30} />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                    {/* Size & Rotation Controls */}
                    <div className="mt-3 flex flex-col gap-2.5 border-t border-border/70 pt-2.5">
                      <label className="flex flex-col gap-1 text-[11px] font-medium text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span>Size</span>
                          <span className="font-mono tabular-nums text-foreground">
                            {Math.round(selected.size)}px
                          </span>
                        </div>

                        <input
                          type="range"
                          min={48}
                          max={360}
                          value={selected.size}
                          onChange={(e) =>
                            update(selected.uid, {
                              size: Number(e.target.value),
                            })
                          }
                          className="h-1.5 w-full accent-foreground"
                        />
                      </label>

                      <label className="flex flex-col gap-1 text-[11px] font-medium text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span>Rotation</span>
                          <span className="font-mono tabular-nums text-foreground">
                            {Math.round(selected.rot)}°
                          </span>
                        </div>

                        <input
                          type="range"
                          min={-45}
                          max={45}
                          value={selected.rot}
                          onChange={(e) =>
                            update(selected.uid, {
                              rot: Number(e.target.value),
                            })
                          }
                          className="h-1.5 w-full accent-foreground"
                        />
                      </label>

                      <div className="flex items-center justify-between pt-0.5 font-mono text-[10px] text-muted-foreground">
                        <span>
                          x: {selected.x.toFixed(1)}% · y:{" "}
                          {selected.y.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </m.aside>
                )}
              </AnimatePresence>

              {/* Floating Right Generated JSX Drawer */}
              <AnimatePresence>
                {codeOpen && (
                  <m.aside
                    key="code-drawer"
                    data-stage-ui=""
                    aria-label="Generated JSX"
                    initial={{ opacity: 0, x: 12, scale: 0.97 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 12, scale: 0.97 }}
                    transition={{
                      duration: 0.16,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="paper-card absolute right-3 top-3 z-30 w-[min(360px,calc(100%-1.5rem))] p-4 shadow-lg sm:right-4 sm:top-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xs font-semibold text-foreground">
                        Generated JSX
                      </h2>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={copyCode}
                          disabled={!code}
                          className="inline-flex h-7 items-center gap-1 rounded-lg bg-foreground px-2.5 text-[11px] font-medium text-background micro-transition hover:bg-foreground/90 disabled:opacity-40"
                        >
                          {copied ? (
                            <Check className="size-3" />
                          ) : (
                            <Copy className="size-3" />
                          )}

                          <span>{copied ? "Copied" : "Copy"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCodeOpen(false)}
                          aria-label="Close code drawer"
                          className="flex size-7 items-center justify-center rounded-lg text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    <pre className="mt-2.5 max-h-56 overflow-auto rounded-xl bg-muted/75 p-3 font-mono text-[11px] leading-relaxed text-foreground">
                      <code>
                        {code ||
                          "// Place a sticker on the canvas to generate JSX."}
                      </code>
                    </pre>

                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                      Percentage coordinates keep stickers anchored at any
                      viewport size.
                    </p>
                  </m.aside>
                )}
              </AnimatePresence>

              {/* Empty Stage Hint */}
              {!items.length && (
                <div className="floating-pill pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 sm:bottom-4 sm:py-1.5">
                  <span className="whitespace-nowrap font-caveat text-lg text-foreground sm:text-xl">
                    Drag a sticker from the sidebar onto the canvas
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
