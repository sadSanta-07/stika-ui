export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-sheet/25">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-10">
        <p className="text-h3 font-extrabold">Stika</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <a className="hover:underline" href="/stickers">Stickers</a>
          <a className="hover:underline" href="/draw">Draw</a>
          <a className="hover:underline" href="/playground">Playground</a>
        </nav>
        <p className="text-sm opacity-80">Draw it. Drop it. Ship it.</p>
      </div>
    </footer>
  );
}