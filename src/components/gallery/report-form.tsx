"use client";

import { useState } from "react";
import { useAppAuth } from "@/components/auth/clerk-shell";

const REASONS = [
  "Offensive or hateful",
  "Copyright or trademark",
  "Spam or misleading",
  "Something else",
] as const;

type Props = { handle: string; slug: string; version: number };
type State = "idle" | "sending" | "done" | "error";

export function ReportForm({ handle, slug, version }: Props) {
  const { isLoaded, isSignedIn, openSignIn, preloadClerk } = useAppAuth();
  const [reason, setReason] = useState<string>(REASONS[0]);
  const [state, setState] = useState<State>("idle");

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return (
      <div className="flex flex-col items-start gap-2 text-sm">
        <p className="text-ink-soft">Sign in to report this sticker.</p>
        <button
          type="button"
          onPointerEnter={preloadClerk}
          onFocus={preloadClerk}
          onClick={openSignIn}
          className="inline-flex min-h-11 items-center rounded-md border-2 border-ink px-4 font-semibold text-ink"
        >
          Sign in
        </button>
      </div>
    );
  }

  if (state === "done") {
    return <p className="text-sm font-semibold">Thanks. We will review it.</p>;
  }

  const send = async () => {
    setState("sending");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, slug, version, reason }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <label className="flex flex-col gap-2 font-semibold text-ink-soft">
        Why are you reporting it?
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="min-h-11 rounded-sm border border-line bg-sheet px-3 text-ink"
        >
          {REASONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <button
        onClick={send}
        disabled={state === "sending"}
        className="inline-flex min-h-11 items-center rounded-md border-2 border-ink px-4 font-semibold text-ink disabled:opacity-40"
      >
        {state === "sending" ? "Sending" : "Send report"}
      </button>
      {state === "error" && (
        <p role="alert" className="font-semibold">
          Could not send the report. Try again.
        </p>
      )}
    </div>
  );
}