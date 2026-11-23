import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { getDb } from "@/db";
import { reportSticker } from "@/lib/stickers/service";

const schema = z.object({
  handle: z.string().max(40),
  slug: z.string().max(60),
  version: z.number().int().min(1).max(999_999),
  reason: z.string().trim().min(1).max(500),
});

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid_input" }, { status: 400 });
  const res = await reportSticker(getDb(), { reporterId: userId, ...parsed.data });
  return res.ok
    ? Response.json({ ok: true }, { status: 201 })
    : Response.json({ error: res.code }, { status: 404 });
}