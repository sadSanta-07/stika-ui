import type { PlacedItem } from "@/store/playground-store";

const r1 = (n: number) => (Math.round(n * 10) / 10).toString();

/**
 * Turns placed stickers into JSX with percentage positions.
 * `exportNameOf` maps an item's key to its component export name (or null if it no longer exists).
 */
export function generatePlacementCode(
  items: PlacedItem[],
  exportNameOf: (key: string) => string | null,
): string {
  const rows = [...items]
    .sort((a, b) => a.z - b.z)
    .map((i) => ({ item: i, name: exportNameOf(i.key) }))
    .filter((r): r is { item: PlacedItem; name: string } => r.name !== null);
  if (!rows.length) return "";

  const names = [...new Set(rows.map((r) => r.name))].sort();
  const lines = rows.map(({ item: i, name }) => {
    const rot = Math.round(i.rot);
    const cls = [
      "absolute",
      `left-[${r1(i.x)}%]`,
      `top-[${r1(i.y)}%]`,
      "-translate-x-1/2",
      "-translate-y-1/2",
      rot !== 0 ? `rotate-[${rot}deg]` : "",
    ]
      .filter(Boolean)
      .join(" ");
    return `  <div className="${cls}">\n    <${name} size={${Math.round(i.size)}} peel />\n  </div>`;
  });

  return `import { ${names.join(", ")} } from "@/components/stickers";

// The parent must be position: relative so the percentages have something to measure.
<div className="relative">
  {/* ...your page... */}
${lines.join("\n")}
</div>`;
}