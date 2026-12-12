import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { STICKER_CATEGORIES, STICKERS } from "@/components/stickers/registry";

export const metadata: Metadata = {
  title: "React Sticker Documentation & API",
  description:
    "Install Stika in React and Next.js, render built-in and community SVG stickers, wrap custom SVG art with <Sticker />, and export SVG or PNG assets.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "React Sticker Documentation & API | Stika",
    description:
      "Install Stika in React and Next.js, render built-in and community SVG stickers, and wrap custom SVG art with <Sticker />.",
    url: "https://stika-ui.vercel.app/docs",
  },
  twitter: {
    title: "React Sticker Documentation & API | Stika",
    description:
      "Install Stika in React and Next.js, render built-in and community SVG stickers, and wrap custom SVG art with <Sticker />.",
  },
};

const PROPS_REFERENCE = [
  {
    title: "Built-in sticker props",
    description:
      "Shared props for built-in stickers such as PopCat, LaptopBuddy, and ChefBuddy.",
    props: [
      {
        name: "alt",
        type: "string (optional)",
        defaultValue: "—",
        description: "Accessible description.",
      },
      {
        name: "size",
        type: "number | string",
        defaultValue: "—",
        description: "Rendered width. Height scales proportionally.",
      },
      {
        name: "peel",
        type: "boolean",
        defaultValue: "—",
        description: "Enables the cursor-tilt peel effect.",
      },
      {
        name: "sheen",
        type: '"sheen" | "holo" | "none"',
        defaultValue: "—",
        description: "Reflection mode when peel is enabled.",
      },
      {
        name: "spinOnClick",
        type: "boolean",
        defaultValue: "—",
        description: "Triggers a 360° spin when clicked.",
      },
      {
        name: "rotate",
        type: "number",
        defaultValue: "—",
        description: "Initial rotation in degrees.",
      },
      {
        name: "color",
        type: "string",
        defaultValue: "—",
        description: "Optional hex color tint.",
      },
      {
        name: "outline",
        type: "number",
        defaultValue: "—",
        description: "Die-cut border thickness.",
      },
      {
        name: "outlineShape",
        type: '"square" | "round"',
        defaultValue: "—",
        description: "Die-cut border shape.",
      },
      {
        name: "draggable",
        type: "boolean",
        defaultValue: "—",
        description: "Allows grabbing and dragging.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        description: "CSS class name.",
      },
      {
        name: "style",
        type: "CSSProperties",
        defaultValue: "—",
        description: "Inline styles.",
      },
    ],
  },
  {
    title: "CommunitySticker props",
    description:
      "Props for loading a published community sticker by its versioned ID.",
    props: [
      {
        name: "id",
        type: "string (required)",
        defaultValue: "—",
        description: "Versioned sticker ID, e.g. david/cat@2.",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "—",
        description: "Rendered width.",
      },
      {
        name: "peel",
        type: "boolean",
        defaultValue: "—",
        description: "Enables the peel effect.",
      },
      {
        name: "rotate",
        type: "number",
        defaultValue: "—",
        description: "Initial rotation in degrees.",
      },
      {
        name: "color",
        type: "string",
        defaultValue: "—",
        description: "Optional hex color tint.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        description: "CSS class name.",
      },
      {
        name: "alt",
        type: "string",
        defaultValue: "—",
        description: "Accessible description.",
      },
      {
        name: "spinOnClick",
        type: "boolean",
        defaultValue: "—",
        description: "Triggers a 360° spin when clicked.",
      },
      {
        name: "baseUrl",
        type: "string",
        defaultValue: "—",
        description: "Custom base URL for the sticker API.",
      },
    ],
  },
  {
    title: "Generic Sticker props",
    description: "Use Sticker to wrap your own SVG art or image.",
    props: [
      {
        name: "alt",
        type: "string (required)",
        defaultValue: "—",
        description: "Accessible description.",
      },
      {
        name: "src",
        type: "string",
        defaultValue: "—",
        description: "Transparent PNG or WebP image source.",
      },
      {
        name: "width",
        type: "number",
        defaultValue: "—",
        description: "Art width in its own units.",
      },
      {
        name: "height",
        type: "number",
        defaultValue: "—",
        description: "Art height in its own units.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Inline SVG art.",
      },
      {
        name: "size",
        type: "number | string",
        defaultValue: "96",
        description: "Rendered width.",
      },
      {
        name: "outline",
        type: "number",
        defaultValue: "6",
        description: "Die-cut border thickness.",
      },
      {
        name: "outlineShape",
        type: '"square" | "round"',
        defaultValue: '"square"',
        description: "Die-cut border shape.",
      },
      {
        name: "peel",
        type: "boolean",
        defaultValue: "—",
        description: "Enables the cursor-tilt peel effect.",
      },
      {
        name: "sheen",
        type: '"sheen" | "holo" | "none"',
        defaultValue: "—",
        description: "Reflection mode when peel is enabled.",
      },
      {
        name: "draggable",
        type: "boolean",
        defaultValue: "—",
        description: "Allows grabbing and dragging.",
      },
      {
        name: "rotate",
        type: "number",
        defaultValue: "0",
        description: "Initial rotation in degrees.",
      },
      {
        name: "color",
        type: "string",
        defaultValue: "—",
        description: "Optional hex color tint.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        description: "CSS class name.",
      },
      {
        name: "style",
        type: "CSSProperties",
        defaultValue: "—",
        description: "Inline styles.",
      },
      {
        name: "spinOnClick",
        type: "boolean",
        defaultValue: "—",
        description: "Triggers a 360° spin when clicked.",
      },
    ],
  },
] as const;

export default function DocsPage() {
  return (
    <>
      <main className="min-h-screen pt-20 pb-12 sm:pt-24">
        <article className="mx-auto max-w-[880px] px-4 sm:px-6">
          <header className="border-b border-border/80 pb-8">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Documentation
            </p>
            <h1 className="mt-2 font-caveat text-[42px] font-bold leading-[1.02] text-foreground sm:text-[52px]">
              Getting Started with Stika
            </h1>
            <p className="mt-3 max-w-[640px] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Die-cut SVG stickers for React and Next.js. Use {STICKERS.length}{" "}
              built-in stickers across {STICKER_CATEGORIES.length} categories,
              load versioned community stickers, or wrap your own SVG art with
              the{" "}
              <code className="font-mono text-xs text-foreground">
                &lt;Sticker /&gt;
              </code>{" "}
              component.
            </p>
            <nav
              aria-label="Documentation sections"
              className="mt-5 flex flex-wrap gap-3 text-xs font-medium"
            >
              <a
                href="#installation"
                className="rounded-lg bg-muted px-3 py-1.5 text-foreground hover:bg-muted/80"
              >
                Installation
              </a>
              <a
                href="#built-in-stickers"
                className="rounded-lg bg-muted px-3 py-1.5 text-foreground hover:bg-muted/80"
              >
                Built-in Stickers
              </a>
              <a
                href="#community-stickers"
                className="rounded-lg bg-muted px-3 py-1.5 text-foreground hover:bg-muted/80"
              >
                Community Stickers
              </a>
              <a
                href="#custom-svg"
                className="rounded-lg bg-muted px-3 py-1.5 text-foreground hover:bg-muted/80"
              >
                Custom SVG
              </a>
              <a
                href="#props"
                className="rounded-lg bg-muted px-3 py-1.5 text-foreground hover:bg-muted/80"
              >
                Props Reference
              </a>
            </nav>
          </header>

          <div className="mt-10 space-y-12">
            {/* Installation */}
            <section id="installation" aria-labelledby="docs-install-title">
              <h2
                id="docs-install-title"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                1. Installation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Install the package with npm, pnpm, yarn, or bun:
              </p>
              <pre className="mt-3 overflow-x-auto rounded-2xl border border-border/80 bg-card p-4 font-mono text-xs text-foreground sm:text-[13px]">
                <code>{`npm install stika-ui`}</code>
              </pre>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Stika components are client components and work with Next.js App
                Router, Vite, and standard React 18/19 setups. They can be
                imported from both Server Components and Client Components.
              </p>
            </section>

            {/* Built-in stickers */}
            <section
              id="built-in-stickers"
              aria-labelledby="docs-builtin-title"
            >
              <h2
                id="docs-builtin-title"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                2. Using built-in React stickers
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Import only the stickers you need by name. Browse all{" "}
                {STICKERS.length} built-in stickers in the{" "}
                <Link
                  href="/stickers"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Sticker Library
                </Link>
                .
              </p>
              <pre className="mt-3 overflow-x-auto rounded-2xl border border-border/80 bg-card p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
                <code>{`import { PopCat, LaptopBuddy, ChefBuddy } from "stika-ui";

export default function App() {
  return (
    <div className="flex items-center gap-4">
      <PopCat size={96} peel spinOnClick />
      <LaptopBuddy size={96} rotate={-8} />
      <ChefBuddy size={96} />
    </div>
  );
}`}</code>
              </pre>
            </section>

            {/* Community stickers */}
            <section
              id="community-stickers"
              aria-labelledby="docs-community-title"
            >
              <h2
                id="docs-community-title"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                3. Using community stickers
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Draw and publish a sticker in the{" "}
                <Link
                  href="/draw"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  online editor
                </Link>
                , then render it anywhere using{" "}
                <code className="font-mono text-xs text-foreground">
                  &lt;CommunitySticker /&gt;
                </code>{" "}
                with its versioned ID (such as{" "}
                <code className="font-mono text-xs text-foreground">
                  david/cat@2
                </code>
                ). Pinning a version number guarantees the sticker art will not
                change when newer versions are published.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-2xl border border-border/80 bg-card p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
                <code>{`import { CommunitySticker } from "stika-ui";

export function CommunityBadge() {
  return <CommunitySticker id="david/cat@2" size={140} peel spinOnClick />;
}`}</code>
              </pre>
            </section>

            {/* Custom SVG */}
            <section id="custom-svg" aria-labelledby="docs-custom-title">
              <h2
                id="docs-custom-title"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                4. Wrapping custom SVG art
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Use{" "}
                <code className="font-mono text-xs text-foreground">
                  &lt;Sticker /&gt;
                </code>{" "}
                to apply Stika&apos;s die-cut border, shadow, and peel
                interaction to your own inline SVG elements.
              </p>
              <pre className="mt-3 overflow-x-auto rounded-2xl border border-border/80 bg-card p-4 font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
                <code>{`import { Sticker } from "stika-ui";

export function CustomBlob() {
  return (
    <Sticker
      alt="My custom blob sticker"
      width={100}
      height={100}
      size={120}
      outline={6}
      outlineShape="round"
      peel
      spinOnClick
    >
      <circle cx={50} cy={50} r={40} fill="hotpink" />
    </Sticker>
  );
}`}</code>
              </pre>
            </section>

            {/* Export & Playground */}
            <section id="export-formats" aria-labelledby="docs-export-title">
              <h2
                id="docs-export-title"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                5. Exporting SVG, PNG, and layout JSX
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Both the{" "}
                <Link
                  href="/stickers"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Sticker Library
                </Link>{" "}
                and the{" "}
                <Link
                  href="/draw"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Draw editor
                </Link>{" "}
                support exporting standalone die-cut SVG files, transparent PNG
                images, and React TSX components. To compose multiple stickers
                in a layout and copy responsive percentage-positioned JSX, use
                the{" "}
                <Link
                  href="/playground"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Playground
                </Link>
                .
              </p>
            </section>

            {/* Props Reference */}
            <section id="props" aria-labelledby="docs-props-title">
              <h2
                id="docs-props-title"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                6. Props Reference
              </h2>
              <div className="mt-4 space-y-6">
                {PROPS_REFERENCE.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-base font-semibold text-foreground">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {group.description}
                    </p>
                    <div className="mt-3 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs">
                      <div className="divide-y divide-border/70">
                        {group.props.map((prop) => (
                          <div
                            key={prop.name}
                            className="grid grid-cols-1 gap-1 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-4"
                          >
                            <div className="font-mono font-semibold text-foreground sm:col-span-3">
                              {prop.name}
                            </div>
                            <div className="font-mono text-[11px] text-muted-foreground sm:col-span-3">
                              {prop.type}
                              {prop.defaultValue !== "—"
                                ? ` = ${prop.defaultValue}`
                                : ""}
                            </div>
                            <div className="text-muted-foreground sm:col-span-6">
                              {prop.description}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
