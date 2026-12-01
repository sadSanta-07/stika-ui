import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { LibraryUsage } from "@/components/gallery/library-usage";
import { StickerGallery } from "@/components/gallery/sticker-gallery";
import { getGalleryStickers } from "@/lib/stickers/cached";

export const metadata = { title: "Library | Stika" };

export default function StickersPage() {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <StickersContent />
    </Suspense>
  );
}

async function StickersContent() {
  const community = await getGalleryStickers(60);

  return (
    <main className="min-h-screen pt-20 sm:pt-24">
      <div className="mx-auto max-w-[880px] px-4 sm:px-6">
        <StickerGallery community={community} />
        <LibraryUsage />
      </div>

      <Footer />
    </main>
  );
}