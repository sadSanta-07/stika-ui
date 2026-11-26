/**
 * The peel effect, tuned in one place. Edit these numbers and every sticker changes.
 */
export const peelConfig = {
  /** Max tilt in degrees when the cursor is at the sticker's edge. */
  maxTilt: 14,
  /** How far the sticker rises on hover, in px. */
  lift: 7,
  /** Extra scale on hover (0.06 = 6% bigger). */
  scale: 0.06,
  /** 3D perspective depth in px. Lower = more dramatic. */
  perspective: 620,
  /** How fast the sticker follows the cursor, in ms (used as fallback). */
  followMs: 90,
  /** How long it takes to settle back after the cursor leaves, in ms. */
  settleMs: 460,
  /** The settle curve. Overshoots slightly, which gives the "stick" bounce. */
  settleEase: "cubic-bezier(0.22, 1.5, 0.36, 1)",

  // --- Physical feel & lighting ---
  /** Spring damping while tracking cursor (0.15 = silky, 0.28 = snappy). */
  smoothing: 0.22,
  /** How much the pivot shifts away from the cursor so the hovered corner peels up (0–50). */
  hingeShift: 34,
  /** Specular vinyl gloss / holographic intensity (0 to 1). */
  sheenStrength: 0.55,
  /** Default sheen style when `peel` is enabled: "sheen" (glossy vinyl) or "holo" (rainbow foil). */
  sheenMode: "sheen" as "sheen" | "holo",
  /** Elevated shadow Y offset (px) when lifted. */
  liftShadowY: 13,
  /** Elevated shadow blur (px) when lifted. */
  liftShadowBlur: 15,
  /** Elevated shadow opacity when lifted. */
  liftShadowAlpha: 0.24,
} as const;