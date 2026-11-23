import { Suspense } from "react";
import { StikaCanvas } from "@/components/home/stika-canvas";
import { getGalleryStickers } from "@/lib/stickers/cached";

export default function HomePage() {
  return (
    <main className="relative h-dvh w-screen overflow-hidden">
      <Suspense fallback={<div className="paper-dot-grid h-dvh w-screen" />}>
        <CanvasContent />
      </Suspense>
    </main>
  );
}

async function CanvasContent() {
  const community = await getGalleryStickers(12);
  return <StikaCanvas community={community} />;
}
