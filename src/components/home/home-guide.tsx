import Link from "next/link";
import { ArrowUpRight, Code2, Layers, PenTool, Sparkles } from "lucide-react";
import { STICKER_CATEGORIES, STICKERS } from "@/components/stickers/registry";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Curated & Community Sticker Library",
    description:
      "Browse built-in SVG stickers across Cats, Characters, Pixel, Reactions & Objects, and Misc, alongside community-created stickers.",
    href: "/stickers",
    cta: "Browse sticker library",
  },
  {
    icon: PenTool,
    title: "Online SVG Sticker Maker",
    description:
      "Sketch freehand with pressure-smoothed strokes or import an existing SVG. Every design receives an automatic die-cut border.",
    href: "/draw",
    cta: "Open sticker editor",
  },
  {
    icon: Layers,
    title: "Interactive 16:9 Placement Playground",
    description:
      "Arrange built-in or saved stickers over light, dark, or custom backgrounds, tune size and rotation, and copy responsive JSX.",
    href: "/playground",
    cta: "Try the playground",
  },
  {
    icon: Code2,
    title: "Built for React & Next.js",
    description:
      "Install the stika-ui package, render named sticker components or <CommunitySticker />, and enable peel-on-hover or spin-on-click interactions.",
    href: "/docs",
    cta: "Read developer docs",
  },
] as const;

const EXPORT_FORMATS = [
  {
    name: "React Component (.tsx)",
    detail:
      "Copy a ready-to-paste TypeScript React component using the <Sticker> wrapper with customizable size, rotate, peel, and outline props.",
  },
  {
    name: "Standalone SVG",
    detail:
      "Download crisp, scalable vector markup with the die-cut border baked in for use in static HTML, Vue, Svelte, Figma, or design tools.",
  },
  {
    name: "PNG Image",
    detail:
      "Export transparent raster PNGs directly from the library or sticker editor for slides, docs, social posts, and non-SVG workflows.",
  },
  {
    name: "Versioned Community ID",
    detail:
      "Sign in to publish your drawing to the community library with a permanent handle/slug@version ID that never breaks existing embeds.",
  },
] as const;

/** Server-rendered product overview below the interactive canvas for visitors and search engines. */
export function HomeGuide() {
  return (
    <section
      id="about-stika"
      aria-labelledby="home-guide-title"
      className="relative z-10 border-t border-border/80 bg-background/95 backdrop-blur-xs"
    >
      <div className="mx-auto max-w-[1040px] px-4 py-16 sm:px-6 sm:py-24">
        {/* Primary descriptive H1 */}
        <div className="max-w-[680px]">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            React Sticker Library &amp; SVG Maker
          </p>
          <h1
            id="home-guide-title"
            className="mt-2 font-caveat text-[40px] font-bold leading-[1.04] text-foreground sm:text-[52px]"
          >
            Stika — Die-Cut SVG Stickers for React
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Stika is an open-source React sticker library and online SVG sticker creator built for
            developers, designers, and makers. Use {STICKERS.length} built-in die-cut stickers across{" "}
            {STICKER_CATEGORIES.length} categories, draw your own custom stickers in the browser, or
            load versioned community stickers with a single component.
          </p>
        </div>

        {/* Core workflows */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 shadow-2xs"
              >
                <div>
                  <div className="inline-flex size-9 items-center justify-center rounded-xl bg-muted text-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {feature.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href={feature.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    <span>{feature.cta}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* How developers use Stika in React */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Use SVG stickers in React in seconds
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Install <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">stika-ui</code>{" "}
              and import any built-in sticker component directly, wrap your own SVG paths with{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">&lt;Sticker /&gt;</code>,
              or reference a published community sticker by ID.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Every sticker supports interactive props like{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">peel</code>{" "}
              for 3D cursor-tilt hover effects and{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">spinOnClick</code>{" "}
              for tactile click animations.
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href="/docs"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                Full component documentation
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/stickers#usage"
                className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Interactive props preview
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs lg:col-span-7">
            <div className="flex items-center justify-between border-b border-border/60 bg-muted/40 px-4 py-2.5">
              <span className="font-mono text-xs text-muted-foreground">App.tsx</span>
              <span className="font-mono text-[11px] text-muted-foreground">React / Next.js</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
              <code>{`import { PopCat, LaptopBuddy, CommunitySticker, Sticker } from "stika-ui";

export function StickerShowcase() {
  return (
    <div className="flex items-center gap-6">
      <PopCat size={96} peel spinOnClick />
      <LaptopBuddy size={96} rotate={-6} />
      <CommunitySticker id="david/cat@2" size={96} peel />
      <Sticker alt="Custom badge" width={100} height={100} size={96}>
        <circle cx={50} cy={50} r={40} fill="#2563eb" />
      </Sticker>
    </div>
  );
}`}</code>
            </pre>
          </div>
        </div>

        {/* Export formats & Community publishing */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Create, export, and publish custom stickers
          </h2>
          <p className="mt-2 max-w-[640px] text-sm leading-relaxed text-muted-foreground">
            Draw directly in the{" "}
            <Link href="/draw" className="font-medium text-foreground underline underline-offset-4">
              online sticker editor
            </Link>{" "}
            or import an existing SVG file. Stika automatically generates a die-cut border and lets
            you export in the format your project needs.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORT_FORMATS.map((fmt) => (
              <div
                key={fmt.name}
                className="rounded-2xl border border-border/80 bg-card p-5 shadow-2xs"
              >
                <h3 className="text-sm font-semibold text-foreground">{fmt.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{fmt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
