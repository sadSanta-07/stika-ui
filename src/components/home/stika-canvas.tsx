"use client";

import {
  animate,
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type AnimationPlaybackControls,
} from "motion/react";
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type WheelEvent,
} from "react";
import { Check, Copy, Moon, Sun, X } from "lucide-react";
import { ArtSticker } from "@/components/sticker/art-sticker";
import { STICKERS, type StickerEntry } from "@/components/stickers/registry";
import { HomeView } from "@/components/home/home-view";
import type { StickerRecord } from "@/lib/stickers/types";
import { cn } from "@/lib/utils";

const DRAG_THRESHOLD_PX = 5;
const KEYBOARD_PAN_STEP_PX = 120;

const PAPER_FOLLOW_SPRING = { stiffness: 340, damping: 32, mass: 0.48 } as const;
const PAPER_TILT_SPRING = { stiffness: 280, damping: 26, mass: 0.5 } as const;

const WORLD_BOUNDS = {
  minX: -900,
  maxX: 900,
  minY: -650,
  maxY: 650,
};

const RING_SPOTS = [
  { x: -370, y: -190, size: 108, rotate: -10 },
  { x: 370, y: -180, size: 104, rotate: 9 },
  { x: -410, y: 70, size: 100, rotate: 7 },
  { x: 400, y: 80, size: 106, rotate: -8 },
  { x: -240, y: -300, size: 96, rotate: 11 },
  { x: 250, y: -290, size: 98, rotate: -11 },
  { x: -260, y: 270, size: 104, rotate: -7 },
  { x: 260, y: 265, size: 102, rotate: 8 },
  { x: -570, y: -80, size: 96, rotate: -12 },
  { x: 570, y: -60, size: 98, rotate: 10 },
  { x: -540, y: 220, size: 92, rotate: 6 },
  { x: 550, y: 210, size: 94, rotate: -9 },
  { x: 0, y: -330, size: 96, rotate: -4 },
  { x: 0, y: 310, size: 96, rotate: 5 },
  { x: -690, y: 70, size: 92, rotate: -8 },
  { x: 690, y: 80, size: 92, rotate: 9 },
  { x: -430, y: -370, size: 94, rotate: 8 },
  { x: 430, y: -360, size: 94, rotate: -7 },
  { x: -420, y: 390, size: 94, rotate: -10 },
  { x: 420, y: 380, size: 94, rotate: 11 },
  { x: -160, y: 430, size: 90, rotate: 6 },
  { x: 170, y: 425, size: 90, rotate: -6 },
  { x: -170, y: -440, size: 90, rotate: -8 },
  { x: 180, y: -435, size: 90, rotate: 7 },

  // Outer ring (18 more spots inside WORLD_BOUNDS, clear of center & ZONES)
  { x: 0, y: -530, size: 90, rotate: 5 },
  { x: -310, y: -550, size: 88, rotate: -9 },
  { x: 310, y: -545, size: 88, rotate: 8 },
  { x: -610, y: -470, size: 88, rotate: -7 },
  { x: 610, y: -465, size: 88, rotate: 9 },
  { x: -730, y: -230, size: 90, rotate: 10 },
  { x: 730, y: -220, size: 90, rotate: -10 },
  { x: -820, y: -40, size: 88, rotate: -6 },
  { x: 820, y: -30, size: 88, rotate: 7 },
  { x: -810, y: 210, size: 88, rotate: 8 },
  { x: 810, y: 215, size: 88, rotate: -8 },
  { x: -710, y: 390, size: 90, rotate: -9 },
  { x: 710, y: 385, size: 90, rotate: 9 },
  { x: 0, y: 510, size: 90, rotate: -5 },
  { x: -300, y: 545, size: 88, rotate: 7 },
  { x: 300, y: 540, size: 88, rotate: -7 },
  { x: -570, y: 530, size: 88, rotate: 10 },
  { x: 570, y: 525, size: 88, rotate: -10 },
];

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

function rubberBandClamp(v: number, min: number, max: number, factor = 0.28) {
  if (v < min) return min - (min - v) * factor;
  if (v > max) return max + (v - max) * factor;
  return v;
}

type CanvasItem = {
  key: string;
  kind: "catalog" | "community";
  name: string;
  by: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
  entry?: StickerEntry;
  record?: StickerRecord;
};

// Safe cutout around the centered HomeView hero box (half-widths + padding)
const HERO_SAFE_X = 290;
const HERO_SAFE_Y = 200;

const ZONES = [
  { id: "catalog", label: "catalog stickers", x: -470, y: -280 },
  { id: "peel", label: "peel on hover", x: 470, y: -270 },
  { id: "community", label: "community doodles", x: -460, y: 320 },
  { id: "drag", label: "drag anywhere to pan", x: 460, y: 315 },
];

const BASE_ONLY_EXPORTS = new Set([
  "kyodoCat",
  "MonsterMangoLocoCan",
]);

const isVariant = (exportName: string) =>
  (exportName.startsWith("KyodoCat") || exportName.startsWith("Monster")) &&
  !BASE_ONLY_EXPORTS.has(exportName);
const STICKER_RETURN_SPRING = { type: "spring", stiffness: 260, damping: 28 } as const;

const CanvasSticker = memo(function CanvasSticker({
  item,
  index,
  posScale,
  stickerScale,
  reduceMotion,
  onSelect,
  onMove,
}: {
  item: CanvasItem;
  index: number;
  posScale: number;
  stickerScale: number;
  reduceMotion: boolean | null;
  onSelect: (item: CanvasItem) => void;
  onMove: (key: string, x: number, y: number) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const dragStateRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const px = Math.round(item.x * posScale);
  const py = Math.round(item.y * posScale);
  const renderedSize = Math.round(item.size * stickerScale);
  const hoverTilt = item.rotate + (item.rotate >= 0 ? -8 : 8);

  const mvX = useMotionValue(px);
  const mvY = useMotionValue(py);

  // Smoothly glide back when positions reset (e.g., clicking "stika" or pressing Home)
  useEffect(() => {
    if (dragStateRef.current?.moved) return;
    if (reduceMotion) {
      mvX.jump(px);
      mvY.jump(py);
      return;
    }
    const ctrlX = animate(mvX, px, STICKER_RETURN_SPRING);
    const ctrlY = animate(mvY, py, STICKER_RETURN_SPRING);
    return () => {
      ctrlX.stop();
      ctrlY.stop();
    };
  }, [px, py, mvX, mvY, reduceMotion]);

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    mvX.stop();
    mvY.stop();
    dragStateRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: item.x,
      startY: item.y,
      lastX: item.x,
      lastY: item.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;

    if (!drag.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      drag.moved = true;
      setDragging(true);
    }

    if (drag.moved) {
      const nextX = clamp(
        Math.round(drag.startX + dx / posScale),
        WORLD_BOUNDS.minX,
        WORLD_BOUNDS.maxX,
      );
      const nextY = clamp(
        Math.round(drag.startY + dy / posScale),
        WORLD_BOUNDS.minY,
        WORLD_BOUNDS.maxY,
      );
      drag.lastX = nextX;
      drag.lastY = nextY;

      // Instant 1:1 follow during drag with zero React re-renders
      mvX.jump(Math.round(nextX * posScale));
      mvY.jump(Math.round(nextY * posScale));
    }
  };

  const handlePointerEnd = (e: PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragStateRef.current = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.moved) {
      suppressClickRef.current = true;
      setDragging(false);
      onMove(item.key, drag.lastX, drag.lastY);
      requestAnimationFrame(() => {
        suppressClickRef.current = false;
      });
    }
  };

  return (
    <m.div
      data-no-pan=""
      style={{
        x: mvX,
        y: mvY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className={cn(
        "absolute left-0 top-0 w-max will-change-transform",
        dragging && "z-20",
      )}
    >
      <div
        style={{ "--enter-delay": `${Math.min(400, index * 24)}ms` } as CSSProperties}
        className={reduceMotion ? undefined : "canvas-sticker-enter"}
      >
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClick={() => {
            if (suppressClickRef.current) return;
            onSelect(item);
          }}
          aria-label={`${item.name} by ${item.by}`}
          style={
            {
              "--sticker-rot": `${item.rotate}deg`,
              "--sticker-hover-rot": `${hoverTilt}deg`,
            } as CSSProperties
          }
          className={cn(
            "canvas-sticker-btn group relative flex items-center justify-center rounded-2xl p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring",
            dragging ? "cursor-grabbing scale-105" : "cursor-grab",
          )}
        >
          {item.entry ? (
            <item.entry.Component size={renderedSize} peel alt={item.name} />
          ) : (
            <ArtSticker
              art={item.record!.art}
              alt={item.name}
              size={
                renderedSize *
                Math.min(1, item.record!.art.box.width / item.record!.art.box.height)
              }
              peel
            />
          )}
        </button>
      </div>
    </m.div>
  );
});

const INITIAL_STICKER_COUNT = 14;

export function StikaCanvas({ community }: { community: StickerRecord[] }) {
  const reduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [isDragging, setIsDragging] = useState(false);
  const [selected, setSelected] = useState<CanvasItem | null>(null);
  const [previewSize, setPreviewSize] = useState(160);
  const [previewDark, setPreviewDark] = useState(false);
  const [copied, setCopied] = useState(false);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [showOuterStickers, setShowOuterStickers] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowOuterStickers(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handleMoveSticker = useCallback((key: string, x: number, y: number) => {
    setPositions((prev) => ({ ...prev, [key]: { x, y } }));
  }, []);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const cameraX = useSpring(rawX, PAPER_FOLLOW_SPRING);
  const cameraY = useSpring(rawY, PAPER_FOLLOW_SPRING);

  const paperScaleRaw = useMotionValue(1);
  const paperTiltRaw = useMotionValue(0);
  const paperScale = useSpring(paperScaleRaw, PAPER_TILT_SPRING);
  const paperTilt = useSpring(paperTiltRaw, PAPER_TILT_SPRING);

  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startCamX: number;
    startCamY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const glideAnimRef = useRef<{ x?: AnimationPlaybackControls; y?: AnimationPlaybackControls }>({});

  useEffect(() => {
    const updateSize = () => setViewportWidth(window.innerWidth);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const stopGlide = useCallback(() => {
    glideAnimRef.current.x?.stop();
    glideAnimRef.current.y?.stop();
  }, []);

  const centerCanvas = useCallback(() => {
    stopGlide();
    targetX.current = 0;
    targetY.current = 0;
    setPositions({}); // Reset all dragged stickers back to RING_SPOTS
    if (reduceMotion) {
      rawX.jump(0);
      rawY.jump(0);
      return;
    }
    glideAnimRef.current.x = animate(rawX, 0, { type: "spring", stiffness: 260, damping: 28 });
    glideAnimRef.current.y = animate(rawY, 0, { type: "spring", stiffness: 260, damping: 28 });
  }, [rawX, rawY, reduceMotion, stopGlide]);

  useEffect(() => {
    const onCenter = () => centerCanvas();
    window.addEventListener("stika:center-canvas", onCenter);
    return () => window.removeEventListener("stika:center-canvas", onCenter);
  }, [centerCanvas]);

  const items: CanvasItem[] = useMemo(() => {
    const merged = [
      ...STICKERS.filter((entry) => !isVariant(entry.exportName)).map((entry) => ({
        key: `b:${entry.id}`,
        kind: "catalog" as const,
        name: entry.name,
        by: "Stika",
        entry,
      })),
      ...community.map((record) => ({
        key: `c:${record.handle}/${record.slug}`,
        kind: "community" as const,
        name: record.name,
        by: `@${record.handle}`,
        record,
      })),
    ];

    return merged.slice(0, RING_SPOTS.length).map((m, i) => {
      const spot = RING_SPOTS[i];
      const customPos = positions[m.key];
      return {
        ...m,
        ...spot,
        x: customPos ? customPos.x : spot.x,
        y: customPos ? customPos.y : spot.y,
      };
    });
  }, [community, positions]);

  const isMobile = viewportWidth < 640;
  const posScale = isMobile ? 0.62 : 1;
  const stickerScale = isMobile ? 0.78 : 1;

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("[data-no-pan]")) return;
    stopGlide();
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCamX: targetX.current,
      startCamY: targetY.current,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;

    if (!drag.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      drag.moved = true;
      setIsDragging(true);
      if (!reduceMotion) {
        paperScaleRaw.set(0.992);
      }
    }

    if (drag.moved) {
      const nextX = rubberBandClamp(drag.startCamX + dx, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
      const nextY = rubberBandClamp(drag.startCamY + dy, WORLD_BOUNDS.minY, WORLD_BOUNDS.maxY);
      targetX.current = nextX;
      targetY.current = nextY;
      rawX.set(nextX);
      rawY.set(nextY);
      if (!reduceMotion) {
        paperTiltRaw.set(clamp(dx * 0.008, -1.2, 1.2));
      }
    }
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (drag.moved) {
      suppressClickRef.current = true;
      requestAnimationFrame(() => {
        suppressClickRef.current = false;
      });
      setIsDragging(false);
      paperScaleRaw.set(1);
      paperTiltRaw.set(0);

      const clampedX = clamp(targetX.current, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
      const clampedY = clamp(targetY.current, WORLD_BOUNDS.minY, WORLD_BOUNDS.maxY);
      if (clampedX !== targetX.current || clampedY !== targetY.current) {
        targetX.current = clampedX;
        targetY.current = clampedY;
        rawX.set(clampedX);
        rawY.set(clampedY);
      }
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (selected) return;
    stopGlide();
    const nextX = clamp(targetX.current - e.deltaX, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
    const nextY = clamp(targetY.current - e.deltaY, WORLD_BOUNDS.minY, WORLD_BOUNDS.maxY);
    targetX.current = nextX;
    targetY.current = nextY;
    rawX.set(nextX);
    rawY.set(nextY);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Home") {
      e.preventDefault();
      centerCanvas();
      return;
    }
    let dx = 0;
    let dy = 0;
    if (e.key === "ArrowLeft") dx = KEYBOARD_PAN_STEP_PX;
    else if (e.key === "ArrowRight") dx = -KEYBOARD_PAN_STEP_PX;
    else if (e.key === "ArrowUp") dy = KEYBOARD_PAN_STEP_PX;
    else if (e.key === "ArrowDown") dy = -KEYBOARD_PAN_STEP_PX;
    else return;

    e.preventDefault();
    const nextX = clamp(targetX.current + dx, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
    const nextY = clamp(targetY.current + dy, WORLD_BOUNDS.minY, WORLD_BOUNDS.maxY);
    targetX.current = nextX;
    targetY.current = nextY;
    rawX.set(nextX);
    rawY.set(nextY);
  };

  const handleSelectSticker = useCallback((item: CanvasItem) => {
    if (suppressClickRef.current) return;
    setPreviewSize(160);
    setCopied(false);
    setSelected(item);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const codeSnippet = selected
    ? selected.entry
      ? `import { ${selected.entry.exportName} } from "stika";\n\n<${selected.entry.exportName} size={${previewSize}} peel />`
      : `import { CommunitySticker } from "stika";\n\n<CommunitySticker id="${selected.record!.handle}/${selected.record!.slug}@${selected.record!.version}" size={${previewSize}} peel />`
    : "";

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  };

  const visibleItems = showOuterStickers
    ? items
    : items.slice(0, INITIAL_STICKER_COUNT);

  return (
    <LazyMotion features={domAnimation}>
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="canvas"
        aria-label="Sticker canvas. Drag or use arrow keys to pan, Home to recenter."
        className={cn(
          "relative h-dvh w-screen overflow-hidden select-none bg-transparent touch-none outline-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <m.div
          style={{
            x: cameraX,
            y: cameraY,
            scale: reduceMotion ? 1 : paperScale,
            rotate: reduceMotion ? 0 : paperTilt,
          }}
          className="absolute left-1/2 top-1/2 size-0 will-change-transform"
        >
          {/* Seamless subtle dot-grid surface over the frost mesh */}
          <div
            aria-hidden
            style={{ width: 4800, height: 3600, left: -2400, top: -1800 }}
            className="pointer-events-none absolute [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:22px_22px]"
          />

          {/* Centered Hero */}
          <div
            style={{ transform: "translate3d(0px, -16px, 0) translate(-50%, -50%)" }}
            className="absolute left-0 top-0 w-max"
          >
            <HomeView />
          </div>

          {/* Handwritten zone labels */}
          {ZONES.map((z) => (
            <div
              key={z.id}
              aria-hidden
              style={{
                transform: `translate3d(${Math.round(z.x * posScale)}px, ${Math.round(z.y * posScale)}px, 0) translate(-50%, -50%)`,
              }}
              className="pointer-events-none absolute left-0 top-0 w-max whitespace-nowrap text-center"
            >
              <span className="font-caveat text-[20px] leading-none text-muted-foreground/65 sm:text-[24px]">
                {z.label}
              </span>
            </div>
          ))}

          {visibleItems.map((item, i) => (
            <CanvasSticker
              key={item.key}
              item={item}
              index={i}
              posScale={posScale}
              stickerScale={stickerScale}
              reduceMotion={reduceMotion}
              onSelect={handleSelectSticker}
              onMove={handleMoveSticker}
            />
          ))}
        </m.div>

        {/* Quick inspection dialog */}
        <AnimatePresence>
          {selected && (
            <m.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelected(null)}
              data-no-pan=""
              className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/25 p-4 backdrop-blur-[2px]"
            >
              <m.div
                role="dialog"
                aria-modal="true"
                aria-label={selected.name}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="paper-card w-full max-w-[460px] p-5"
              >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">{selected.name}</h2>
                  <p className="font-caveat text-xl leading-none text-muted-foreground">
                    {selected.by} · {selected.kind}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewDark((d) => !d)}
                    aria-label="Toggle preview background"
                    className="flex size-9 items-center justify-center rounded-xl text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                  >
                    {previewDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close"
                    className="flex size-9 items-center justify-center rounded-xl text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              <div
                className={cn(
                  "blueprint-bg mt-4 flex min-h-[210px] items-center justify-center rounded-2xl border border-border p-6 micro-transition",
                  previewDark && "preview-dark",
                )}
              >
                {selected.entry ? (
                  <selected.entry.Component size={previewSize} peel alt={selected.name} />
                ) : (
                  <ArtSticker
                    art={selected.record!.art}
                    alt={selected.name}
                    size={
                      previewSize *
                      Math.min(1, selected.record!.art.box.width / selected.record!.art.box.height)
                    }
                    peel
                  />
                )}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground">Size</span>
                <input
                  type="range"
                  min={64}
                  max={220}
                  value={previewSize}
                  onChange={(e) => setPreviewSize(Number(e.target.value))}
                  className="h-2 flex-1 accent-foreground"
                />
                <span className="w-10 text-right font-mono text-xs tabular-nums text-muted-foreground">
                  {previewSize}px
                </span>
              </div>

              <pre className="mt-3 overflow-x-auto rounded-xl bg-muted/70 p-3 font-mono text-xs text-foreground">
                <code>{codeSnippet}</code>
              </pre>

              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-foreground px-4 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97]"
                >
                  {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  <span>{copied ? "Copied" : "Copy JSX"}</span>
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
    </LazyMotion>
  );
}
