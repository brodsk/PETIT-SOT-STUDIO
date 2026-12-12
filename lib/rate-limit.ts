// Process-local in-memory rate limiter.
//
// On serverless (Vercel) each instance keeps its own map, so this is a
// burst guard per instance, not a hard global quota. It still stops the
// common case of one client hammering an endpoint from a single IP.
// Turnstile / provider-side checks remain the primary defenses where present.

const buckets = new Map<string, number[]>();

export function clientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return (forwardedFor?.split(",")[0] || request.headers.get("x-real-ip") || "unknown").trim();
}

/**
 * Returns true when the request identified by `key` is within
 * `limit` requests per `windowMs`, and records it. Keys should be
 * namespaced per endpoint, e.g. `contact:${ip}`.
 */
export function checkRateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (buckets.get(key) || []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, recent);
    return false;
  }
  recent.push(now);
  buckets.set(key, recent);
  // Keep the map bounded by dropping keys whose window has fully expired.
  if (buckets.size > 1000) {
    for (const [bucketKey, times] of buckets) {
      if (!times.some((time) => now - time < windowMs)) buckets.delete(bucketKey);
    }
  }
  return true;
}
