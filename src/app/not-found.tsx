import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 pb-24 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">404</p>
      <h1 className="mt-2 font-caveat text-[48px] font-bold leading-none text-foreground sm:text-[56px]">
        Sticker not found
      </h1>
      <p className="mt-3 max-w-[400px] text-sm leading-relaxed text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back to the
        canvas or explore the sticker library.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-9 items-center rounded-xl bg-foreground px-4 text-xs font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Go to Canvas
        </Link>
        <Link
          href="/stickers"
          className="inline-flex h-9 items-center rounded-xl border border-border bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          Browse Library
        </Link>
        <Link
          href="/docs"
          className="inline-flex h-9 items-center rounded-xl border border-border bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          Read Docs
        </Link>
      </div>
    </main>
  );
}
