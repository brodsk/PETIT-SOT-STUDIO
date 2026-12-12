import { describe, expect, it } from "vitest";
import { safeJsonLd } from "../lib/json-ld";

describe("safeJsonLd", () => {
  it("escapes </script> so a title cannot close the script tag", () => {
    const out = safeJsonLd({ name: 'Evil </script><script>alert(1)</script>' });
    expect(out).not.toContain("</script>");
    expect(out).not.toContain("<");
    expect(out).toContain("\\u003c/script\\u003e");
  });

  it("escapes > and &", () => {
    const out = safeJsonLd({ name: "a > b & c" });
    expect(out).toBe('{"name":"a \\u003e b \\u0026 c"}');
  });

  it("stays valid JSON that round-trips to the original value", () => {
    const value = { name: "</script> & <b>", price: 100, nested: { ok: true } };
    expect(JSON.parse(safeJsonLd(value))).toEqual(value);
  });

  it("leaves ordinary content untouched", () => {
    expect(safeJsonLd({ name: "Meadow", year: 2025 })).toBe('{"name":"Meadow","year":2025}');
  });
});
