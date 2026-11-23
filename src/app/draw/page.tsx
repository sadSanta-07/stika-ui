import { StickerEditor } from "@/components/editor/sticker-editor";

export const metadata = { title: "Draw | Stika" };

export default function DrawPage() {
  return (
    <main className="min-h-screen pt-20 pb-28 sm:pt-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="max-w-[540px]">
          <h1 className="font-caveat text-[42px] font-bold leading-[1.02] text-foreground sm:text-[52px]">
            Draw a sticker
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Doodle on the pad. It gets a die-cut border automatically. Export as a React component,
            SVG, or publish it to the community library.
          </p>
        </div>
        <div className="mt-8">
          <StickerEditor />
        </div>
      </div>
    </main>
  );
}
