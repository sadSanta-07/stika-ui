
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  revalidateTag: vi.fn(),
  getDb: vi.fn(),
  publishSticker: vi.fn(),
  safeParse: vi.fn(),
}));

vi.mock("@clerk/nextjs/server", () => ({
  auth: mocks.auth,
}));

vi.mock("next/cache", () => ({
  revalidateTag: mocks.revalidateTag,
}));

vi.mock("@/db", () => ({
  getDb: mocks.getDb,
}));

vi.mock("@/lib/stickers/service", () => ({
  publishSticker: mocks.publishSticker,
}));

vi.mock("@/lib/stickers/validate", () => ({
  publishSchema: {
    safeParse: mocks.safeParse,
  },
}));

import { POST } from "./route";

const MAX_REQUEST_BYTES = 500_000;
const URL = "http://localhost/api/stickers";

function requestWithStream(
  stream: ReadableStream<Uint8Array>,
  headers: HeadersInit = {},
) {
  return new Request(URL, {
    method: "POST",
    headers,
    body: stream,
    duplex: "half",
  } as RequestInit);
}

function byteStream(bytes: Uint8Array) {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
}

describe("POST /api/stickers", () => {
  beforeEach(() => {
    mocks.auth.mockResolvedValue({ userId: "user-1" });
    mocks.getDb.mockReturnValue({});
    mocks.publishSticker.mockResolvedValue({
      ok: true,
      id: "sticker-1",
    });
    mocks.safeParse.mockImplementation((body: unknown) => ({
      success: true,
      data: body,
    }));
  });

  it("accepts a request exactly at the byte limit", async () => {
    const prefix = '{"padding":"';
    const suffix = '"}';
    const paddingLength =
      MAX_REQUEST_BYTES - prefix.length - suffix.length;

    const body = prefix + "x".repeat(paddingLength) + suffix;

    expect(new TextEncoder().encode(body).byteLength).toBe(
      MAX_REQUEST_BYTES,
    );

    const response = await POST(
      new Request(URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      }),
    );

    expect(response.status).toBe(201);
    expect(mocks.publishSticker).toHaveBeenCalledOnce();
  });

  it("rejects an oversized streamed body without Content-Length", async () => {
    const body = byteStream(new Uint8Array(MAX_REQUEST_BYTES + 1));

    const response = await POST(requestWithStream(body));

    expect(response.status).toBe(413);
    expect(await response.json()).toEqual({ error: "too_large" });
    expect(mocks.safeParse).not.toHaveBeenCalled();
    expect(mocks.publishSticker).not.toHaveBeenCalled();
  });

  it("enforces the stream limit even when Content-Length is too small", async () => {
    const body = byteStream(new Uint8Array(MAX_REQUEST_BYTES + 1));

    const response = await POST(
      requestWithStream(body, { "content-length": "1" }),
    );

    expect(response.status).toBe(413);
    expect(mocks.safeParse).not.toHaveBeenCalled();
    expect(mocks.publishSticker).not.toHaveBeenCalled();
  });

  it("rejects an oversized Content-Length before reading the body", async () => {
    const response = await POST(
      new Request(URL, {
        method: "POST",
        headers: { "content-length": String(MAX_REQUEST_BYTES + 1) },
        body: "{}",
      }),
    );

    expect(response.status).toBe(413);
    expect(mocks.safeParse).not.toHaveBeenCalled();
  });

  it("rejects invalid UTF-8", async () => {
    const body = byteStream(new Uint8Array([0xff, 0xfe]));

    const response = await POST(requestWithStream(body));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "invalid_json" });
    expect(mocks.safeParse).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON", async () => {
    const response = await POST(
      new Request(URL, {
        method: "POST",
        body: '{"name":',
      }),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "invalid_json" });
    expect(mocks.safeParse).not.toHaveBeenCalled();
  });

  it("rejects unauthenticated requests before reading the body", async () => {
    mocks.auth.mockResolvedValue({ userId: null });

    const response = await POST(
      new Request(URL, {
        method: "POST",
        body: "{}",
      }),
    );

    expect(response.status).toBe(401);
    expect(mocks.safeParse).not.toHaveBeenCalled();
    expect(mocks.publishSticker).not.toHaveBeenCalled();
  });
});
