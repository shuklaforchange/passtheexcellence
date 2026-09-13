/**
 * Fixed-window, in-memory rate limiter for the public form endpoints.
 *
 * Scope and limits: this holds state in the Node process, so it protects a
 * single server instance. On a multi-instance or heavily serverless deploy an
 * attacker can get N times the quota, and the window resets on cold start.
 * That is an acceptable trade-off here — it stops the casual scripted flood
 * that turns a contact form into a spam relay, with no extra infrastructure.
 * If abuse becomes real, move this to Upstash/Redis behind the same interface.
 */

type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

/** Drop expired buckets so the map cannot grow without bound. */
function sweep(now: number) {
  if (buckets.size < 5_000) return;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  /** Seconds until the window resets. Sent as Retry-After on a 429. */
  retryAfter: number;
};

export function rateLimit(
  key: string,
  { limit = 5, windowMs = 60_000 } = {}
): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfter: 0 };
  }

  existing.count += 1;
  const retryAfter = Math.ceil((existing.resetAt - now) / 1000);

  if (existing.count > limit) {
    return { allowed: false, remaining: 0, retryAfter };
  }
  return { allowed: true, remaining: limit - existing.count, retryAfter };
}

/**
 * Best-effort client identity. `x-forwarded-for` is attacker-controlled in
 * general, but on Vercel/most reverse proxies the left-most entry is written
 * by the edge and is trustworthy enough for throttling.
 */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
