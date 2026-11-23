"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArtSticker } from "@/components/sticker/art-sticker";
import { DrawnSticker } from "@/components/sticker/drawn-sticker";
import { STICKERS } from "@/components/stickers/registry";
import type { DrawnStroke } from "@/lib/draw/export";
import type { StickerRecord } from "@/lib/stickers/types";
import { HeroPad } from "./hero-pad";

// Where stickers sit on the desktop hero, as % of the hero box. Fixed, so server and client agree.
// The drawing pad takes the middle right, so stickers hug its edges and the page borders.
const SPOTS = [
  { x: 42, y: 3, size: 140, rot: -8 },
  { x: 84, y: 2, size: 130, rot: 10 },
  { x: 90, y: 38, size: 110, rot: -10 },
  { x: 45, y: 62, size: 150, rot: 8 },
  { x: 79, y: 78, size: 140, rot: -6 },
  { x: 36, y: 84, size: 120, rot: 12 },
  { x: 62, y: 86, size: 110, rot: -12 },
  { x: 92, y: 64, size: 100, rot: 8 },
];

// Where the visitor's own stickers land (cycled), near the bottom so they never cover the pad.
const STUCK_SPOTS = [
  { x: 54, y: 84, rot: -5 },
  { x: 70, y: 88, rot: 7 },
  { x: 84, y: 60, rot: -9 },
  { x: 38, y: 72, rot: 6 },
];

type Piece = { key: string; render: (size: number) => React.ReactNode };

/**
 * The hero's right side. Catalog stickers first, then the newest community ones, scattered around
 * a drawing pad. Anything the visitor draws and sticks joins them. Desktop: scattered and
 * draggable. Mobile: the pad, then a tidy row.
 */
export function HeroStickers({ community = [] }: { community?: StickerRecord[] }) {
  const [stuck, setStuck] = useState<DrawnStroke[][]>([]);
  const last = stuck.length ? stuck[stuck.length - 1] : null;

  const pieces: Piece[] = [
    ...STICKERS.map((s) => ({
      key: `b:${s.id}`,
      render: (size: number) => <s.Component size={size} peel />,
    })),
    ...community.map((r) => ({
      key: `c:${r.handle}/${r.slug}`,
      render: (size: number) => (
        <ArtSticker
          art={r.art}
          alt={r.name}
          size={size * Math.min(1, r.art.box.width / r.art.box.height)}
          peel
        />
      ),
    })),
  ].slice(0, SPOTS.length);

  const onStick = (strokes: DrawnStroke[]) => setStuck((s) => [...s, strokes]);

  return (
    <>
      {/* Desktop */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {pieces.map((p, i) => {
          const s = SPOTS[i];
          return (
            <motion.div
              key={p.key}
              drag
              dragMomentum={false}
              whileDrag={{ scale: 1.06, rotate: s.rot - 3 }}
              initial={{ opacity: 0, y: -40, scale: 1.25, rotate: s.rot }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: s.rot }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.25, delay: 0.1 + i * 0.08 }}
              className="pointer-events-auto absolute z-20 cursor-grab touch-none active:cursor-grabbing"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              {p.render(s.size)}
            </motion.div>
          );
        })}

        <div className="pointer-events-auto absolute left-[56%] top-[6%] z-10 w-[380px] rotate-[-1.5deg]">
          <HeroPad onStick={onStick} last={last} />
        </div>

        {stuck.map((strokes, i) => {
          const s = STUCK_SPOTS[i % STUCK_SPOTS.length];
          return (
            <motion.div
              key={i}
              drag
              dragMomentum={false}
              whileDrag={{ scale: 1.06 }}
              initial={{ opacity: 0, y: -120, scale: 0.5, rotate: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: s.rot }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              className="pointer-events-auto absolute z-30 cursor-grab touch-none active:cursor-grabbing"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              <DrawnSticker strokes={strokes} fit={130} peel alt="Your sticker" />
            </motion.div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="mt-12 flex flex-col gap-8 lg:hidden">
        <HeroPad onStick={onStick} last={last} />
        <div className="flex flex-wrap items-end gap-6">
          {stuck.map((strokes, i) => (
            <DrawnSticker key={`s${i}`} strokes={strokes} fit={110} alt="Your sticker" />
          ))}
          {pieces.slice(0, 5).map((p, i) => (
            <div key={p.key} style={{ rotate: `${SPOTS[i].rot}deg` }}>
              {p.render(100)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}