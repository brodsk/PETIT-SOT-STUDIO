import { describe, expect, it } from "vitest";
import { checkRateLimit, clientIp } from "../lib/rate-limit";

const WINDOW = 10 * 60 * 1000;
let counter = 0;
const freshKey = () => `test:${counter++}`;

describe("checkRateLimit", () => {
  it("allows up to the limit, then blocks", () => {
    const key = freshKey();
    const now = 1_000_000;
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit(key, 5, WINDOW, now + i)).toBe(true);
    }
    expect(checkRateLimit(key, 5, WINDOW, now + 5)).toBe(false);
    expect(checkRateLimit(key, 5, WINDOW, now + 6)).toBe(false);
  });

  it("allows again after the window slides past old requests", () => {
    const key = freshKey();
    const now = 2_000_000;
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit(key, 3, WINDOW, now)).toBe(true);
    }
    expect(checkRateLimit(key, 3, WINDOW, now + WINDOW - 1)).toBe(false);
    expect(checkRateLimit(key, 3, WINDOW, now + WINDOW)).toBe(true);
  });

  it("tracks different keys independently", () => {
    const a = freshKey();
    const b = freshKey();
    const now = 3_000_000;
    expect(checkRateLimit(a, 1, WINDOW, now)).toBe(true);
    expect(checkRateLimit(a, 1, WINDOW, now)).toBe(false);
    expect(checkRateLimit(b, 1, WINDOW, now)).toBe(true);
  });
});

describe("clientIp", () => {
  it("takes the first x-forwarded-for address", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1" },
    });
    expect(clientIp(request)).toBe("203.0.113.7");
  });

  it("falls back to x-real-ip, then unknown", () => {
    expect(clientIp(new Request("https://example.com", { headers: { "x-real-ip": "198.51.100.2" } })))
      .toBe("198.51.100.2");
    expect(clientIp(new Request("https://example.com"))).toBe("unknown");
  });
});
