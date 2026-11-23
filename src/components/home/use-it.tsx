import type { ReactNode } from "react";

/** The product in one picture: the line of code on the left, its result on a page on the right. */
export function UseIt({
  code,
  sticker,
}: {
  code: string;
  sticker: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 md:py-28" aria-labelledby="use-title">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="min-w-0">
          <h2 id="use-title" className="max-w-[14ch] text-h1 font-extrabold">
            One line. Anywhere.
          </h2>
          <p className="mt-4 max-w-[44ch] text-h3">
            No assets to download, no SVG to paste. Point at an id and the sticker shows up.
          </p>
          <pre className="mt-8 overflow-auto rounded-md bg-ink p-5 text-sheet shadow-sheet">
            <code>{code}</code>
          </pre>
        </div>

        {/* A tiny page with the sticker slapped on a corner */}
        <div className="sheet relative min-w-0 p-5 pb-10">
          <div className="flex gap-2" aria-hidden>
            <span className="size-3 rounded-full bg-line" />
            <span className="size-3 rounded-full bg-line" />
            <span className="size-3 rounded-full bg-line" />
          </div>
          <div className="mt-6 space-y-3" aria-hidden>
            <div className="h-6 w-2/3 rounded-sm bg-line" />
            <div className="h-3 w-full rounded-sm bg-line/70" />
            <div className="h-3 w-5/6 rounded-sm bg-line/70" />
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="h-20 rounded-sm bg-line/60" />
              <div className="h-20 rounded-sm bg-line/60" />
              <div className="h-20 rounded-sm bg-line/60" />
            </div>
          </div>
          <div className="absolute -top-8 right-2 rotate-[8deg] sm:-right-8">{sticker}</div>
        </div>
      </div>
    </section>
  );
}