"use client";

import { useEffect, useState } from "react";
import { SignInButton, useAuth } from "@clerk/nextjs";
import type { DrawnStroke } from "@/lib/draw/export";

type State =
  | { kind: "idle" }
  | { kind: "busy" }
  | { kind: "error"; message: string }
  | { kind: "done"; id: string };

const outlineBtn =
  "inline-flex min-h-11 items-center justify-center rounded-md border-2 border-ink px-4 font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-40";

/** Publish the current drawing as a public, versioned sticker. Login is only needed here. */
export function PublishPanel({ strokes, name }: { strokes: DrawnStroke[]; name: string }) {
  const { isLoaded, isSignedIn } = useAuth();
  const [handle, setHandle] = useState<string | null | undefined>(undefined); // undefined = still loading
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
    try {
      const res = await fetch("/api/stickers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          handle: handle ? undefined : wanted,
          strokes: strokes.map((s) => ({ d: s.d, color: s.color })), // only what the server accepts
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setState({ kind: "error", message: data.message ?? data.error ?? "Could not publish." });
        return;
      }
      setHandle(data.handle);
      setState({ kind: "done", id: data.id });
    } catch {
      setState({ kind: "error", message: "Network error. Try again." });
    }
  };

  const snippet = state.kind === "done" ? `<CommunitySticker id="${state.id}" size={140} peel />` : "";

  return (
    <div className="mt-6 border-t border-line pt-6">
      <h3 className="text-h3 font-semibold">Publish</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Anyone can use a published sticker by its id. Each publish is a new version, and old
        versions never change.
      </p>

      {!isLoaded ? null : !isSignedIn ? (
        <div className="mt-4">
          <SignInButton mode="modal">
            <button className="sticker-button">Sign in to publish</button>
          </SignInButton>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {handle === null && (
            <label className="flex flex-col gap-2 text-sm font-semibold text-ink-soft">
              Pick your handle (permanent)
              <input
                value={wanted}
                onChange={(e) => setWanted(e.target.value)}
                placeholder="david"
                className="min-h-11 rounded-sm border border-line px-3 py-2.5 font-mono text-ink"
              />
            </label>
          )}
          <div>
            <button
              className="sticker-button"
              disabled={!strokes.length || handle === undefined || (handle === null && !wanted) || state.kind === "busy"}
              onClick={publish}
            >
              {state.kind === "busy" ? "Publishing" : "Publish sticker"}
            </button>
          </div>
          {state.kind === "error" && (
            <p role="alert" className="text-sm font-semibold text-ink">
              {state.message}
            </p>
          )}
          {state.kind === "done" && (
            <div className="flex flex-col gap-2">
              <p className="text-sm">
                Published as <code>{state.id}</code>
              </p>
              <pre className="overflow-auto rounded-md bg-ink p-3 text-sheet">
                <code>{snippet}</code>
              </pre>
              <div>
                <button
                  className={outlineBtn}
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
                  {copied ? "Copied" : "Copy snippet"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}