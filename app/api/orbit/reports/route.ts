import { SITE } from "@/lib/site";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 112 * 1024;
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const APP_VERSION = /^[0-9A-Za-z][0-9A-Za-z.+_-]{0,39}$/;
const RESPONSE_HEADERS = { "Cache-Control": "no-store" };

type Report = {
  submissionId: string;
  response: string;
  note: string;
  source: "chat" | "bubble";
  appVersion: string;
};

function error(status: number, message: string) {
  return Response.json({ error: message }, { status, headers: RESPONSE_HEADERS });
}

function reportFrom(value: unknown): Report | null {
  if (!value || typeof value !== "object") return null;
  const { submissionId, response, note, source, appVersion } = value as Record<string, unknown>;
  if (
    typeof submissionId !== "string" || !UUID_V4.test(submissionId) ||
    typeof response !== "string" || !response.trim() || response.length > 16_000 || response.includes("\0") ||
    typeof note !== "string" || note.length > 2_000 || note.includes("\0") ||
    (source !== "chat" && source !== "bubble") ||
    typeof appVersion !== "string" || !APP_VERSION.test(appVersion)
  ) return null;
  return { submissionId, response, note: note.trim(), source, appVersion };
}

async function readBody(request: Request): Promise<Uint8Array | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();
  const buffer = new Uint8Array(MAX_BODY_BYTES);
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return buffer.subarray(0, size);
      if (size + value.length > MAX_BODY_BYTES) {
        void reader.cancel().catch(() => {});
        return null;
      }
      buffer.set(value, size);
      size += value.length;
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error(415, "Expected an application/json report.");
  }

  let report: Report | null;
  try {
    const bytes = await readBody(request);
    if (bytes === null) return error(413, "The report is too large.");
    report = reportFrom(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)));
  } catch {
    return error(400, "Invalid report.");
  }
  if (!report) return error(400, "Invalid report.");

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return error(503, "Reporting is temporarily unavailable.");

  const text = [
    `Report ID: ${report.submissionId}`,
    `Source: ${report.source}`,
    `App version: ${report.appVersion}`,
    "",
    "Reported AI response",
    report.response,
    "",
    "Optional note",
    report.note,
  ].join("\n");

  try {
    const delivery = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { email: process.env.ORBIT_REPORT_FROM_EMAIL ?? SITE.email, name: "ROSMOX" },
        to: [{ email: process.env.ORBIT_REPORT_NOTIFY_EMAIL ?? SITE.adminEmail }],
        headers: { idempotencyKey: report.submissionId },
        subject: "Orbit AI content report",
        textContent: text,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });

    const result = await delivery.json();
    if (delivery.ok && typeof result?.messageId === "string" && result.messageId) {
      return Response.json({ reportId: report.submissionId }, { status: 201, headers: RESPONSE_HEADERS });
    }
    if (delivery.status < 500 && result?.code === "duplicate_parameter") {
      return Response.json({ reportId: report.submissionId }, { status: 200, headers: RESPONSE_HEADERS });
    }
    console.error("[orbit reports] mail delivery rejected", delivery.status);
  } catch {
    console.error("[orbit reports] mail delivery unavailable");
  }

  return error(503, "Reporting is temporarily unavailable.");
}
