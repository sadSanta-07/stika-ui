"use client";

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  Download,
  Flag,
  ImageDown,
  Moon,
  Palette,
  RotateCcw,
  RotateCw,
  Ruler,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { ArtSticker } from "@/components/sticker/art-sticker";
import {
  STICKER_CATEGORIES,
  STICKERS,
  type StickerCategory,
  type StickerEntry,
} from "@/components/stickers/registry";
import { artToSvgString } from "@/lib/draw/export";
import type { StickerRecord } from "@/lib/stickers/types";
import { cn } from "@/lib/utils";
import { ReportForm } from "./report-form";

type Item = {
  key: string;
  kind: "catalog" | "community";
  category: StickerCategory | "community";
  name: string;
  by: string;
  meta: string;
  entry?: StickerEntry;
  record?: StickerRecord;
};

type Filter = "all" | StickerCategory | "community";
type Framework = "react" | "vue" | "svelte" | "js";

const COLOR_SWATCHES = [
  { id: "original", label: "Original", hex: undefined },
  { id: "black", label: "Black", hex: "#181715" },
  { id: "red", label: "Red", hex: "#ef4444" },
  { id: "orange", label: "Orange", hex: "#f97316" },
  { id: "yellow", label: "Yellow", hex: "#eab308" },
  { id: "green", label: "Green", hex: "#16a34a" },
  { id: "sky", label: "Sky", hex: "#0ea5e9" },
  { id: "blue", label: "Blue", hex: "#2563eb" },
  { id: "pink", label: "Pink", hex: "#ec4899" },
] as const;

const SIZE_STEPS = [48, 80, 128, 176, 220] as const;
const ROTATE_TICKS = Array.from({ length: 21 }, (_, i) => i - 10);

const highlightSpring = { type: "spring", stiffness: 700, damping: 45, mass: 0.5 } as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const TILE = 56;

const tileWidth = (item: Item) =>
  item.record ? TILE * Math.min(1, item.record.art.box.width / item.record.art.box.height) : TILE;

function renderArt(
  item: Item,
  size: number,
  peel: boolean,
  rotate = 0,
  color?: string,
) {
  if (item.entry) {
    return (
      <item.entry.Component
        size={size}
        peel={peel}
        rotate={rotate}
        color={color}
        alt={item.name}
      />
    );
  }
  return (
    <ArtSticker
      art={item.record!.art}
      alt={item.name}
      size={size}
      peel={peel}
      rotate={rotate}
      color={color}
    />
  );
}

function snippetFor(
  item: Item,
  framework: Framework,
  size: number,
  peel: boolean,
  rotate: number,
  color?: string,
) {
  const extraProps = [
    `size={${size}}`,
    rotate !== 0 ? `rotate={${rotate}}` : "",
    color ? `color="${color}"` : "",
    peel ? "peel" : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (framework === "react") {
    if (item.entry) {
      return `import { ${item.entry.exportName} } from "stika";\n\n<${item.entry.exportName} ${extraProps} />`;
    }
    const r = item.record!;
    return `import { CommunitySticker } from "stika";\n\n<CommunitySticker id="${r.handle}/${r.slug}@${r.version}" ${extraProps} />`;
  }

  const slug = item.entry
    ? item.entry.id.toLowerCase()
    : `${item.record!.handle}-${item.record!.slug}`;
  const transformAttr = rotate ? ` style="transform: rotate(${rotate}deg)"` : "";

  if (framework === "vue") {
    return `<template>\n  <img\n    src="/stickers/${slug}.svg"\n    alt="${item.name}"\n    width="${size}"\n    height="${size}"${transformAttr}\n  />\n</template>`;
  }

  if (framework === "svelte") {
    return `<img\n  src="/stickers/${slug}.svg"\n  alt="${item.name}"\n  width={${size}}\n  height={${size}}${transformAttr}\n/>`;
  }

  return `const img = document.createElement("img");\nimg.src = "/stickers/${slug}.svg";\nimg.alt = "${item.name}";\nimg.width = ${size};${rotate ? `\nimg.style.transform = "rotate(${rotate}deg)";` : ""}\ndocument.body.appendChild(img);`;
}

function FrameworkIcon({ id, active }: { id: Framework; active: boolean }) {
  const cls = cn("size-3.5 shrink-0", active ? "text-sky-500" : "text-muted-foreground");
  if (id === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={cls} aria-hidden>
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (id === "vue") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden>
        <path d="M2 3h4.2L12 13.1 17.8 3H22L12 20.5 2 3zm5.9 0h3.3L12 5.4 12.8 3h3.3L12 10.2 7.9 3z" />
      </svg>
    );
  }
  if (id === "svelte") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden>
        <path d="M16.5 4.5a4 4 0 0 0-5.4-1.3L6.6 6a4 4 0 0 0-1.2 5.4l1.1 1.7-1.1 1.8a4 4 0 0 0 1.2 5.4l4.5 2.8a4 4 0 0 0 5.4-1.3l1.1-1.8a4 4 0 0 0-1.2-5.4l-1.1-1.7 1.1-1.8a4 4 0 0 0 0-4.6z" />
      </svg>
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-3.5 items-center justify-center rounded-[3px] font-mono text-[8px] font-bold leading-none",
        active ? "bg-foreground text-background" : "bg-muted-foreground/30 text-background",
      )}
    >
      JS
    </span>
  );
}

const LibraryTile = memo(function LibraryTile({
  item,
  isActive,
  reduceMotion,
  onHover,
  onOpen,
  onQuickCopy,
  justCopied,
  onTileRef,
}: {
  item: Item;
  isActive: boolean;
  reduceMotion: boolean | null;
  onHover: (key: string) => void;
  onOpen: (key: string) => void;
  onQuickCopy: (item: Item) => void;
  justCopied: boolean;
  onTileRef: (key: string, el: HTMLButtonElement | null) => void;
}) {
  const w = tileWidth(item);

  return (
    <div
      role="option"
      aria-selected={isActive}
      onPointerMove={() => onHover(item.key)}
      className="group relative flex flex-col items-center gap-1.5 rounded-2xl px-2 pb-2.5 pt-3.5"
    >
      {isActive ? (
        <motion.span
          aria-hidden
          layoutId="library-active-tile"
          transition={reduceMotion ? { duration: 0 } : highlightSpring}
          className="absolute inset-0 rounded-2xl bg-muted/80 ring-1 ring-inset ring-foreground/[0.06]"
        />
      ) : null}

      <button
        ref={(el) => onTileRef(item.key, el)}
        type="button"
        onClick={() => onOpen(item.key)}
        aria-label={`${item.name} by ${item.by}`}
        className="relative flex w-full flex-col items-center gap-1.5 outline-none"
      >
        <span className="relative flex size-16 items-center justify-center">
          <span
            className={cn(
              "transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
              isActive && !reduceMotion && "-rotate-6 scale-110",
            )}
          >
            {renderArt(item, w, false)}
          </span>
        </span>
        <span
          className={cn(
            "relative w-full truncate text-center text-[11px] font-medium transition-colors duration-150",
            isActive ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {item.name}
        </span>
      </button>

      <button
        type="button"
        tabIndex={-1}
        onClick={(e) => {
          e.stopPropagation();
          onQuickCopy(item);
        }}
        aria-label={`Copy JSX for ${item.name}`}
        title="Copy JSX"
        className={cn(
          "absolute right-1.5 top-1.5 flex size-7 items-center justify-center rounded-full text-foreground/60 micro-transition hover:bg-background hover:text-foreground hover:shadow-[0_1px_2px_rgba(0,0,0,0.08)]",
          isActive ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0",
        )}
      >
        {justCopied ? (
          <Check className="size-3.5 text-success" />
        ) : (
          <Copy className="size-3.5" />
        )}
      </button>
    </div>
  );
});

export function StickerGallery({ community }: { community: StickerRecord[] }) {
  const reduce = !!useReducedMotion();
  const group = useId();
  const titleId = `${group}-title`;
  const tabPillId = useId();

  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [quickCopiedKey, setQuickCopiedKey] = useState<string | null>(null);

  const [openKey, setOpenKey] = useState<string | null>(null);
  const [size, setSize] = useState(80);
  const [rotate, setRotate] = useState(0);
  const [colorId, setColorId] = useState<string>("original");
  const [peel, setPeel] = useState(true);
  const [previewDark, setPreviewDark] = useState(false);
  const [framework, setFramework] = useState<Framework>("react");
  const [copied, setCopied] = useState(false);
  const [reporting, setReporting] = useState(false);

  const tileRefs = useRef(new Map<string, HTMLButtonElement>());
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const lastOpened = useRef<string | null>(null);

  const registerTileRef = useCallback((key: string, el: HTMLButtonElement | null) => {
    if (el) tileRefs.current.set(key, el);
    else tileRefs.current.delete(key);
  }, []);

  const items: Item[] = useMemo(
    () => [
      ...STICKERS.map<Item>((e) => ({
        key: `b:${e.id}`,
        kind: "catalog",
        category: e.category,
        name: e.name,
        by: "Stika",
        meta: STICKER_CATEGORIES.find((c) => c.id === e.category)?.label ?? "Catalog",
        entry: e,
      })),
      ...community.map<Item>((r) => ({
        key: `c:${r.handle}/${r.slug}`,
        kind: "community",
        category: "community",
        name: r.name,
        by: `@${r.handle}`,
        meta: `v${r.version}`,
        record: r,
      })),
    ],
    [community],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (filter !== "all" && i.category !== filter) return false;
      return !q || i.name.toLowerCase().includes(q) || i.by.toLowerCase().includes(q);
    });
  }, [items, filter, query]);

  const groupedSections = useMemo(() => {
    const sections: { id: string; label: string; items: Item[] }[] = [];
    for (const cat of STICKER_CATEGORIES) {
      const catItems = visible.filter((i) => i.category === cat.id);
      if (catItems.length) {
        sections.push({ id: cat.id, label: cat.label, items: catItems });
      }
    }
    const commItems = visible.filter((i) => i.category === "community");
    if (commItems.length) {
      sections.push({ id: "community", label: "Community", items: commItems });
    }
    return sections;
  }, [visible]);

  const activeKey =
    hoveredKey && visible.some((item) => item.key === hoveredKey)
      ? hoveredKey
      : (visible[0]?.key ?? null);

  const open = openKey ? items.find((i) => i.key === openKey) : undefined;
  const activeColor = COLOR_SWATCHES.find((c) => c.id === colorId) ?? COLOR_SWATCHES[0];

  const show = (key: string) => {
    lastOpened.current = key;
    setReporting(false);
    setCopied(false);
    setSize(80);
    setRotate(0);
    setColorId("original");
    setPeel(true);
    setOpenKey(key);
  };

  const close = () => {
    setOpenKey(null);
  };

  useEffect(() => {
    if (openKey) {
      closeRef.current?.focus({ preventScroll: true });
      const onKey = (e: globalThis.KeyboardEvent) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        setOpenKey(null);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
    const k = lastOpened.current;
    if (k) tileRefs.current.get(k)?.focus({ preventScroll: true });
  }, [openKey]);

  const trapTab = (e: KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const f = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        "button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      ),
    );
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  };

  const quickCopy = async (item: Item) => {
    try {
      await navigator.clipboard.writeText(snippetFor(item, "react", 80, true, 0));
      setQuickCopiedKey(item.key);
      setTimeout(() => setQuickCopiedKey((k) => (k === item.key ? null : k)), 1400);
    } catch {
      /* clipboard blocked */
    }
  };

  const getExportSvgString = (item: Item): string | null => {
    const svgEl = previewRef.current?.querySelector("svg");
    if (svgEl) {
      const clone = svgEl.cloneNode(true) as SVGSVGElement;
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.removeAttribute("style");
      clone.setAttribute("width", String(size));
      clone.setAttribute("height", String(size));
      return new XMLSerializer().serializeToString(clone);
    }
    if (item.record) {
      return artToSvgString(item.record.art);
    }
    return null;
  };

  const downloadSvg = (item: Item) => {
    const svgStr = getExportSvgString(item);
    if (!svgStr) return;
    const url = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    const baseName = item.record
      ? `${item.record.handle}-${item.record.slug}`
      : item.entry!.id.toLowerCase();
    a.download = `${baseName}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPng = (item: Item) => {
    const svgStr = getExportSvgString(item);
    if (!svgStr) return;
    const scale = 4;
    const px = Math.max(256, size * scale);
    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = px;
      canvas.height = px;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        if (rotate !== 0) {
          ctx.translate(px / 2, px / 2);
          ctx.rotate((rotate * Math.PI) / 180);
          ctx.drawImage(img, -px / 2, -px / 2, px, px);
        } else {
          ctx.drawImage(img, 0, 0, px, px);
        }
        canvas.toBlob((blob) => {
          if (!blob) return;
          const pngUrl = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = pngUrl;
          const baseName = item.record
            ? `${item.record.handle}-${item.record.slug}`
            : item.entry!.id.toLowerCase();
          a.download = `${baseName}.png`;
          a.click();
          URL.revokeObjectURL(pngUrl);
        }, "image/png");
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const tabs: { id: Filter; label: string; n: number }[] = [
    { id: "all", label: "All", n: items.length },
    ...STICKER_CATEGORIES.map((cat) => ({
      id: cat.id as Filter,
      label: cat.label,
      n: items.filter((i) => i.category === cat.id).length,
    })),
    { id: "community", label: "Community", n: community.length },
  ];

  const sizePercent = ((size - 48) / (220 - 48)) * 100;
  const rotatePercent = ((rotate + 180) / 360) * 100;
  const currentSnippet = open
    ? snippetFor(open, framework, size, peel, rotate, activeColor.hex)
    : "";

  return (
    <div className="relative">
      {/* Frosted outer tray */}
      <div className="rounded-[28px] bg-muted/65 p-2 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.04)] ring-1 ring-foreground/[0.08] backdrop-blur-md">
        <div className="overflow-hidden rounded-[22px] bg-popover/95 ring-1 ring-foreground/[0.06]">
          {/* Search & Header Bar */}
          <div className="flex flex-col gap-3 border-b border-border/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="size-4 text-primary" />
              <h1 className="font-caveat text-[28px] font-bold leading-none text-foreground sm:text-[32px]">
                Sticker Library
              </h1>
              <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                {visible.length}
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <label className="sr-only" htmlFor={`${group}-q`}>
                Search stickers
              </label>
              <input
                id={`${group}-q`}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stickers..."
                className="h-9 w-full rounded-xl bg-muted/60 pl-8.5 pr-3 text-xs text-foreground ring-1 ring-inset ring-foreground/[0.06] placeholder:text-muted-foreground focus:bg-background focus:outline-none focus:ring-2 focus:ring-foreground/25"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-between gap-2 border-b border-border/60 bg-muted/35 px-3 py-2">
            <div
              role="tablist"
              aria-label="Filter stickers by category"
              className="flex flex-wrap items-center gap-1"
            >
              {tabs.map((t) => {
                const active = filter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(t.id)}
                    className={cn(
                      "relative flex h-8 items-center gap-1.5 rounded-xl px-3 text-xs font-medium micro-transition",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId={`lib-tab-${tabPillId}`}
                        transition={reduce ? { duration: 0 } : highlightSpring}
                        className="absolute inset-0 rounded-xl bg-background shadow-2xs ring-1 ring-inset ring-foreground/10"
                        aria-hidden
                      />
                    )}
                    <span className="relative z-10">{t.label}</span>
                    <span className="relative z-10 font-mono text-[10px] tabular-nums text-muted-foreground">
                      {t.n}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/draw"
              className="hidden shrink-0 items-center gap-1 font-caveat text-lg leading-none text-muted-foreground micro-transition hover:text-foreground sm:inline-flex"
            >
              <span>Draw your own</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          {/* Categorized Tile Grid */}
          <div
            role="listbox"
            aria-label="Stickers"
            className="palette-scroll max-h-[60vh] space-y-5 overflow-y-auto p-3 sm:p-4"
          >
            {filter === "all" ? (
              groupedSections.map((section) => (
                <div key={section.id}>
                  <div className="mb-2 flex items-center gap-2 px-2">
                    <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {section.label}
                    </h2>
                    <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                      {section.items.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 sm:grid-cols-4 md:grid-cols-5">
                    {section.items.map((item) => (
                      <LibraryTile
                        key={item.key}
                        item={item}
                        isActive={activeKey === item.key}
                        reduceMotion={reduce}
                        onHover={setHoveredKey}
                        onOpen={show}
                        onQuickCopy={quickCopy}
                        justCopied={quickCopiedKey === item.key}
                        onTileRef={registerTileRef}
                      />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="grid grid-cols-3 gap-1 sm:grid-cols-4 md:grid-cols-5">
                {visible.map((item) => (
                  <LibraryTile
                    key={item.key}
                    item={item}
                    isActive={activeKey === item.key}
                    reduceMotion={reduce}
                    onHover={setHoveredKey}
                    onOpen={show}
                    onQuickCopy={quickCopy}
                    justCopied={quickCopiedKey === item.key}
                    onTileRef={registerTileRef}
                  />
                ))}
              </div>
            )}
          </div>

          {!visible.length && (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <p className="font-caveat text-2xl text-foreground">
                {filter === "community" && !query
                  ? "No community stickers yet."
                  : "Nothing matches that search."}
              </p>
              <Link
                href="/draw"
                className="mt-3 inline-flex h-9 items-center rounded-xl bg-foreground px-4 text-xs font-medium text-background micro-transition hover:bg-foreground/90"
              >
                Draw one
              </Link>
            </div>
          )}
        </div>

        {/* Tray Footer */}
        <div className="flex items-center justify-between gap-2 px-3 pb-1 pt-2.5 text-[11px] text-muted-foreground">
          <span>Click any sticker to inspect, resize, rotate, recolor, or copy code</span>
          <span className="hidden font-mono sm:inline">stika/catalog</span>
        </div>
      </div>

      {/* Inspection Dialog */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            aria-hidden
            className="fixed inset-0 z-40 bg-foreground/25 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
            onClick={close}
          />
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-0 z-50 flex overflow-y-auto p-4">
        <AnimatePresence>
          {open && (
            <motion.div
              key={open.key}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onKeyDown={trapTab}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.18, ease: EASE_OUT } }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.12, ease: EASE_OUT } }}
              className="pointer-events-auto m-auto w-[500px] max-w-full rounded-[28px] bg-muted/75 p-2 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.22)] ring-1 ring-foreground/[0.08] backdrop-blur-md"
            >
              <div className="rounded-[22px] bg-popover p-5 ring-1 ring-foreground/[0.06]">
                {/* Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={close}
                      aria-label="Back to library"
                      className="inline-flex size-8 items-center justify-center rounded-xl text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <h2 id={titleId} className="text-base font-semibold text-foreground">
                      {open.name}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setPeel((p) => !p)}
                      aria-pressed={peel}
                      aria-label={peel ? "Disable peel on hover" : "Enable peel on hover"}
                      title={peel ? "Peel on hover: ON" : "Peel on hover: OFF"}
                      className={cn(
                        "inline-flex size-8 items-center justify-center rounded-xl micro-transition",
                        peel
                          ? "bg-muted text-foreground ring-1 ring-foreground/10"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <Compass className="size-4" />
                    </button>
                    <button
                      ref={closeRef}
                      type="button"
                      aria-label="Close"
                      onClick={close}
                      className="inline-flex size-8 items-center justify-center rounded-xl text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Dot-Grid Preview Stage */}
                <div
                  className={cn(
                    "relative mt-4 flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-border/80 p-6 micro-transition",
                    previewDark
                      ? "bg-[#181715] [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:20px_20px]"
                      : "paper-dot-grid",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewDark((d) => !d)}
                    aria-label="Toggle preview background"
                    className={cn(
                      "absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full shadow-xs ring-1 micro-transition",
                      previewDark
                        ? "bg-zinc-800/90 text-zinc-100 ring-white/10 hover:bg-zinc-700"
                        : "bg-background/90 text-foreground/75 ring-foreground/[0.08] hover:bg-background hover:text-foreground",
                    )}
                  >
                    {previewDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                  </button>

                  <div ref={previewRef} className="flex items-center justify-center">
                    {renderArt(open, size, peel, rotate, activeColor.hex)}
                  </div>
                </div>

                {/* Controls: Size, Rotate, Color */}
                <div className="mt-5 space-y-3.5">
                  {/* Size Row */}
                  <div className="flex items-center gap-3">
                    <div className="flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                      <Ruler className="size-3.5" />
                      <span>Size</span>
                    </div>

                    <div className="relative flex h-8 flex-1 items-center rounded-full bg-muted/80 p-1 ring-1 ring-inset ring-foreground/[0.06]">
                      {/* Step dots */}
                      <div className="pointer-events-none absolute inset-x-3 flex items-center justify-between">
                        {SIZE_STEPS.map((step) => (
                          <span
                            key={step}
                            className="size-1 rounded-full bg-foreground/20"
                          />
                        ))}
                      </div>

                      {/* Dark gradient fill */}
                      <div
                        className="relative h-full rounded-full bg-gradient-to-r from-zinc-500 to-zinc-900 transition-[width] duration-75"
                        style={{ width: `max(24px, ${sizePercent}%)` }}
                      >
                        <span className="absolute right-0 top-1/2 size-6 -translate-y-1/2 rounded-full bg-background shadow-md ring-1 ring-foreground/10" />
                      </div>

                      <input
                        type="range"
                        aria-label="Size"
                        min={48}
                        max={220}
                        value={size}
                        onChange={(e) => setSize(Number(e.target.value))}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                    </div>

                    <span className="w-14 text-right font-mono text-xs tabular-nums text-muted-foreground">
                      {size}px
                    </span>
                  </div>

                  {/* Rotate Row */}
                  <div className="flex items-center gap-3">
                    <div className="flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                      <RotateCw className="size-3.5" />
                      <span>Rotate</span>
                    </div>

                    <div className="flex h-9 flex-1 items-center gap-1 rounded-full bg-background px-1.5 ring-1 ring-inset ring-foreground/[0.08]">
                      <button
                        type="button"
                        onClick={() => setRotate((r) => Math.max(-180, r - 15))}
                        aria-label="Rotate counter-clockwise 15 degrees"
                        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                      >
                        <RotateCcw className="size-3.5" />
                      </button>

                      <div className="relative flex h-full flex-1 items-center justify-between px-2">
                        {ROTATE_TICKS.map((tick) => {
                          const isMajor = tick % 5 === 0;
                          const isCenter = tick === 0;
                          return (
                            <span
                              key={tick}
                              className={cn(
                                "w-px rounded-full",
                                isCenter
                                  ? "h-3.5 bg-foreground/40"
                                  : isMajor
                                    ? "h-2.5 bg-foreground/25"
                                    : "h-1.5 bg-foreground/15",
                              )}
                            />
                          );
                        })}

                        {/* Active indicator */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute top-1/2 h-4 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground transition-[left] duration-75"
                          style={{ left: `calc(8px + (100% - 16px) * ${rotatePercent / 100})` }}
                        />

                        <input
                          type="range"
                          aria-label="Rotate"
                          min={-180}
                          max={180}
                          value={rotate}
                          onChange={(e) => setRotate(Number(e.target.value))}
                          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setRotate((r) => Math.min(180, r + 15))}
                        aria-label="Rotate clockwise 15 degrees"
                        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                      >
                        <RotateCw className="size-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setRotate(0)}
                      title="Click to reset rotation"
                      className="w-14 text-right font-mono text-xs tabular-nums text-muted-foreground hover:text-foreground"
                    >
                      {rotate}°
                    </button>
                  </div>

                  {/* Color Row */}
                  <div className="flex items-center gap-3">
                    <div className="flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                      <Palette className="size-3.5" />
                      <span>Color</span>
                    </div>

                    <div className="flex flex-1 flex-wrap items-center gap-1.5 rounded-full bg-background px-2 py-1.5 ring-1 ring-inset ring-foreground/[0.08]">
                      {COLOR_SWATCHES.map((swatch) => {
                        const active = colorId === swatch.id;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            onClick={() => setColorId(swatch.id)}
                            aria-label={`Color: ${swatch.label}`}
                            aria-pressed={active}
                            title={swatch.label}
                            className={cn(
                              "size-4.5 shrink-0 rounded-full transition-transform duration-150",
                              active
                                ? "scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-background"
                                : "hover:scale-110",
                            )}
                            style={
                              swatch.hex
                                ? { backgroundColor: swatch.hex }
                                : {
                                    background:
                                      "conic-gradient(from 0deg, #ef4444, #f97316, #eab308, #16a34a, #0ea5e9, #2563eb, #ec4899, #ef4444)",
                                  }
                            }
                          />
                        );
                      })}
                    </div>

                    <span className="w-14 truncate text-right font-mono text-xs text-muted-foreground">
                      {activeColor.label}
                    </span>
                  </div>
                </div>

                {/* Usage Header + SVG/PNG Export */}
                <div className="mt-5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Code2 className="size-4 text-muted-foreground" />
                    <span>Usage</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadSvg(open)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-muted/80 px-3.5 text-xs font-medium text-foreground ring-1 ring-inset ring-foreground/[0.06] micro-transition hover:bg-muted active:scale-[0.97]"
                    >
                      <Download className="size-3.5" />
                      <span>SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadPng(open)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-muted/80 px-3.5 text-xs font-medium text-foreground ring-1 ring-inset ring-foreground/[0.06] micro-transition hover:bg-muted active:scale-[0.97]"
                    >
                      <ImageDown className="size-3.5" />
                      <span>PNG</span>
                    </button>
                  </div>
                </div>

                {/* Multi-Framework Code Card */}
                <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-muted/35">
                  <div className="flex items-center justify-between gap-2 border-b border-border/60 px-2.5 py-1.5">
                    <div role="tablist" aria-label="Code framework" className="flex items-center gap-1">
                      {(
                        [
                          { id: "react", label: "React" },
                          { id: "vue", label: "Vue" },
                          { id: "svelte", label: "Svelte" },
                          { id: "js", label: "JS" },
                        ] as const
                      ).map((fw) => {
                        const active = framework === fw.id;
                        return (
                          <button
                            key={fw.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setFramework(fw.id)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-medium micro-transition",
                              active
                                ? "bg-background text-foreground shadow-2xs ring-1 ring-foreground/10"
                                : "text-muted-foreground hover:text-foreground",
                            )}
                          >
                            <FrameworkIcon id={fw.id} active={active} />
                            {active && <span>{fw.label}</span>}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => copy(currentSnippet)}
                      aria-label={copied ? "Copied code" : "Copy code"}
                      className="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground micro-transition hover:bg-background hover:text-foreground"
                    >
                      {copied ? (
                        <Check className="size-3.5 text-success" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </button>
                  </div>

                  <pre className="overflow-x-auto bg-background/80 p-3.5 font-mono text-xs leading-relaxed text-foreground">
                    <code>{currentSnippet}</code>
                  </pre>
                </div>

                {/* Community Report Option */}
                {open.record && (
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-caveat text-base">
                      {open.by} · {open.meta}
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                      aria-expanded={reporting}
                      onClick={() => setReporting((r) => !r)}
                    >
                      <Flag className="size-3.5" />
                      <span>Report</span>
                    </button>
                  </div>
                )}

                {open.record && reporting && (
                  <div className="mt-3 border-t border-border pt-3">
                    <ReportForm
                      handle={open.record.handle}
                      slug={open.record.slug}
                      version={open.record.version}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
