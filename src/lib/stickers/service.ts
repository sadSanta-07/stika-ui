import { and, count, desc, eq, gte, sql } from "drizzle-orm";
import type { PgDatabase } from "drizzle-orm/pg-core";
import * as schema from "@/db/schema";
import { profiles, reports, stickers } from "@/db/schema";
import { getArtBox, outlineFor } from "@/lib/draw/export";
import type { StickerArt, StickerRecord } from "./types";
import {
  boundsOfPath,
  normalizeHandle,
  slugify,
  type PublishInput,
} from "./validate";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Db = PgDatabase<any, typeof schema>;

export const LIMITS = { perHour: 20, total: 300, maxBox: 700 } as const;

export type Fail = { ok: false; code: string; message: string };
const fail = (code: string, message: string): Fail => ({
  ok: false,
  code,
  message,
});

const isUniqueViolation = (e: unknown) => {
  const x = e as { code?: string; cause?: { code?: string } };
  return x?.code === "23505" || x?.cause?.code === "23505";
};

export async function getHandle(
  db: Db,
  userId: string,
): Promise<string | null> {
  const [row] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);
  return row?.handle ?? null;
}

export type PublishResult =
  | { ok: true; id: string; handle: string; slug: string; version: number }
  | Fail;

export async function publishSticker(
  db: Db,
  input: { userId: string } & PublishInput,
): Promise<PublishResult> {
  const { userId } = input;

  // 1. Who is publishing? First publish claims a permanent handle.
  let handle = await getHandle(db, userId);

  if (!handle) {
    if (!input.handle) {
      return fail("handle_required", "Pick a handle first.");
    }

    const wanted = normalizeHandle(input.handle);

    if (!wanted) {
      return fail(
        "invalid_handle",
        "Handles are 3-30 letters, numbers, or hyphens.",
      );
    }

    await db
      .insert(profiles)
      .values({ userId, handle: wanted })
      .onConflictDoNothing();
    handle = await getHandle(db, userId);

    if (!handle) {
      return fail("handle_taken", "That handle is taken.");
    }
  }

  // 2. Limits
  const hourAgo = new Date(Date.now() - 3_600_000);

  const [recent] = await db
    .select({ n: count() })
    .from(stickers)
    .where(and(eq(stickers.ownerId, userId), gte(stickers.createdAt, hourAgo)));

  if (recent.n >= LIMITS.perHour) {
    return fail("rate_limited", "Too many publishes. Try again later.");
  }

  const [total] = await db
    .select({ n: count() })
    .from(stickers)
    .where(eq(stickers.ownerId, userId));

  if (total.n >= LIMITS.total) {
    return fail("quota_exceeded", "Sticker limit reached.");
  }

  // 3. Build artwork on the server.
  let art: StickerArt;

  if (input.type === "svg") {
    const { svg, box } = input.svg;

    if (box.width > LIMITS.maxBox || box.height > LIMITS.maxBox) {
      return fail("invalid_input", "SVG dimensions are too large.");
    }

    art = {
      type: "svg",
      box,
      outline: outlineFor(box),
      svg,
    };
  } else {
    const drawn = input.strokes.map((s, i) => ({
      id: String(i),
      d: s.d,
      color: s.color,
      bounds: boundsOfPath(s.d),
    }));

    const box = getArtBox(drawn);

    if (!box || box.width > LIMITS.maxBox || box.height > LIMITS.maxBox) {
      return fail("invalid_input", "Drawing is too large.");
    }

    art = {
      type: "drawing",
      box,
      outline: outlineFor(box),
      paths: input.strokes.map((s) => ({
        d: s.d,
        fill: s.color,
      })),
    };
  }

  const slug = slugify(input.name);

  // 4. Insert as the next version.
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const [row] = await db
        .insert(stickers)
        .values({
          ownerId: userId,
          slug,
          name: input.name,
          art,
          version: sql`(select coalesce(max(version), 0) + 1 from stickers where owner_id = ${userId} and slug = ${slug})`,
        })
        .returning({ version: stickers.version });

      return {
        ok: true,
        id: `${handle}/${slug}@${row.version}`,
        handle,
        slug,
        version: row.version,
      };
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
    }
  }

  return fail("conflict", "Please try again.");
}

export type GetResult =
  | { status: "ok"; sticker: StickerRecord }
  | { status: "not_found" }
  | { status: "removed" };

export async function getSticker(
  db: Db,
  handle: string,
  slug: string,
  version: number | "latest",
): Promise<GetResult> {
  const cols = {
    handle: profiles.handle,
    slug: stickers.slug,
    version: stickers.version,
    name: stickers.name,
    art: stickers.art,
    status: stickers.status,
    createdAt: stickers.createdAt,
  };
  const base = db
    .select(cols)
    .from(stickers)
    .innerJoin(profiles, eq(stickers.ownerId, profiles.userId));
  const where = (...extra: ReturnType<typeof eq>[]) =>
    and(eq(profiles.handle, handle), eq(stickers.slug, slug), ...extra);

  const toRecord = (r: {
    handle: string;
    slug: string;
    version: number;
    name: string;
    art: StickerArt;
    createdAt: Date;
  }): StickerRecord => ({
    handle: r.handle,
    slug: r.slug,
    version: r.version,
    name: r.name,
    art: r.art,
    createdAt: r.createdAt.toISOString(),
  });

  if (version === "latest") {
    const [active] = await base
      .where(where(eq(stickers.status, "active")))
      .orderBy(desc(stickers.version))
      .limit(1);
    if (active) return { status: "ok", sticker: toRecord(active) };
    const [any] = await base.where(where()).limit(1);
    return any ? { status: "removed" } : { status: "not_found" };
  }

  const [row] = await base.where(where(eq(stickers.version, version))).limit(1);
  if (!row) return { status: "not_found" };
  if (row.status === "removed") return { status: "removed" };
  return { status: "ok", sticker: toRecord(row) };
}

export async function reportSticker(
  db: Db,
  input: {
    reporterId: string;
    handle: string;
    slug: string;
    version: number;
    reason: string;
  },
): Promise<{ ok: true } | Fail> {
  const [target] = await db
    .select({ id: stickers.id })
    .from(stickers)
    .innerJoin(profiles, eq(stickers.ownerId, profiles.userId))
    .where(
      and(
        eq(profiles.handle, input.handle),
        eq(stickers.slug, input.slug),
        eq(stickers.version, input.version),
      ),
    )
    .limit(1);
  if (!target) return fail("not_found", "Sticker not found.");
  await db
    .insert(reports)
    .values({
      stickerId: target.id,
      reporterId: input.reporterId,
      reason: input.reason.slice(0, 500),
    })
    .onConflictDoNothing();
  return { ok: true };
}

/**
 * The newest active version of every sticker, newest first. Removed versions are skipped, so a
 * takedown of v3 falls back to v2 (and a sticker with no active version disappears).
 */
export async function listPublicStickers(
  db: Db,
  limit = 60,
): Promise<StickerRecord[]> {
  const latest = db
    .selectDistinctOn([stickers.ownerId, stickers.slug])
    .from(stickers)
    .where(eq(stickers.status, "active"))
    .orderBy(stickers.ownerId, stickers.slug, desc(stickers.version))
    .as("latest");

  const rows = await db
    .select({
      handle: profiles.handle,
      slug: latest.slug,
      version: latest.version,
      name: latest.name,
      art: latest.art,
      createdAt: latest.createdAt,
    })
    .from(latest)
    .innerJoin(profiles, eq(latest.ownerId, profiles.userId))
    .orderBy(desc(latest.createdAt))
    .limit(Math.min(Math.max(limit, 1), 100));

  return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
}
