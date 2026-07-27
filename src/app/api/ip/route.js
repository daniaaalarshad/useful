import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function firstForwardedIp(value) {
  if (!value) return null;
  const first = value.split(",")[0]?.trim();
  return first || null;
}

function normalizeIp(ip) {
  if (ip.startsWith("::ffff:")) {
    return ip.slice("::ffff:".length);
  }
  return ip;
}

export async function GET(request) {
  const headers = request.headers;

  const ip =
    firstForwardedIp(headers.get("x-forwarded-for")) ??
    headers.get("x-real-ip") ??
    headers.get("cf-connecting-ip") ??
    "unknown";

  return NextResponse.json({
    ip: normalizeIp(ip),
    checkedAt: new Date().toISOString(),
  });
}
