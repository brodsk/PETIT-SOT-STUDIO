import { createHash, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "../../../lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TOKEN_HASH = "e82fc9787daf7c07b257a39fd8ee40fa6ccb1bae889846fdde1e95e2fbf7d3ab";
// One-time price raise x3, approved 2026-12-24. Guarded by expected old prices.
const EXPECTED: Record<string, number> = {
  "ebb0d06e-ec3e-44cf-a7d5-1efed8f4964a": 100,
  "0df69d9d-8dcc-43cb-bdeb-79d28cb61162": 250,
  "fdfa469d-6fdb-4076-9ada-527514ca4bdc": 50,
  "fc76134c-2301-4680-b364-732db740c369": 80,
  "97d5f6c3-4b27-428a-be80-2039d01790d6": 100,
  "74819f64-a14f-4622-97ea-5d0c71ca9cfe": 250,
  "c4accd0c-566d-4415-8933-85bf83c9147a": 100,
  "6bcb8106-d960-4237-9e17-c2039bea8953": 80,
  "0fbbab76-0716-4b6d-a759-60033f0f12ed": 45,
};

export async function POST(request: NextRequest) {
  const token = request.headers.get("x-one-time-token") || "";
  const hash = createHash("sha256").update(token).digest();
  const expected = Buffer.from(TOKEN_HASH, "hex");
  if (hash.length !== expected.length || !timingSafeEqual(hash, expected)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const db = createAdminClient();
  const ids = Object.keys(EXPECTED);
  const { data, error } = await db.from("petit_sot_artworks").select("id,slug,status,price_eur").in("id", ids);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const rows = data || [];
  if (rows.length !== ids.length) return NextResponse.json({ error: "row count mismatch", rows }, { status: 409 });
  for (const row of rows) {
    const oldPrice = EXPECTED[row.id];
    const current = Number(row.price_eur);
    if (row.status !== "available") return NextResponse.json({ error: "not available", row }, { status: 409 });
    if (current !== oldPrice && current !== oldPrice * 3) {
      return NextResponse.json({ error: "unexpected price", row, oldPrice }, { status: 409 });
    }
  }
  const updated: unknown[] = [];
  for (const row of rows) {
    const oldPrice = EXPECTED[row.id];
    if (Number(row.price_eur) === oldPrice * 3) { updated.push({ slug: row.slug, price_eur: oldPrice * 3, skipped: true }); continue; }
    const { data: result, error: updateError } = await db
      .from("petit_sot_artworks")
      .update({ price_eur: oldPrice * 3 })
      .eq("id", row.id)
      .eq("status", "available")
      .eq("price_eur", oldPrice)
      .select("id,slug,status,price_eur")
      .single();
    if (updateError) return NextResponse.json({ error: updateError.message, updated }, { status: 500 });
    updated.push(result);
  }
  return NextResponse.json({ ok: true, updated });
}
