import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_USDZ_BYTES = 4 * 1024 * 1024;
const BUCKET = "ar-models";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const recentRequests = new Map<string, number[]>();

// Process-local limiter: on serverless each instance counts separately, so
// this only blunts bursts from one IP rather than enforcing a hard quota.
function allowRequest(ip: string, now = Date.now()) {
  const recent = (recentRequests.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    recentRequests.set(ip, recent);
    return false;
  }
  recent.push(now);
  recentRequests.set(ip, recent);
  if (recentRequests.size > 1000) {
    for (const [key, times] of recentRequests) {
      if (!times.some((time) => now - time < WINDOW_MS)) recentRequests.delete(key);
    }
  }
  return true;
}

function clientIp(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim()
    || request.headers.get("x-real-ip")
    || "unknown";
}

export async function POST(request: NextRequest) {
  if (!allowRequest(clientIp(request))) {
    return NextResponse.json({ error: "Too many AR model uploads. Please try again later." }, { status: 429 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    console.error("AR storage is not configured: missing Supabase server environment variables.");
    return NextResponse.json({ error: "AR storage is not configured." }, { status: 503 });
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim();
  if (contentType !== "model/vnd.usdz+zip" && contentType !== "application/octet-stream") {
    return NextResponse.json({ error: "Expected a USDZ model." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_USDZ_BYTES) {
    return NextResponse.json({ error: "USDZ model is too large (4 MB limit)." }, { status: 413 });
  }

  const bytes = await request.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > MAX_USDZ_BYTES) {
    return NextResponse.json({ error: "USDZ model is empty or exceeds 4 MB." }, { status: 413 });
  }

  // USDZ is a ZIP archive; do not trust the declared content type.
  const header = new Uint8Array(bytes.slice(0, 4));
  if (header[0] !== 0x50 || header[1] !== 0x4b || header[2] !== 0x03 || header[3] !== 0x04) {
    return NextResponse.json({ error: "Expected a USDZ model." }, { status: 415 });
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const path = `${crypto.randomUUID()}.usdz`;
  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, bytes, {
      contentType: "model/vnd.usdz+zip",
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadError) {
    console.error("USDZ storage upload failed:", uploadError.message);
    return NextResponse.json(
      { error: "Could not store the AR model." },
      { status: 502 },
    );
  }

  const url = new URL(`/api/ar-usdz/${path}`, request.url).toString();
  return NextResponse.json({ url });
}
