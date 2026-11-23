"use client";

import { useEffect, useState } from "react";
import { Sticker } from "./sticker";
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
  className?: string;
  alt?: string;
  /** Where the sticker API lives. Same origin by default. */
  baseUrl?: string;
};

/** Loads a community sticker at runtime. Renders nothing if it is missing or has been removed. */
export function CommunitySticker({ id, size = 96, peel, className, alt, baseUrl = "" }: Props) {
  const [data, setData] = useState<StickerRecord | null>(null);
  const m = ID_RE.exec(id);

  useEffect(() => {
    if (!m) return;
    let live = true;
    load(`${baseUrl}/api/stickers/${m[1]}/${m[2]}/${m[3] ?? "latest"}`).then((d) => live && setData(d));
    return () => {
      live = false;
    };
  }, [id, baseUrl]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!m) return null;
  if (!data) return <span aria-hidden style={{ display: "inline-block", width: size, height: size }} />;

  const { art } = data;
  return (
    <Sticker
      alt={alt ?? data.name}
      width={art.box.width}
      height={art.box.height}
      outline={art.outline}
      outlineShape="round"
      size={size}
      peel={peel}
      className={className}
    >
      <g transform={`translate(${-art.box.x} ${-art.box.y})`}>
        {art.paths.map((p, i) => (
          <path key={i} d={p.d} fill={p.fill} />
        ))}
      </g>
    </Sticker>
  );
}