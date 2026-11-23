import { Playground } from "@/components/playground/playground";

export const metadata = { title: "Playground | Stika" };

export default function PlaygroundPage() {
  return (
    <main className="min-h-screen pt-20 pb-28 sm:pt-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="max-w-[540px]">
          <h1 className="font-caveat text-[42px] font-bold leading-[1.02] text-foreground sm:text-[52px]">
            Playground
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Pull stickers onto a page, move and rotate them, then copy the generated JSX.
          </p>
        </div>
        <div className="mt-8">
          <Playground />
        </div>
      </div>
    </main>
  );
}
