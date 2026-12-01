"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const banner = bannerRef.current;
    const img = imgRef.current;
    if (!banner || !img) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      const rect = banner.getBoundingClientRect();
      const vh = window.innerHeight;

      // 0 when the banner enters the bottom of the viewport, 1 when scrolled to the bottom
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / Math.max(rect.height, 1)),
      );

      // Lag behind scroll (-8% -> 0%) inside a 1.18x scaled frame so edges never clip
      const translateY = -28 * (1 - progress);
      img.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0) scale(1.18)`;
      rafId = 0;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <footer className="mt-20 w-full">
      {/* Aligned to the 880px gallery column */}
      <div className="mx-auto max-w-[880px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/70 py-7 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Stika. All rights reserved.</span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-medium text-muted-foreground micro-transition hover:text-foreground"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Full-bleed edge-to-edge parallax banner */}
      <div ref={bannerRef} className="w-full overflow-hidden">
        <img
          ref={imgRef}
          src="/footer.png"
          alt="Stika footer artwork"
          draggable={false}
          className="block w-full select-none object-cover object-bottom will-change-transform"
        />
      </div>
    </footer>
  );
}