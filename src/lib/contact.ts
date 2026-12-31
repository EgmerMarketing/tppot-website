/**
 * Email validation, client IP and rate limiting for the signup route.
 */

const PUBLIC_INBOX = "hello@thepostpartumot.com";

export const RATE_LIMIT_ERROR = `Too many messages were sent from this connection. Please wait a few minutes and try again, or email ${PUBLIC_INBOX}.`;

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

const EMAIL_MAX = 254;

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 8;

type RateBucket = Map<string, number[]>;

const rateBuckets: RateBucket = new Map();

export function isEmail(value: string): boolean {
  return value.length <= EMAIL_MAX && EMAIL_RE.test(value) && !/[\r\n]/.test(value);
}

export function clientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 128);
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 128);
  }
  return "unknown";
}

/**
 * Best-effort limit for a single server instance. Vercel does not share this
 * memory across isolates, which is enough to slow casual floods without a
 * third-party store.
 */
export function consumeRateLimit(
  key: string,
  now = Date.now(),
): { limited: boolean; retryAfter: number } {
  const recent = (rateBuckets.get(key) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    const oldest = recent[0] ?? now;
    const retryAfter = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(key, recent);
    return { limited: true, retryAfter };
  }
  recent.push(now);
  rateBuckets.set(key, recent);

  if (rateBuckets.size > 2000) {
    const oldest = rateBuckets.keys().next().value;
    if (oldest) rateBuckets.delete(oldest);
  }
  return { limited: false, retryAfter: 0 };
}
