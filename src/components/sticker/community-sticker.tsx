
"use client";

import { useEffect, useState } from "react";
import { ArtSticker } from "./art-sticker";
import type { StickerRecord } from "@/lib/stickers/types";

const ID_RE = /^([a-z0-9-]{3,30})\/([a-z0-9-]{1,40})(?:@(\d{1,6}|latest))?$/;
const cache = new Map<string, Promise<StickerRecord | null>>();

function load(url: string): Promise<StickerRecord | null> {
  let p = cache.get(url);

  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? (r.json() as Promise<StickerRecord>) : null))
      .catch(() => null);

    cache.set(url, p);
  }

  return p;
}

type Props = {
  /** "handle/slug@version", e.g. "david/cat@2". Pin a version; without one it follows the latest. */
  id: string;
  size?: number;
  peel?: boolean;
  rotate?: number;
  color?: string;
  className?: string;
  alt?: string;
  /** Trigger a 360° spin when clicked. */
  spinOnClick?: boolean;
  /** Where the sticker API lives. Same origin by default. */
  baseUrl?: string;
};

/** Loads a community sticker at runtime. Renders nothing if it is missing or has been removed. */
export function CommunitySticker({
  id,
  size = 96,
  peel,
  rotate,
  color,
  className,
  alt,
  spinOnClick,
  baseUrl = "",
}: Props) {
  const [data, setData] = useState<StickerRecord | null>(null);
  const m = ID_RE.exec(id);

  useEffect(() => {
    if (!m) return;

    let live = true;

    load(`${baseUrl}/api/stickers/${m[1]}/${m[2]}/${m[3] ?? "latest"}`).then(
      (d) => live && setData(d),
    );

    return () => {
      live = false;
    };
  }, [id, baseUrl]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!m) return null;

  if (!data) {
    return (
      <span
        aria-hidden
        style={{ display: "inline-block", width: size, height: size }}
      />
    );
  }

  return (
    <ArtSticker
      art={data.art}
      alt={alt ?? data.name}
      size={size}
      peel={peel}
      rotate={rotate}
      color={color}
      className={className}
      spinOnClick={spinOnClick}
    />
  );
}
