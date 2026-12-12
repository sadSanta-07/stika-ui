import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";

// Dedicated PostHog logger. Only lines emitted through `logPostHog` are exported;
// the app's existing logging (console, etc.) is not routed here.
// Node runtime only: import this from server code, never from a client component.

let provider: LoggerProvider | null = null;
let logger: Logger | null = null;
let warned = false;

function getLogger(): Logger | null {
  if (logger) return logger;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  if (!token || !host) {
    if (!warned && process.env.NODE_ENV !== "production") {
      warned = true;
      const missing = !token
        ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN"
        : "NEXT_PUBLIC_POSTHOG_HOST";
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return null;
  }

  provider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "stika-ui" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
        scheduledDelayMillis: 2000,
      }),
    ],
  });
  // Taken from the provider we built, not the global `logs` API.
  logger = provider.getLogger("stika-ui");

  // Flush only at shutdown; never block serving on log delivery.
  process.once("beforeExit", () => {
    provider?.forceFlush().catch(() => {});
  });

  return logger;
}

type Level = "info" | "warn" | "error";

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

// Emit and move on. Never throws, never awaits delivery.
export function logPostHog(
  level: Level,
  body: string,
  attributes?: Record<string, string | number | boolean>,
): void {
  try {
    getLogger()?.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never break the app.
  }
}
