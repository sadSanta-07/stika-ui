import { Suspense } from "react";
import Link from "next/link";
import { LibraryUsage } from "@/components/gallery/library-usage";
import { StickerGallery } from "@/components/gallery/sticker-gallery";
import { SiteFooter } from "@/components/site/site-footer";
import { STICKER_CATEGORIES, STICKERS } from "@/components/stickers/registry";
import { getGalleryStickers } from "@/lib/stickers/cached";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free SVG Sticker Library for React",
  description:
    "Browse built-in and community-made SVG stickers for React. Filter by category, customize size and color, and export as React, Vue, Svelte, SVG, or PNG.",
  alternates: {
    canonical: "/stickers",
  },
  openGraph: {
    title: "Free SVG Sticker Library for React | Stika",
    description:
      "Browse built-in and community-made SVG stickers for React. Filter by category, customize size and color, and export as React, SVG, or PNG.",
    url: "https://stika-ui.vercel.app/stickers",
  },
  twitter: {
    title: "Free SVG Sticker Library for React | Stika",
    description:
      "Browse built-in and community-made SVG stickers for React. Filter by category, customize size and color, and export as React, SVG, or PNG.",
  },
};

export default function StickersPage() {
  return (
    <Suspense fallback={<main className="min-h-screen pt-20 sm:pt-24" />}>
      <StickersContent />
    </Suspense>
  );
}

async function StickersContent() {
  const community = await getGalleryStickers(60);

  return (
    <>
      <main className="min-h-screen pt-20 pb-12 sm:pt-24">
        <div className="mx-auto w-full max-w-[880px] flex-1 px-4 sm:px-6">
          <StickerGallery community={community} />

          <section
            aria-labelledby="library-overview-title"
            className="mt-10 rounded-2xl border border-border/80 bg-card/80 p-6 shadow-2xs"
          >
            <h2
              id="library-overview-title"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              About the Stika Sticker Library
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The library includes {STICKERS.length} built-in SVG stickers organized across{" "}
              {STICKER_CATEGORIES.map((c) => c.label).join(", ")}, plus{" "}
              {community.length > 0
                ? `${community.length} recent community-published stickers`
                : "community-published stickers"}
              . Click any sticker to preview it on light or dark surfaces, adjust size, rotation,
              and color tint, or export code for React, Vue, Svelte, vanilla JS, SVG, and PNG.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
              <Link href="/draw" className="text-foreground underline underline-offset-4">
                Draw your own sticker
              </Link>
              <Link href="/playground" className="text-foreground underline underline-offset-4">
                Test stickers in Playground
              </Link>
              <Link href="/docs" className="text-foreground underline underline-offset-4">
                Read React &amp; Next.js docs
              </Link>
            </div>
          </section>

          <LibraryUsage />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
