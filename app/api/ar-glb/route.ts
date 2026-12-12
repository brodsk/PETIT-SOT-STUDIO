import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_GLB_BYTES = 8 * 1024 * 1024;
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
  if (contentType !== "model/gltf-binary" && contentType !== "application/octet-stream") {
    return NextResponse.json({ error: "Expected a binary GLB model." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_GLB_BYTES) {
    return NextResponse.json({ error: "GLB model exceeds the 8 MB limit." }, { status: 413 });
  }

  const bytes = await request.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > MAX_GLB_BYTES) {
    return NextResponse.json({ error: "GLB model is empty or exceeds 8 MB." }, { status: 413 });
  }

  // GLB files start with the "glTF" magic; do not trust the declared type.
  const header = new Uint8Array(bytes.slice(0, 4));
  if (bytes.byteLength < 12 || header[0] !== 0x67 || header[1] !== 0x6c || header[2] !== 0x54 || header[3] !== 0x46) {
    return NextResponse.json({ error: "Expected a binary GLB model." }, { status: 415 });
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const path = `${crypto.randomUUID()}.glb`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, bytes, {
    contentType: "model/gltf-binary",
    cacheControl: "31536000",
    upsert: false,
  });

  if (error) {
    console.error("GLB storage upload failed:", error.message);
    return NextResponse.json(
      { error: "Could not store the AR model." },
      { status: 502 },
    );
  }

  return NextResponse.json({ url: new URL(`/api/ar-glb/${path}`, request.url).toString() });
}
