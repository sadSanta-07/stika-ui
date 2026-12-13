"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { STICKERS } from "@/components/stickers/registry";
import { cn } from "@/lib/utils";

const USAGE_STICKERS = [
  { id: "fire", label: "fire" },
  { id: "PopCat", label: "PopCat" },
  { id: "laptop-buddy", label: "laptop" },
  { id: "pixel-crown", label: "crown" },
  { id: "comic-burst", label: "burst" },
] as const;

const SIZES = [64, 96, 120] as const;

const INSTALL_COMMANDS = {
  npm: "npm i stika-ui",
  pnpm: "pnpm add stika-ui",
  bun: "bun add stika-ui",
  yarn: "yarn add stika-ui",
} as const;

type Pm = keyof typeof INSTALL_COMMANDS;

const PROPS_ROWS = [
  {
    name: "id",
    type: "string",
    description: 'Sticker ID for <CommunitySticker />, e.g. "sahil/mydoodle@1". Not needed for named imports.',
  },
  {
    name: "size",
    type: "number | string",
    description: "Width and height in pixels. Default 96.",
  },
  {
    name: "rotate",
    type: "number",
    description: "Rotation angle in degrees. Default 0.",
  },
  {
    name: "color",
    type: "string",
    description: "Optional hex color tint (e.g. \"#ef4444\"). Omit for original colors.",
  },
  {
    name: "peel",
    type: "boolean",
    description: "3D tilt and shadow on hover.",
  },
  {
    name: "className",
    type: "string",
    description: "Extra classes for positioning, margin, etc.",
  },
  {
    name: "spinOnClick",
    type: "boolean",
    description: "Rotate the sticker 360° when clicked. Default false.",
  },
] as const;

export function LibraryUsage() {
  const [tab, setTab] = useState<"react" | "svg">("react");
  const [pm, setPm] = useState<Pm>("npm");
  const [useMode, setUseMode] = useState<"direct" | "dynamic">("direct");
  const [selectedId, setSelectedId] = useState<string>("fire");
  const [size, setSize] = useState<number>(96);
  const [peel, setPeel] = useState<boolean>(true);
  const [spinOnClick, setSpinOnClick] = useState(false);
  const [copiedBlock, setCopiedBlock] = useState<string | null>(null);

  const entry = STICKERS.find((s) => s.id === selectedId) ?? STICKERS[0];
  const PreviewSticker = entry.Component;

  const directCode = `import { ${entry.exportName} } from "stika-ui";

export default function Hero() {
  return (
    <${entry.exportName}
      size={${size}}${peel ? "\n      peel" : ""}${spinOnClick ? "\n      spinOnClick" : ""}
    />
  );
}`;

  const dynamicCode = `import { CommunitySticker } from "stika-ui";

export default function Hero() {
  return (
    <CommunitySticker
      id="sahil/${entry.id.toLowerCase()}@1"
      size={${size}}${peel ? "\n      peel" : ""}${spinOnClick ? "\n      spinOnClick" : ""}
    />
  );
}`;

  const svgCode = `<!-- 1. Click any sticker above & press SVG or PNG -->
<img
  src="/stickers/${entry.id.toLowerCase()}.svg"
  alt="${entry.name}"
  width="${size}"
  height="${size}"
/>`;

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBlock(id);
      setTimeout(() => setCopiedBlock((cur) => (cur === id ? null : cur)), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section
      id="usage"
      aria-labelledby="library-usage-title"
      className="mt-12 space-y-6"
    >
      <div>
        <h2
          id="library-usage-title"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          Usage
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Install Stika and start using stickers in your React app.
        </p>
      </div>

      {/* React / SVG underline tabs */}
      <div className="mt-6 flex items-center gap-6 border-b border-border/80">
        {(["react", "svg"] as const).map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "relative pb-2.5 text-sm font-medium micro-transition",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "react" ? "React" : "SVG"}
              {active && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-foreground" />
              )}
            </button>
          );
        })}
      </div>

      {tab === "react" ? (
        <div className="mt-8 space-y-10">
          {/* 01 Install */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-muted-foreground">01</span>
              <h3 className="text-sm font-semibold text-foreground">Install</h3>
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs">
              <div className="flex items-center gap-1 border-b border-border/60 bg-muted/35 px-3 py-2">
                {(Object.keys(INSTALL_COMMANDS) as Pm[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPm(m)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 font-mono text-xs micro-transition",
                      pm === m
                        ? "bg-background font-semibold text-foreground shadow-2xs ring-1 ring-foreground/10"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <code className="font-mono text-xs text-foreground sm:text-[13px]">
                  <span className="mr-2 select-none text-muted-foreground">$</span>
                  {INSTALL_COMMANDS[pm]}
                </code>
                <button
                  type="button"
                  onClick={() => copyText("install", INSTALL_COMMANDS[pm])}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-muted-foreground micro-transition hover:bg-muted hover:text-foreground"
                >
                  {copiedBlock === "install" ? (
                    <>
                      <Check className="size-3.5 text-success" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 02 Use */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-muted-foreground">02</span>
                <h3 className="text-sm font-semibold text-foreground">Use</h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Choose <strong className="font-medium text-foreground">Direct Use</strong>{" "}
                (lightweight named import) or{" "}
                <strong className="font-medium text-foreground">Dynamic</strong> (generic{" "}
                <code className="rounded bg-muted px-1 py-0.5 text-[11px]">
                  {"<CommunitySticker />"}
                </code>
                ).
              </p>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Left code card */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs lg:col-span-7">
                <div className="flex items-center justify-between gap-2 border-b border-border/60 bg-muted/35 px-3.5 py-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-muted-foreground">Hero.tsx</span>
                    <div className="flex items-center rounded-lg bg-muted p-0.5 ring-1 ring-inset ring-foreground/[0.06]">
                      {(["direct", "dynamic"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setUseMode(mode)}
                          className={cn(
                            "rounded-md px-2.5 py-1 text-[11px] font-medium micro-transition",
                            useMode === mode
                              ? "bg-background text-foreground shadow-2xs"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {mode === "direct" ? "Direct Use" : "Dynamic"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      copyText("use-code", useMode === "direct" ? directCode : dynamicCode)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background px-2.5 py-1 text-xs font-medium text-foreground micro-transition hover:bg-muted"
                  >
                    {copiedBlock === "use-code" ? (
                      <>
                        <Check className="size-3.5 text-success" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <span>Copy</span>
                    )}
                  </button>
                </div>

                <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
                  <code>{useMode === "direct" ? directCode : dynamicCode}</code>
                </pre>
              </div>

              {/* Right interactive preview card */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs lg:col-span-5">
                <div className="paper-dot-grid flex min-h-[180px] flex-1 items-center justify-center p-6">
                  <PreviewSticker
                    size={size}
                    peel={peel}
                    spinOnClick={spinOnClick}
                    alt={entry.name}
                  />
                </div>

                <div className="divide-y divide-border/60 border-t border-border/70 bg-card text-xs">
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <span className="text-muted-foreground">Sticker</span>
                    <div className="flex flex-wrap items-center justify-end gap-1">
                      {USAGE_STICKERS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedId(s.id)}
                          className={cn(
                            "rounded-md px-2 py-0.5 text-[11px] font-medium micro-transition",
                            selectedId === s.id
                              ? "bg-foreground text-background"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <span className="text-muted-foreground">Size</span>
                    <div className="flex items-center gap-1">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSize(s)}
                          className={cn(
                            "rounded-md px-2 py-0.5 font-mono text-[11px] micro-transition",
                            size === s
                              ? "bg-foreground text-background"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <span className="text-muted-foreground">Peel on hover</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={peel}
                      aria-label="Peel on hover"
                      onClick={() => setPeel((p) => !p)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                        peel ? "bg-foreground" : "bg-muted-foreground/30",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block size-3.5 rounded-full bg-background shadow-xs transition-transform",
                          peel ? "translate-x-[18px]" : "translate-x-[3px]",
                        )}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <span className="text-muted-foreground">Spin on click</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={spinOnClick}
                      aria-label="Spin on click"
                      onClick={() => setSpinOnClick((value) => !value)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                        spinOnClick ? "bg-foreground" : "bg-muted-foreground/30",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block size-3.5 rounded-full bg-background shadow-xs transition-transform",
                          spinOnClick ? "translate-x-[18px]" : "translate-x-[3px]",
                        )}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 03 Props */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-muted-foreground">03</span>
              <h3 className="text-sm font-semibold text-foreground">Props</h3>
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-card">
              <div className="divide-y divide-border/70">
                {PROPS_ROWS.map((prop) => (
                  <div
                    key={prop.name}
                    className="grid grid-cols-1 gap-1 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="font-mono font-semibold text-foreground sm:col-span-3">
                      {prop.name}
                    </div>
                    <div className="font-mono text-[11px] text-muted-foreground sm:col-span-3">
                      {prop.type}
                    </div>
                    <div className="text-muted-foreground sm:col-span-6">{prop.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs">
            <div className="flex items-center justify-between border-b border-border/60 bg-muted/35 px-4 py-2.5">
              <span className="font-mono text-xs text-muted-foreground">index.html</span>
              <button
                type="button"
                onClick={() => copyText("svg-code", svgCode)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background px-2.5 py-1 text-xs font-medium text-foreground micro-transition hover:bg-muted"
              >
                {copiedBlock === "svg-code" ? (
                  <>
                    <Check className="size-3.5 text-success" />
                    <span>Copied</span>
                  </>
                ) : (
                  <span>Copy</span>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
              <code>{svgCode}</code>
            </pre>
          </div>
          <p className="text-xs text-muted-foreground">
            Click any sticker in the library above to customize its size, rotation, and color, then
            export directly as <strong className="font-medium text-foreground">SVG</strong> or{" "}
            <strong className="font-medium text-foreground">PNG</strong>.
          </p>
        </div>
      )}
    </section>
  );
}
