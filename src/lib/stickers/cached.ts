import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "@/db";
import { listPublicStickers } from "./service";
import type { StickerRecord } from "./types";

/**
 * The gallery and home page read this. With Cache Components on, database reads must be cached
 * or streamed, otherwise Next can't prerender the page.
 *
 * The lifetime is deliberately not shorter than this: a cache that expires in under 5 minutes or
 * goes stale in under 30 seconds is treated as dynamic data and would need <Suspense> again.
 * In practice the data refreshes in the background about once a minute, and publishing a sticker
 * refreshes it immediately (see the "stickers" tag in app/api/stickers/route.ts).
 */
export async function getGalleryStickers(limit: number): Promise<StickerRecord[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  cacheTag("stickers");
  try {
    return await listPublicStickers(getDb(), limit);
  } catch {
    // Database not reachable: the page still renders with the catalog.
    return [];
  }
}