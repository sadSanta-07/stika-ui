import { auth } from "@clerk/nextjs/server";
import { getDb } from "@/db";
import { getHandle } from "@/lib/stickers/service";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });
  return Response.json({ handle: await getHandle(getDb(), userId) });
}