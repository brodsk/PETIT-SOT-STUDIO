import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyEtsySignature } from "../lib/etsy-webhook";

const SECRET_BYTES = Buffer.from("test-signing-secret-bytes");
const SECRET = "whsec_" + SECRET_BYTES.toString("base64");
const NOW = 1_800_000_000; // fixed "now" in seconds

function sign(rawBody: string, id: string, timestamp: string, secret = SECRET_BYTES) {
  const digest = createHmac("sha256", secret).update(`${id}.${timestamp}.${rawBody}`).digest("base64");
  return `v1,${digest}`;
}

describe("verifyEtsySignature", () => {
  const body = JSON.stringify({ event_type: "order.paid", shop_id: 123 });
  const id = "msg_123";
  const timestamp = String(NOW);

  it("accepts a valid signature", () => {
    expect(verifyEtsySignature(body, id, timestamp, sign(body, id, timestamp), SECRET, NOW)).toBe(true);
  });

  it("accepts a valid signature among several entries", () => {
    const header = `v1,invalidinvalidinvalid ${sign(body, id, timestamp)}`;
    expect(verifyEtsySignature(body, id, timestamp, header, SECRET, NOW)).toBe(true);
  });

  it("rejects a tampered body", () => {
    const header = sign(body, id, timestamp);
    expect(verifyEtsySignature(body + " ", id, timestamp, header, SECRET, NOW)).toBe(false);
  });

  it("rejects a signature made with another secret", () => {
    const header = sign(body, id, timestamp, Buffer.from("wrong-secret"));
    expect(verifyEtsySignature(body, id, timestamp, header, SECRET, NOW)).toBe(false);
  });

  it("rejects an expired timestamp even with a valid signature", () => {
    const old = String(NOW - 12 * 60 * 60 - 1);
    expect(verifyEtsySignature(body, id, old, sign(body, id, old), SECRET, NOW)).toBe(false);
  });

  it("rejects a non-numeric timestamp and malformed headers", () => {
    expect(verifyEtsySignature(body, id, "soon", sign(body, id, timestamp), SECRET, NOW)).toBe(false);
    expect(verifyEtsySignature(body, id, timestamp, "garbage", SECRET, NOW)).toBe(false);
    expect(verifyEtsySignature(body, id, timestamp, "", SECRET, NOW)).toBe(false);
  });
});
