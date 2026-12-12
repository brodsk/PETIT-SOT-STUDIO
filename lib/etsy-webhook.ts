import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Verify an Etsy (Svix-style) webhook signature.
 * Signed content is `${id}.${timestamp}.${rawBody}`, HMAC-SHA256 with the
 * base64-decoded signing secret, compared in constant time.
 */
export function verifyEtsySignature(
  rawBody: string,
  id: string,
  timestamp: string,
  signatureHeader: string,
  secret: string,
  nowSeconds = Date.now() / 1000,
): boolean {
  const seconds = Number(timestamp);
  if (!Number.isFinite(seconds) || Math.abs(nowSeconds - seconds) > 12 * 60 * 60) return false;
  const encodedSecret = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  let key: Buffer;
  try {
    key = Buffer.from(encodedSecret, "base64");
  } catch {
    return false;
  }
  if (!key.length) return false;
  const signedContent = id + "." + timestamp + "." + rawBody;
  const expected = createHmac("sha256", key).update(signedContent).digest("base64");
  return signatureHeader.split(" ").some((entry) => {
    const parts = entry.split(",");
    if (parts.length !== 2 || parts[0] !== "v1") return false;
    const supplied = Buffer.from(parts[1]);
    const calculated = Buffer.from(expected);
    return supplied.length === calculated.length && timingSafeEqual(supplied, calculated);
  });
}
