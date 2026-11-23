import { StickerEditor } from "@/components/editor/sticker-editor";

export default function DrawPage() {
  return (
    <main className="mat min-h-screen">
      <div className="mx-auto max-w-[1200px] px-6 py-12 md:py-16">
        <h1 className="text-h1 font-extrabold">Draw a sticker</h1>
        <p className="mt-3 max-w-[60ch]">
          Doodle on the pad. It gets a die-cut border automatically. When you like it, copy it as a
          component.
        </p>
        <div className="mt-10">
          <StickerEditor />
        </div>
      </div>
    </main>
  );
}