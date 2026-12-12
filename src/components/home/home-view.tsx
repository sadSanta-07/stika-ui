"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InstallCommand } from "@/components/home/install-command";

export function HomeView() {
  return (
    <section
      aria-label="Stika introduction"
      className="relative z-10 flex w-[min(340px,calc(100vw-2rem))] flex-col items-center text-center sm:w-[460px]"
    >
      <p className="font-caveat text-balance text-[42px] font-bold leading-[1.03] text-foreground sm:text-[58px] sm:leading-[1.02]">
        Draw it. Drop it. Ship it.
      </p>

      <p className="mt-2 max-w-[310px] font-caveat text-pretty text-[20px] leading-[1.26] text-muted-foreground sm:mt-2.5 sm:max-w-[420px] sm:text-[24px] sm:leading-[1.24]">
        Hand-drawn stickers for your website. Pick from the catalog, draw your own, or drop them
        onto any page.
      </p>

      <div data-no-pan="" className="mt-4 w-full sm:mt-5">
        <InstallCommand />
      </div>

      <div
        data-no-pan=""
        className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      >
        <Link
          href="/draw"
          className="inline-flex items-center gap-1 font-caveat text-[21px] leading-none text-muted-foreground outline-none micro-transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[23px]"
        >
          Draw a sticker
          <ArrowUpRight className="size-3.5" />
        </Link>
        <Link
          href="/playground"
          className="inline-flex items-center gap-1 font-caveat text-[21px] leading-none text-muted-foreground outline-none micro-transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[23px]"
        >
          Open playground
          <ArrowUpRight className="size-3.5" />
        </Link>
        <Link
          href="/stickers"
          className="inline-flex items-center gap-1 font-caveat text-[21px] leading-none text-muted-foreground outline-none micro-transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[23px]"
        >
          Browse library
          <ArrowUpRight className="size-3.5" />
        </Link>
        <Link
          href="/docs"
          className="inline-flex items-center gap-1 font-caveat text-[21px] leading-none text-muted-foreground outline-none micro-transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-[23px]"
        >
          Docs
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
