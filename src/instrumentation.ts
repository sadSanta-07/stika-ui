export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogServer } = await import("./lib/posthog-server");
    getPostHogServer();
    const { logPostHog } = await import("./lib/posthog-logs");
    logPostHog("info", "stika-ui server started", {
      node_env: process.env.NODE_ENV ?? "unknown",
    });
  }
}

// Next.js calls this when a Server Component, Route Handler, or Server Action throws.
export async function onRequestError(
  error: unknown,
  request: { path: string; method: string },
  context: { routerKind: string; routePath: string; routeType: string },
) {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  try {
    const { getPostHogServer } = await import("./lib/posthog-server");
    const posthog = getPostHogServer();
    if (!posthog) return;

    await posthog.captureExceptionImmediate(error, {
      properties: {
        request_path: request.path,
        request_method: request.method,
        router_kind: context.routerKind,
        route_path: context.routePath,
        route_type: context.routeType,
      },
    });
  } catch {
    // Error reporting must never break the app's own error handling.
  }
}
