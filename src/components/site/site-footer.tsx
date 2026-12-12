import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border/80 bg-background/95 pb-24">
      <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-4 px-4 py-10 sm:px-6">
        <div>
          <p className="font-caveat text-2xl font-bold leading-none text-foreground">Stika</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Die-cut SVG stickers for React. Draw it. Drop it. Ship it.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
          <Link className="transition-colors hover:text-foreground" href="/">
            Canvas
          </Link>
          <Link className="transition-colors hover:text-foreground" href="/stickers">
            Stickers
          </Link>
          <Link className="transition-colors hover:text-foreground" href="/draw">
            Draw
          </Link>
          <Link className="transition-colors hover:text-foreground" href="/playground">
            Playground
          </Link>
          <Link className="transition-colors hover:text-foreground" href="/docs">
            Docs
          </Link>
          <a
            className="transition-colors hover:text-foreground"
            href="https://github.com/sadSanta-07/stika-ui"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
