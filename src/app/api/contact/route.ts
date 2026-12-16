import { connection } from "next/server";
import { clientKey, contactConfig, dedupe, deliver, ProviderError, rateLimit } from "@/lib/contact/server";
import { validateContact, type ContactResponse } from "@/lib/contact/validate";

/**
 * POST /api/contact: the only way a message leaves the site.
 *
 * Order of checks: same-origin request → size and JSON shape → honeypot
 * and fill time (spam) → field validation → rate limit → configuration →
 * duplicate protection → delivery. The response is `{ ok: true }` only
 * when the email provider has accepted the message.
 */

const MAX_BODY = 32 * 1024;
const MIN_FILL_MS = 3000;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

const reply = (body: ContactResponse, status: number, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Whether the form can deliver right now (no details are revealed). */
export async function GET() {
  // Without this, Cache Components would prerender the answer at build time.
  await connection();
  return Response.json({ configured: contactConfig() !== null }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return reply({ ok: false, code: "forbidden", message: "This form can only be sent from the website." }, 403);

  if (!(req.headers.get("content-type") ?? "").includes("application/json"))
    return reply({ ok: false, code: "bad-request", message: "The form could not be read. Please try again." }, 415);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply({ ok: false, code: "bad-request", message: "Your message is too long to send. Please shorten it." }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, code: "bad-request", message: "The form could not be read. Please try again." }, 400);
  }

  // Spam: a hidden field people never see, and a minimum time to fill the form.
  if (typeof body.company_url === "string" && body.company_url.trim() !== "")
    return reply({ ok: false, code: "spam", message: "Your message could not be sent. If you are a person, please reload the page and try again." }, 400);
  const started = Number(body.startedAt);
  const elapsed = Date.now() - started;
  if (!Number.isFinite(started) || elapsed > MAX_FILL_MS)
    return reply({ ok: false, code: "bad-request", message: "This form has expired. Please reload the page and try again." }, 400);
  if (elapsed < MIN_FILL_MS)
    return reply({ ok: false, code: "too-fast", message: "That was sent very quickly. Please wait a moment and send it again." }, 400);

  const checked = validateContact(body);
  if (!checked.ok) return reply({ ok: false, code: "validation", message: "Please check the highlighted fields.", errors: checked.errors }, 422);

  const sid = typeof body.submissionId === "string" && /^[A-Za-z0-9-]{16,64}$/.test(body.submissionId) ? body.submissionId : null;
  if (!sid) return reply({ ok: false, code: "bad-request", message: "The form could not be read. Please reload the page and try again." }, 400);

  // A repeat of a message already delivered: report the original result, send nothing.
  const already = dedupe.seen(sid);
  if (already) return reply({ ok: true, id: already }, 200);
  if (dedupe.busy(sid)) return reply({ ok: false, code: "rate-limited", message: "Your message is already being sent. Please wait a moment.", retryAfter: 5 }, 409);

  // Claim this submission before any await, so a simultaneous duplicate cannot slip through.
  dedupe.start(sid);
  let deliveredId: string | null = null;
  try {
    const limit = rateLimit(await clientKey(clientIp(req)));
    if (!limit.ok)
      return reply(
        { ok: false, code: "rate-limited", message: "You have sent several messages in a short time. Please wait a few minutes and try again.", retryAfter: limit.retryAfter },
        429,
        { "Retry-After": String(limit.retryAfter) }
      );

    const cfg = contactConfig();
    if (!cfg)
      return reply(
        { ok: false, code: "not-configured", message: "Messages can’t be sent from this form yet: the contact address is still being set up. Your message has not been sent. Please try again later." },
        503
      );

    try {
      deliveredId = await deliver(cfg, checked.data, { receivedAt: new Date().toISOString(), idempotencyKey: sid });
      return reply({ ok: true, id: deliveredId }, 200);
    } catch (err) {
      // Log the failure kind only: never the visitor’s details or the API key.
      console.error("[contact] delivery failed:", err instanceof ProviderError ? err.message : "unknown");
      return reply(
        { ok: false, code: "provider", message: "Your message could not be delivered just now, and has not been sent. Please try again in a few minutes." },
        502
      );
    }
  } finally {
    dedupe.finish(sid, deliveredId);
  }
}
