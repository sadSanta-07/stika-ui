/**
 * The peel effect, tuned in one place. Edit these numbers and every sticker changes.
 */
export const peelConfig = {
  /** Max tilt in degrees when the cursor is at the sticker's edge. */
  maxTilt: 12,
  /** How far the sticker rises on hover, in px. */
  lift: 6,
  /** Extra scale on hover (0.06 = 6% bigger). */
  scale: 0.06,
  /** 3D perspective depth in px. Lower = more dramatic. */
  perspective: 600,
  /** How fast the sticker follows the cursor, in ms. */
  followMs: 90,
  /** How long it takes to settle back after the cursor leaves, in ms. */
  settleMs: 450,
  /** The settle curve. Overshoots slightly, which gives the "stick" bounce. */
  settleEase: "cubic-bezier(0.22, 1.5, 0.36, 1)",
} as const;