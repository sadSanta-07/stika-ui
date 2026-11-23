import { Playground } from "@/components/playground/playground";

export default function PlaygroundPage() {
  return (
    <main className="mat min-h-screen">
      <div className="mx-auto max-w-[1200px] px-6 py-12 md:py-16">
        <h1 className="text-h1 font-extrabold">Playground</h1>
        <p className="mt-3 max-w-[60ch]">
          Pull stickers onto a page, move them around, then copy the code.
        </p>
        <div className="mt-10">
          <Playground />
        </div>
      </div>
    </main>
  );
}