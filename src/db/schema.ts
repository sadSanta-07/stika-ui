import {
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type { StickerArt } from "@/lib/stickers/types";

/** One row per person. The handle is the public namespace (david/cat) and never changes. */
export const profiles = pgTable("profiles", {
  userId: text("user_id").primaryKey(), // Clerk user id
  handle: text("handle").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Every publish creates a new immutable version. Nothing is ever edited in place. */
export const stickers = pgTable(
  "stickers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    ownerId: text("owner_id")
      .notNull()
      .references(() => profiles.userId),
    slug: text("slug").notNull(),
    version: integer("version").notNull(),
    name: text("name").notNull(),
    art: jsonb("art").$type<StickerArt>().notNull(),
    status: text("status", { enum: ["active", "removed"] })
      .notNull()
      .default("active"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("stickers_owner_slug_version").on(t.ownerId, t.slug, t.version),
    index("stickers_owner_created").on(t.ownerId, t.createdAt),
  ],
);

export const reports = pgTable(
  "reports",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    stickerId: uuid("sticker_id")
      .notNull()
      .references(() => stickers.id),
    reporterId: text("reporter_id").notNull(),
    reason: text("reason").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("reports_sticker_reporter").on(t.stickerId, t.reporterId)],
);