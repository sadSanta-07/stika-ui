import { Suspense } from "react";
import { HomeGuide } from "@/components/home/home-guide";
import { StikaCanvas } from "@/components/home/stika-canvas";
import { SiteFooter } from "@/components/site/site-footer";
import { getGalleryStickers } from "@/lib/stickers/cached";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full">
      <div className="relative h-dvh w-full overflow-hidden">
        <Suspense fallback={<div className="paper-dot-grid h-dvh w-full" />}>
          <CanvasContent />
        </Suspense>
      </div>
      <HomeGuide />
      <SiteFooter />
    </main>
  );
}

async function CanvasContent() {
  const community = await getGalleryStickers(12);
  return <StikaCanvas community={community} />;
}
