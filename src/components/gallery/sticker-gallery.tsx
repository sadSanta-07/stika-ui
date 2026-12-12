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
import posthog from "posthog-js";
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

type StickerEntryWithVariantMeta = StickerEntry & {
  group?: string;
  variantGroup?: string;
  baseId?: string;
  variantLabel?: string;
  swatch?: string;
};

type VariantItem = {
  key: string;
  label: string;
  swatch: string;
  entry: StickerEntryWithVariantMeta;
};

type Item = {
  key: string;
  kind: "catalog" | "community";
  category: StickerCategory | "community";
  name: string;
  by: string;
  meta: string;
  entry?: StickerEntryWithVariantMeta;
  variants?: VariantItem[];
  record?: StickerRecord;
};

type Filter = "all" | StickerCategory | "community";
type Framework = "react" | "vue" | "svelte" | "js";

const MODIFIER_TOKENS = new Set([
  "white",
  "black",
  "red",
  "pink",
  "rose",
  "rosa",
  "blue",
  "sky",
  "ice",
  "aqua",
  "fiesta",
  "cyan",
  "teal",
  "green",
  "emerald",
  "lime",
  "yellow",
  "citron",
  "lemon",
  "gold",
  "golden",
  "orange",
  "sunrise",
  "tangerine",
  "peach",
  "pacific",
  "coral",
  "pipeline",
  "purple",
  "violet",
  "lavender",
  "magenta",
  "ruby",
  "fantasy",
  "strawberry",
  "mango",
  "loco",
  "brown",
  "gray",
  "grey",
  "silver",
  "zero",
  "ultra",
  "original",
  "locarb",
  "lo",
  "carb",
  "dark",
  "light",
  "pastel",
  "neon",
  "retro",
  "classic",
  "mint",
  "indigo",
  "crimson",
  "amber",
]);

const KEYWORD_SWATCHES: [string, string][] = [
  ["citron", "#fdf888"],
  ["lemon", "#fdf888"],
  ["yellow", "#eab308"],
  ["rosa", "#fc869e"],
  ["strawberry", "#fc86ba"],
  ["fantasy", "#fd86d6"],
  ["ruby", "#fd86d6"],
  ["magenta", "#fd86d6"],
  ["pink", "#ec4899"],
  ["zero", "#e4e5f7"],
  ["white", "#e4e6ed"],
  ["fiesta", "#95e0f1"],
  ["aqua", "#95e0f1"],
  ["cyan", "#06b6d4"],
  ["teal", "#14b8a6"],
  ["mango", "#87c4fb"],
  ["sky", "#0ea5e9"],
  ["blue", "#87c9fd"],
  ["red", "#fc504a"],
  ["crimson", "#dc2626"],
  ["locarb", "#2b2a2d"],
  ["black", "#181715"],
  ["dark", "#181715"],
  ["violet", "#df87fc"],
  ["purple", "#a855f7"],
  ["pipeline", "#fd9987"],
  ["coral", "#fd9987"],
  ["pacific", "#fed8a7"],
  ["peach", "#fed8a7"],
  ["sunrise", "#ffab87"],
  ["orange", "#f97316"],
  ["original", "#03fc04"],
  ["green", "#16a34a"],
  ["mint", "#34d399"],
  ["gold", "#faad0b"],
  ["silver", "#b5b9c7"],
];

const IGNORED_SVG_FILLS = new Set([
  "none",
  "transparent",
  "currentcolor",
  "#000",
  "#000000",
  "#050507",
  "#050508",
  "#09090b",
  "#09090c",
  "#0a0a09",
  "#0a0a0d",
  "#0e0e14",
  "#12131a",
  "#131211",
  "#131215",
  "#1c1d26",
  "#1e1d1c",
  "#1e1d20",
  "#252433",
  "#3a374e",
  "#5b6073",
]);

const SIZE_STEPS = [48, 80, 128, 176, 220] as const;
const ROTATE_TICKS = Array.from({ length: 21 }, (_, i) => i - 10);

const highlightSpring = { type: "spring", stiffness: 700, damping: 45, mass: 0.5 } as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const TILE = 56;

const tileWidth = (item: Item) =>
  item.record ? TILE * Math.min(1, item.record.art.box.width / item.record.art.box.height) : TILE;

function splitIdentifierTokens(raw: string): string[] {
  return raw
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

function inferSwatchHex(entry: StickerEntryWithVariantMeta): string {
  if (entry.swatch) return entry.swatch;
  const haystack = `${entry.exportName} ${entry.id} ${entry.name}`.toLowerCase();
  for (const [kw, hex] of KEYWORD_SWATCHES) {
    if (haystack.includes(kw)) return hex;
  }
  return "#d8dce6";
}

function deriveVariantLabel(
  entry: StickerEntryWithVariantMeta,
  sharedWords: Set<string>,
): string {
  if (entry.variantLabel) return entry.variantLabel;
  const words = entry.name.split(/\s+/).filter(Boolean);
  const distinct = words.filter((w) => !sharedWords.has(w.toLowerCase()));
  return distinct.length > 0 ? distinct.join(" ") : entry.name;
}

function buildCatalogItems(entries: StickerEntry[]): Item[] {
  const typedEntries = entries as StickerEntryWithVariantMeta[];

  // First count first+last token envelopes (e.g. Monster*Can) within each category
  const envelopeCounts = new Map<string, number>();
  for (const e of typedEntries) {
    const tokens = splitIdentifierTokens(e.exportName || e.id);
    if (tokens.length >= 3) {
      const envKey = `${e.category}:${tokens[0].toLowerCase()}*${tokens[tokens.length - 1].toLowerCase()}`;
      envelopeCounts.set(envKey, (envelopeCounts.get(envKey) ?? 0) + 1);
    }
  }

  const groups = new Map<string, StickerEntryWithVariantMeta[]>();
  const groupOrder: string[] = [];

  for (const e of typedEntries) {
    const explicitGroup = e.group ?? e.variantGroup ?? e.baseId;
    let groupKey: string;

    if (explicitGroup) {
      groupKey = `${e.category}:${explicitGroup}`;
    } else {
      const tokens = splitIdentifierTokens(e.exportName || e.id);
      const envKey =
        tokens.length >= 3
          ? `${e.category}:${tokens[0].toLowerCase()}*${tokens[tokens.length - 1].toLowerCase()}`
          : "";

      if (envKey && (envelopeCounts.get(envKey) ?? 0) > 1) {
        groupKey = envKey;
      } else {
        const coreTokens = tokens.filter((t) => !MODIFIER_TOKENS.has(t.toLowerCase()));
        const stem = (coreTokens.length > 0 ? coreTokens : tokens).join("").toLowerCase();
        groupKey = `${e.category}:${stem}`;
      }
    }

    if (!groups.has(groupKey)) {
      groups.set(groupKey, []);
      groupOrder.push(groupKey);
    }
    groups.get(groupKey)!.push(e);
  }

  return groupOrder.map<Item>((groupKey) => {
    const members = groups.get(groupKey)!;
    const primary = members[0];

    // Find words shared across all variants in this group so labels stay clean (e.g. "Ultra Rosa")
    const sharedWords = new Set<string>();
    if (members.length > 1) {
      const firstWords = primary.name.split(/\s+/).map((w) => w.toLowerCase());
      for (const w of firstWords) {
        if (
          members.every((m) =>
            m.name
              .split(/\s+/)
              .map((mw) => mw.toLowerCase())
              .includes(w),
          )
        ) {
          sharedWords.add(w);
        }
      }
    }

    const variants: VariantItem[] = members.map((m) => ({
      key: m.id,
      label: members.length > 1 ? deriveVariantLabel(m, sharedWords) : "Original",
      swatch: inferSwatchHex(m),
      entry: m,
    }));

    return {
      key: `b:${primary.id}`,
      kind: "catalog",
      category: primary.category,
      name: primary.name,
      by: "Stika",
      meta: STICKER_CATEGORIES.find((c) => c.id === primary.category)?.label ?? "Catalog",
      entry: primary,
      variants,
    };
  });
}

function renderArt(
  item: Item,
  size: number,
  peel: boolean,
  rotate = 0,
  variant?: VariantItem,
) {
  const activeEntry = variant?.entry ?? item.entry;
  if (activeEntry) {
    return (
      <activeEntry.Component
        size={size}
        peel={peel}
        rotate={rotate}
        alt={activeEntry.name}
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
    />
  );
}

function snippetFor(
  item: Item,
  framework: Framework,
  size: number,
  peel: boolean,
  rotate: number,
  variant?: VariantItem,
) {
  const activeEntry = variant?.entry ?? item.entry;
  const activeName = activeEntry ? activeEntry.name : item.name;
  const extraProps = [
    `size={${size}}`,
    rotate !== 0 ? `rotate={${rotate}}` : "",
    peel ? "peel" : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (framework === "react") {
    if (activeEntry) {
      return `import { ${activeEntry.exportName} } from "stika";\n\n<${activeEntry.exportName} ${extraProps} />`;
    }
    const r = item.record!;
    return `import { CommunitySticker } from "stika";\n\n<CommunitySticker id="${r.handle}/${r.slug}@${r.version}" ${extraProps} />`;
  }

  const slug = activeEntry
    ? activeEntry.id.toLowerCase()
    : `${item.record!.handle}-${item.record!.slug}`;
  const transformAttr = rotate ? ` style="transform: rotate(${rotate}deg)"` : "";

  if (framework === "vue") {
    return `<template>\n  <img\n    src="/stickers/${slug}.svg"\n    alt="${activeName}"\n    width="${size}"\n    height="${size}"${transformAttr}\n  />\n</template>`;
  }

  if (framework === "svelte") {
    return `<img\n  src="/stickers/${slug}.svg"\n  alt="${activeName}"\n  width={${size}}\n  height={${size}}${transformAttr}\n/>`;
  }

  return `const img = document.createElement("img");\nimg.src = "/stickers/${slug}.svg";\nimg.alt = "${activeName}";\nimg.width = ${size};${rotate ? `\nimg.style.transform = "rotate(${rotate}deg)";` : ""}\ndocument.body.appendChild(img);`;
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

function VariantSwatchButton({
  variant,
  active,
  onSelect,
}: {
  variant: VariantItem;
  active: boolean;
  onSelect: () => void;
}) {
  const probeRef = useRef<HTMLSpanElement>(null);
  const [sampledBg, setSampledBg] = useState<string | null>(null);


  useEffect(() => {
    if (variant.entry.swatch) return;

    const svg = probeRef.current?.querySelector("svg");
    if (!svg) return;

    const gradient = svg.querySelector("linearGradient");

    if (gradient) {
      const stops = Array.from(gradient.querySelectorAll("stop"))
        .map((stop) => {
          const color =
            stop.getAttribute("stop-color") || stop.style.stopColor;

          if (!color) return null;

          const rawOffset = stop.getAttribute("offset");
          let offset = "";

          if (rawOffset) {
            offset = rawOffset.endsWith("%")
              ? ` ${rawOffset}`
              : ` ${Number(rawOffset) * 100}%`;
          }

          return `${color}${offset}`;
        })
        .filter((value): value is string => value !== null);

      if (stops.length) {
        setSampledBg(`linear-gradient(135deg, ${stops.join(", ")})`);
        return;
      }
    }

    // Fallback: retain the existing direct-fill detection.
    const counts = new Map<string, number>();
    const nodes = svg.querySelectorAll("[fill]");

    nodes.forEach((el) => {
      const raw = el.getAttribute("fill")?.trim();
      if (!raw) return;

      const lower = raw.toLowerCase();

      // Ignore gradient references; they aren't actual CSS colours.
      if (
        lower.startsWith("url(") ||
        IGNORED_SVG_FILLS.has(lower)
      ) {
        return;
      }

      const w = Number(el.getAttribute("width") ?? 1);
      const h = Number(el.getAttribute("height") ?? 1);
      const weight =
        Number.isFinite(w * h) && w * h > 0 ? w * h : 1;

      counts.set(raw, (counts.get(raw) ?? 0) + weight);
    });

    if (!counts.size) return;

    const sorted = Array.from(counts.entries()).sort(
      (a, b) => b[1] - a[1],
    );

    const primary = sorted[0][0];
    const secondary = sorted.find(
      ([hex]) => hex.toLowerCase() !== primary.toLowerCase(),
    )?.[0];

    if (
      (primary.toLowerCase() === "#2b2a2d" ||
        primary.toLowerCase() === "#2b2a29") &&
      secondary
    ) {
      setSampledBg(
        `linear-gradient(135deg, ${primary} 52%, ${secondary} 52%)`,
      );
    } else {
      setSampledBg(primary);
    }
  }, [variant]);


  const background = sampledBg ?? variant.swatch;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Color: ${variant.label}`}
      aria-pressed={active}
      title={variant.label}
      className={cn(
        "relative size-4.5 shrink-0 rounded-full ring-1 ring-inset ring-black/15 transition-transform duration-150",
        active
          ? "scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-background"
          : "hover:scale-110",
      )}
      style={{ background }}
    >
      <span ref={probeRef} aria-hidden className="pointer-events-none sr-only">
        <variant.entry.Component size={16} peel={false} alt="" />
      </span>
    </button>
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
  const [variantKey, setVariantKey] = useState<string | null>(null);
  const [size, setSize] = useState(80);
  const [rotate, setRotate] = useState(0);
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
      ...buildCatalogItems(STICKERS),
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
      if (!q) return true;
      if (i.name.toLowerCase().includes(q) || i.by.toLowerCase().includes(q)) return true;
      return (
        i.variants?.some(
          (v) =>
            v.entry.name.toLowerCase().includes(q) || v.label.toLowerCase().includes(q),
        ) ?? false
      );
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
  const activeVariant = open?.variants?.length
    ? (open.variants.find((v) => v.key === variantKey) ?? open.variants[0])
    : undefined;

  const show = (key: string) => {
    lastOpened.current = key;
    const target = items.find((i) => i.key === key);
    const q = query.trim().toLowerCase();
    const matchedVariant =
      q && target?.variants?.length
        ? target.variants.find(
          (v) =>
            v.entry.name.toLowerCase().includes(q) || v.label.toLowerCase().includes(q),
        )
        : undefined;

    setReporting(false);
    setCopied(false);
    setSize(80);
    setRotate(0);
    setVariantKey(matchedVariant?.key ?? target?.variants?.[0]?.key ?? null);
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
      posthog.capture("sticker_snippet_copied", {
        framework,
        sticker_source: open?.record ? "community" : "built_in",
        copy_method: "dialog",
      });
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  };

  const quickCopy = async (item: Item) => {
    try {
      await navigator.clipboard.writeText(snippetFor(item, "react", 80, true, 0));
      posthog.capture("sticker_snippet_copied", {
        framework: "react",
        sticker_source: item.record ? "community" : "built_in",
        copy_method: "quick_copy",
      });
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
      const art = item.record.art;

      if (art.type === "svg") {
        return art.svg;
      }

      return artToSvgString(art);
    }
    return null;
  };

  const getExportBaseName = (item: Item) => {
    if (item.record) return `${item.record.handle}-${item.record.slug}`;
    const targetEntry = activeVariant?.entry ?? item.entry!;
    return targetEntry.id.toLowerCase();
  };

  const downloadSvg = (item: Item) => {
    const svgStr = getExportSvgString(item);
    if (!svgStr) return;
    const url = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${getExportBaseName(item)}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    posthog.capture("sticker_downloaded", {
      download_format: "svg",
      sticker_source: item.record ? "community" : "built_in",
    });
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
          a.download = `${getExportBaseName(item)}.png`;
          a.click();
          URL.revokeObjectURL(pngUrl);
          posthog.capture("sticker_downloaded", {
            download_format: "png",
            sticker_source: item.record ? "community" : "built_in",
          });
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
    ? snippetFor(open, framework, size, peel, rotate, activeVariant)
    : "";
  const dialogDisplayName = activeVariant ? activeVariant.entry.name : open?.name;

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
                      {dialogDisplayName}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1">
                    <div className="flex items-center gap-2 rounded-full bg-muted/60 px-3 py-1.5">
                      <span className="text-xs font-medium text-muted-foreground">
                        Peel on hover
                      </span>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={peel}
                        aria-label="Peel on hover"
                        onClick={() => setPeel((p) => !p)}
                        className={cn(
                          "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                          peel ? "bg-foreground" : "bg-muted-foreground/30",
                        )}
                      >
                        <span
                          className={cn(
                            "inline-block size-3.5 rounded-full bg-background shadow-xs transition-transform",
                            peel ? "translate-x-[18px]" : "translate-x-[3px]",
                          )}
                        />
                      </button>
                    </div>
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
                    {renderArt(open, size, peel, rotate, activeVariant)}
                  </div>
                </div>

                {/* Controls: Size, Rotate, Folder Color Variants */}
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

                  {/* Color Row — renders only the custom color variants created for this sticker */}
                  {open.variants && open.variants.length > 1 && activeVariant && (
                    <div className="flex items-center gap-3">
                      <div className="flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                        <Palette className="size-3.5" />
                        <span>Color</span>
                      </div>

                      <div className="flex flex-1 flex-wrap items-center gap-1.5 rounded-full bg-background px-2 py-1.5 ring-1 ring-inset ring-foreground/[0.08]">
                        {open.variants.map((variant) => (
                          <VariantSwatchButton
                            key={variant.key}
                            variant={variant}
                            active={activeVariant.key === variant.key}
                            onSelect={() => setVariantKey(variant.key)}
                          />
                        ))}
                      </div>

                      <span
                        title={activeVariant.label}
                        className="w-20 truncate text-right font-mono text-xs text-muted-foreground"
                      >
                        {activeVariant.label}
                      </span>
                    </div>
                  )}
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