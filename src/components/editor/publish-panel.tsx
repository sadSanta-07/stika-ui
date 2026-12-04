
"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Upload } from "lucide-react";
import { useAppAuth } from "@/components/auth/clerk-shell";
import type { DrawnStroke } from "@/lib/draw/export";

type Artwork =
  | {
      type: "drawing";
      strokes: DrawnStroke[];
    }
  | {
      type: "svg";
      svg: string;
    };

type State =
  | { kind: "idle" }
  | { kind: "busy" }
  | { kind: "error"; message: string }
  | { kind: "done"; id: string };

type Props = {
  artwork: Artwork;
  name: string;
};

export function PublishPanel({ artwork, name }: Props) {
  const { isLoaded, isSignedIn, openSignIn, preloadClerk } = useAppAuth();

  const [handle, setHandle] = useState<string | null | undefined>(undefined);
  const [wanted, setWanted] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isSignedIn) return;

    fetch("/api/me")
      .then((r) => r.json())
      .then((d: { handle?: string | null }) => setHandle(d.handle ?? null))
      .catch(() => setHandle(null));
  }, [isSignedIn]);

  const publish = async () => {
    setState({ kind: "busy" });

    const artworkPayload =
      artwork.type === "svg"
        ? {
            type: "svg" as const,
            svg: artwork.svg,
          }
        : {
            type: "drawing" as const,
            strokes: artwork.strokes.map((s) => ({
              d: s.d,
              color: s.color,
            })),
          };

    try {
      const res = await fetch("/api/stickers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          handle: handle ? undefined : wanted,
          ...artworkPayload,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setState({
          kind: "error",
          message: data.message ?? data.error ?? "Could not publish.",
        });
        return;
      }

      setHandle(data.handle);
      setState({ kind: "done", id: data.id });
    } catch {
      setState({ kind: "error", message: "Network error. Try again." });
    }
  };

  const snippet =
    state.kind === "done"
      ? `<CommunitySticker id="${state.id}" size={140} peel />`
      : "";

  const hasArtwork =
    artwork.type === "svg" || artwork.strokes.length > 0;

  return (
    <div className="mt-5 border-t border-border pt-4">
      <h3 className="text-sm font-semibold text-foreground">
        Publish to library
      </h3>

      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        Anyone can use a published sticker by its id. Each publish creates a permanent version.
      </p>

      {!isLoaded ? null : !isSignedIn ? (
        <div className="mt-3">
          <button
            type="button"
            onPointerEnter={preloadClerk}
            onFocus={preloadClerk}
            onClick={openSignIn}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97]"
          >
            Sign in to publish
          </button>
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          {handle === null && (
            <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
              <span>Pick your handle (permanent)</span>
              <input
                value={wanted}
                onChange={(e) => setWanted(e.target.value)}
                placeholder="alex"
                className="h-10 rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/25"
              />
            </label>
          )}

          <div>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-medium text-background micro-transition hover:bg-foreground/90 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
              disabled={
                !hasArtwork ||
                !name.trim() ||
                handle === undefined ||
                (handle === null && !wanted.trim()) ||
                state.kind === "busy"
              }
              onClick={publish}
            >
              <Upload className="size-3.5" />
              <span>
                {state.kind === "busy" ? "Publishing..." : "Publish sticker"}
              </span>
            </button>
          </div>

          {state.kind === "error" && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {state.message}
            </p>
          )}

          {state.kind === "done" && (
            <div className="flex flex-col gap-2">
              <p className="text-xs text-muted-foreground">
                Published as{" "}
                <code className="font-mono text-foreground">{state.id}</code>
              </p>

              <pre className="overflow-x-auto rounded-xl bg-muted/70 p-3 font-mono text-xs text-foreground">
                <code>{snippet}</code>
              </pre>

              <div>
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-foreground micro-transition hover:bg-muted"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(snippet);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1600);
                    } catch {
                      /* clipboard blocked */
                    }
                  }}
                >
                  {copied ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  <span>{copied ? "Copied" : "Copy snippet"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
