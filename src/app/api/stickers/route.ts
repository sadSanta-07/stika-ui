import { auth } from "@clerk/nextjs/server";
import { revalidateTag } from "next/cache";
import { getDb } from "@/db";
import { publishSticker } from "@/lib/stickers/service";
import { publishSchema } from "@/lib/stickers/validate";

const STATUS: Record<string, number> = {
  handle_required: 400,
  invalid_handle: 400,
  invalid_input: 400,
  handle_taken: 409,
  conflict: 409,
  rate_limited: 429,
  quota_exceeded: 403,
};

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });

  const text = await req.text();
  if (text.length > 500_000) return Response.json({ error: "too_large" }, { status: 413 });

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
    return Response.json(
      { error: result.code, message: result.message },
      { status: STATUS[result.code] ?? 400 },
    );
  }
  // Make the gallery and home page pick up the new sticker right away.
  revalidateTag("stickers", { expire: 0 });
  return Response.json(result, { status: 201 });
}