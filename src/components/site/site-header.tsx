"use client";

import Link from "next/link";
import { ArrowUpRight, PenLine } from "lucide-react";
import { useAppAuth } from "@/components/auth/clerk-shell";
import { PiGithubLogo } from "react-icons/pi";

export function StikaMark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <path
        d="M16 3.5c2.2 0 3.7 3.6 5.6 4.5 1.9.9 5.7-.2 6.8 1.6 1.1 1.8-1.5 4.8-1.5 6.9s2.6 5.1 1.5 6.9c-1.1 1.8-4.9.7-6.8 1.6-1.9.9-3.4 4.5-5.6 4.5s-3.7-3.6-5.6-4.5c-1.9-.9-5.7.2-6.8-1.6-1.1-1.8 1.5-4.8 1.5-6.9S2.5 11.4 3.6 9.6c1.1-1.8 4.9-.7 6.8-1.6C12.3 7.1 13.8 3.5 16 3.5Z"
        fill="#2563eb"
        stroke="#181715"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="14.5" r="1.4" fill="#ffffff" />
      <circle cx="19" cy="14.5" r="1.4" fill="#ffffff" />
      <path
        d="M13.2 18.5c.8 1.1 2 1.6 2.8 1.6s2-.5 2.8-1.6"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const { isLoaded, isSignedIn, openSignIn, preloadClerk, renderUserButton } =
    useAppAuth();

  return (
    <header className="pointer-events-none fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-30 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-[max(1rem,env(safe-area-inset-top))]">
      {/* Signed attribution pill */}
      <div
        data-no-pan=""
        className="site-header-enter floating-pill pointer-events-auto flex items-center"
      >
        <a
          href="https://sahilsingh.is-a.dev/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="by Sahil (opens portfolio in a new tab)"
          className="group flex h-8 items-center gap-2 rounded-[14px] px-2.5 text-foreground outline-none micro-transition hover:bg-muted active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring sm:h-9 sm:px-3"
        >
          <span className="font-caveat text-[22px] font-bold leading-none tracking-tight text-foreground sm:text-[24px]">
            by Sahil
          </span>
          <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </a>
      </div>

      {/* Right actions + Auth pill */}
      <div
        data-no-pan=""
        style={{ animationDelay: "60ms" }}
        className="site-header-enter floating-pill pointer-events-auto flex items-center gap-1"
      >
        <a
          href="https://github.com/sadSanta-07/stika-ui"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Stika on GitHub (opens in a new tab)"
          title="View on GitHub"
          className="flex size-8 items-center justify-center rounded-[14px] text-muted-foreground outline-none micro-transition hover:bg-muted hover:text-foreground active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring sm:size-9"
        >
          <PiGithubLogo className="size-5" />
        </a>
        <Link
          href="/draw"
          className="hidden h-8 items-center gap-1.5 rounded-[14px] px-2.5 text-xs font-medium text-muted-foreground outline-none micro-transition hover:bg-muted hover:text-foreground active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring sm:flex sm:h-9 sm:px-3"
        >
          <PenLine className="size-3.5" />
          <span>Draw</span>
        </Link>

        <div className="flex h-8 items-center sm:h-9">
          {!isLoaded ? (
            <span className="h-7 w-14 animate-pulse rounded-[12px] bg-muted" aria-hidden />
          ) : isSignedIn && renderUserButton ? (
            <div className="flex items-center px-1">{renderUserButton()}</div>
          ) : (
            <button
              type="button"
              onPointerEnter={preloadClerk}
              onFocus={preloadClerk}
              onClick={openSignIn}
              className="flex h-8 items-center rounded-[14px] bg-foreground px-3 text-xs font-medium text-background outline-none micro-transition hover:bg-foreground/88 active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring sm:h-9 sm:px-3.5"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
