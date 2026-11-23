"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Compass, Layers, LayoutGrid, PenTool } from "lucide-react";
import { StikaMark } from "@/components/site/site-header";
import { cn } from "@/lib/utils";

const dockSpring = { type: "spring", stiffness: 400, damping: 32 } as const;

function DeckPanel({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { ...dockSpring, delay: 0.08 + index * 0.045 }
      }
      className={cn(
        "flex items-center rounded-[20px] bg-popover/92 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_30px_-10px_rgba(0,0,0,0.16)] ring-1 ring-foreground/[0.08] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

const NAV_ITEMS = [
  { href: "/", label: "Canvas", icon: Compass },
  { href: "/stickers", label: "Library", icon: LayoutGrid },
  { href: "/draw", label: "Draw", icon: PenTool },
  { href: "/playground", label: "Playground", icon: Layers },
] as const;

export function BottomDock() {
  const pathname = usePathname();
  const router = useRouter();

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.dispatchEvent(new CustomEvent("stika:center-canvas"));
    } else {
      router.push("/");
    }
  };

  const primaryCta =
    pathname === "/draw"
      ? { href: "/playground", label: "Playground", icon: Layers }
      : { href: "/draw", label: "Draw", icon: PenTool };

  return (
    <nav
      aria-label="Primary navigation"
      data-no-pan=""
      className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex max-w-[calc(100vw-1.25rem)] -translate-x-1/2 items-center gap-1.5 sm:bottom-[max(1rem,env(safe-area-inset-bottom))] sm:gap-2"
    >
      <DeckPanel index={0}>
        <button
          type="button"
          onClick={handleHomeClick}
          aria-label={pathname === "/" ? "Center canvas" : "Go to canvas"}
          title={pathname === "/" ? "Back to center" : "Go to canvas"}
          className="group flex h-10 items-center gap-1.5 rounded-2xl px-2 micro-transition hover:bg-muted active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-11 sm:px-2.5"
        >
          <StikaMark className="size-6 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-rotate-6 group-hover:scale-105 sm:size-7" />
          <span className="hidden font-caveat text-[24px] font-bold leading-none tracking-tight text-foreground sm:inline">
            stika
          </span>
        </button>
      </DeckPanel>

      <DeckPanel index={1} className="gap-0.5 px-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-1.5 rounded-2xl px-2.5 text-[13px] font-medium micro-transition active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-11 sm:px-3.5 sm:text-sm",
                active
                  ? "bg-muted text-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
              )}
            >
              <Icon className="size-[16px] shrink-0 sm:size-[17px]" />
              <span className="hidden xs:inline sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </DeckPanel>

      <DeckPanel index={2} className="bg-foreground ring-foreground">
        <Link
          href={primaryCta.href}
          className="flex h-10 items-center gap-1.5 rounded-2xl px-3 text-[13px] font-medium text-background micro-transition hover:bg-background/10 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:h-11 sm:gap-2 sm:px-3.5 sm:text-sm"
        >
          <primaryCta.icon className="size-[16px] shrink-0 sm:size-[17px]" />
          <span>{primaryCta.label}</span>
        </Link>
      </DeckPanel>
    </nav>
  );
}
