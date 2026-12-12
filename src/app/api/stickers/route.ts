import { auth } from "@clerk/nextjs/server";
import { revalidateTag } from "next/cache";
import { getDb } from "@/db";
import { publishSticker } from "@/lib/stickers/service";
import { publishSchema } from "@/lib/stickers/validate";
import { getPostHogServer } from "@/lib/posthog-server";
import { logPostHog } from "@/lib/posthog-logs";

const STATUS: Record<string, number> = {
  handle_required: 400,
  invalid_handle: 400,
  invalid_input: 400,
  handle_taken: 409,
  conflict: 409,
  rate_limited: 429,
  quota_exceeded: 403,
};

const MAX_REQUEST_BYTES = 500_000;

async function readRequestBody(
  req: Request,
): Promise<
  | { ok: true; text: string }
  | { ok: false; reason: "too_large" | "invalid_encoding" }
> {
  // Fast rejection when Content-Length is provided.
  const contentLength = req.headers.get("content-length");

  if (
    contentLength &&
    /^\d+$/.test(contentLength) &&
    Number(contentLength) > MAX_REQUEST_BYTES
  ) {
    return { ok: false, reason: "too_large" };
  }

  if (!req.body) {
    return { ok: true, text: "" };
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalBytes += value.byteLength;

      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel().catch(() => {});
        return { ok: false, reason: "too_large" };
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;

  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      ok: true,
      text: new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    };
  } catch {
    return { ok: false, reason: "invalid_encoding" };
  }
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });

  const bodyResult = await readRequestBody(req);

  if (!bodyResult.ok) {
    if (bodyResult.reason === "too_large") {
      return Response.json({ error: "too_large" }, { status: 413 });
    }

    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const text = bodyResult.text;

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = publishSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        error: "invalid_input",
        details: parsed.error.issues.slice(0, 5).map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 },
    );
  }

  const result = await publishSticker(getDb(), { userId, ...parsed.data });
  if (!result.ok) {
    logPostHog("warn", "sticker publish rejected", {
      error_code: result.code,
    });
    return Response.json(
      { error: result.code, message: result.message },
      { status: STATUS[result.code] ?? 400 },
    );
  }
  // Make the gallery and home page pick up the new sticker right away.
  revalidateTag("stickers", { expire: 0 });

  logPostHog("info", "sticker published", {
    sticker_id: result.id,
    sticker_version: result.version,
  });

  const posthog = getPostHogServer();
  if (posthog) {
    posthog.capture({
      distinctId: userId,
      event: "sticker_published",
      properties: {
        sticker_id: result.id,
        sticker_version: result.version,
        artwork_type: parsed.data.type ?? "drawing",
      },
    });
    await posthog.flush().catch(() => {});
  }

  return Response.json(result, { status: 201 });
}
