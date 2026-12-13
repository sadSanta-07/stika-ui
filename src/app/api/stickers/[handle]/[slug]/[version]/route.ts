import { getDb } from "@/db";
import { getSticker } from "@/lib/stickers/service";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

type Ctx = {
  params: Promise<{
    handle: string;
    slug: string;
    version: string;
  }>;
};

export async function GET(_req: Request, { params }: Ctx) {
  const { handle, slug, version } = await params;

  const v =
    version === "latest"
      ? "latest"
      : /^\d{1,6}$/.test(version)
        ? Number(version)
        : null;

  if (v === null) {
    return Response.json(
      { error: "invalid_version" },
      { status: 400, headers: corsHeaders },
    );
  }

  const res = await getSticker(
    getDb(),
    handle.toLowerCase(),
    slug.toLowerCase(),
    v,
  );

  if (res.status === "not_found") {
    return Response.json(
      { error: "not_found" },
      {
        status: 404,
        headers: {
          ...corsHeaders,
          "Cache-Control": "public, max-age=30",
        },
      },
    );
  }

  if (res.status === "removed") {
    return Response.json(
      { error: "removed" },
      {
        status: 410,
        headers: {
          ...corsHeaders,
          "Cache-Control": "public, max-age=300",
        },
      },
    );
  }

  const cache =
    v === "latest"
      ? "public, max-age=60, s-maxage=60"
      : "public, max-age=300, s-maxage=3600";

  return Response.json(res.sticker, {
    headers: {
      ...corsHeaders,
      "Cache-Control": cache,
    },
  });
}