import Link from "next/link";
import { StickerEditor } from "@/components/editor/sticker-editor";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Online SVG Sticker Maker",
  description:
    "Create custom die-cut stickers online with Stika. Sketch freehand or import an SVG, export as a React component, SVG, or PNG, and publish to the community library.",
  alternates: {
    canonical: "/draw",
  },
  openGraph: {
    title: "Free Online SVG Sticker Maker | Stika",
    description:
      "Create custom die-cut stickers online with Stika. Sketch freehand or import an SVG, export as React, SVG, or PNG, and publish to the community.",
    url: "https://stika-ui.vercel.app/draw",
  },
  twitter: {
    title: "Free Online SVG Sticker Maker | Stika",
    description:
      "Create custom die-cut stickers online with Stika. Sketch freehand or import an SVG, export as React, SVG, or PNG, and publish to the community.",
  },
};

export default function DrawPage() {
  return (
    <>
      <main className="min-h-screen pt-20 pb-12 sm:pt-24">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="max-w-[560px]">
            <h1 className="font-caveat text-[42px] font-bold leading-[1.02] text-foreground sm:text-[52px]">
              Draw a sticker
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Doodle on the pad or import an SVG. It gets a die-cut border automatically. Export as
              a React component, SVG, or PNG, or publish it to the community library.
            </p>
          </div>
          <div className="mt-8">
            <StickerEditor />
          </div>

          <section
            aria-labelledby="draw-guide-title"
            className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-border/80 bg-card/80 p-6 shadow-2xs md:grid-cols-3"
          >
            <div>
              <h2 id="draw-guide-title" className="text-base font-semibold text-foreground">
                Freehand &amp; SVG Import
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Draw smooth vector strokes with adjustable brush sizes and color swatches, or import
                an existing SVG file to wrap it in Stika&apos;s die-cut border.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Export to React, SVG, or PNG
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Download standalone die-cut SVG or transparent PNG files, or copy a ready-to-use
                TypeScript React component powered by <code className="font-mono text-xs">&lt;Sticker /&gt;</code>.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Save &amp; Publish Versions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Save drafts locally to test in the{" "}
                <Link href="/playground" className="font-medium text-foreground underline underline-offset-4">
                  Playground
                </Link>
                , or sign in to publish a permanent versioned sticker to the{" "}
                <Link href="/stickers" className="font-medium text-foreground underline underline-offset-4">
                  Sticker Library
                </Link>
                .
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
