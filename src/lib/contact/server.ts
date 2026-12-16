import { inquiryLabel, isEmail, type ContactData } from "./validate";

/**
 * SERVER ONLY: imported by the contact Route Handler, never by a client
 * component. Secrets are read from environment variables at request time
 * and never leave the server.
 *
 * Delivery uses the Resend HTTP API (no SDK dependency):
 *   CONTACT_RECIPIENT_EMAIL  the confirmed address that receives messages
 *   CONTACT_FROM_EMAIL       a sender on a domain verified with Resend,
 *                            e.g. "Website <contact@your-domain>"
 *   RESEND_API_KEY           the Resend API key
 * Optional:
 *   CONTACT_EMAIL_API_URL    override of the API endpoint (testing only)
 *
 * Until all three are set, nothing is sent and the form says so.
 */

export type ContactConfig = { apiKey: string; to: string; from: string; endpoint: string };

/** A sender may be "Name <address>" or a bare address; both are checked. */
const senderAddress = (from: string) => from.match(/<([^<>\s]+)>$/)?.[1] ?? from;

export function contactConfig(): ContactConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) return null;
  if (!isEmail(to) || !isEmail(senderAddress(from)) || /[\r\n]/.test(from)) return null;
  return { apiKey, to, from, endpoint: process.env.CONTACT_EMAIL_API_URL?.trim() || "https://api.resend.com/emails" };
}

/* ------------------------------------------------------------ Rate limit */

/**
 * In-memory sliding window per client: a few messages per window. It holds
 * only a hashed client key and timestamps, for at most the window length.
 * On a multi-instance or serverless host each instance keeps its own
 * window, so this is a speed bump, not a guarantee (see the docs).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

export function rateLimit(key: string, now = Date.now()): { ok: true } | { ok: false; retryAfter: number } {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  // Keep the map small.
  if (hits.size > 5000) for (const [k, ts] of hits) if (!ts.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return { ok: true };
}

/** A short, non-reversible key for a client, so raw IP addresses are not kept. */
export async function clientKey(ip: string) {
  const salt = process.env.CONTACT_RATE_SALT ?? "swm-contact";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip}`));
  return Buffer.from(digest).toString("base64url").slice(0, 22);
}

/* -------------------------------------------------- Duplicate protection */

/**
 * Each form fill carries a random submission id. A repeat of an id that has
 * already been delivered returns the original result instead of sending a
 * second email (double clicks, retries after a dropped connection).
 */
const DEDUPE_MS = 30 * 60 * 1000;
const delivered = new Map<string, { id: string; at: number }>();
const inFlight = new Set<string>();

export const dedupe = {
  seen(sid: string, now = Date.now()) {
    const hit = delivered.get(sid);
    return hit && now - hit.at < DEDUPE_MS ? hit.id : null;
  },
  busy: (sid: string) => inFlight.has(sid),
  start: (sid: string) => void inFlight.add(sid),
  finish(sid: string, id: string | null, now = Date.now()) {
    inFlight.delete(sid);
    if (id) delivered.set(sid, { id, at: now });
    if (delivered.size > 5000) for (const [k, v] of delivered) if (now - v.at >= DEDUPE_MS) delivered.delete(k);
  },
};

/* --------------------------------------------------------------- Sending */

const SUBJECT_MAX = 180;

/** Plain-text email only: nothing the visitor typed is ever interpreted as HTML. */
export function composeEmail(d: ContactData, meta: { receivedAt: string }) {
  const subject = `[Website · ${inquiryLabel(d.inquiryType)}] ${d.subject}`.slice(0, SUBJECT_MAX);
  const text = [
    `New message from the contact form on the Stephen W. Milhouse website.`,
    ``,
    `Inquiry type: ${inquiryLabel(d.inquiryType)}`,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Website / organization: ${d.organization || "(not given)"}`,
    `Subject: ${d.subject}`,
    `Received: ${meta.receivedAt}`,
    ``,
    `Message:`,
    d.message,
    ``,
    `—`,
    `Reply to this email to answer ${d.name} directly.`,
  ].join("\n");
  return { subject, text };
}

export class ProviderError extends Error {}

/** Send through the provider. Resolves with the provider's message id, or throws ProviderError. */
export async function deliver(cfg: ContactConfig, d: ContactData, meta: { receivedAt: string; idempotencyKey: string }) {
  const { subject, text } = composeEmail(d, meta);
  let res: Response;
  try {
    res = await fetch(cfg.endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": meta.idempotencyKey,
      },
      // Header values are built only from validated, line-break-free fields.
      body: JSON.stringify({ from: cfg.from, to: [cfg.to], reply_to: d.email, subject, text }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (err) {
    throw new ProviderError(err instanceof Error ? err.name : "network");
  }
  if (!res.ok) throw new ProviderError(`status ${res.status}`);
  const body = (await res.json().catch(() => ({}))) as { id?: unknown };
  if (typeof body.id !== "string" || !body.id) throw new ProviderError("no id");
  return body.id;
}
