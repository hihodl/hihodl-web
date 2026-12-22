import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { API_BASE } from "@/lib/ad-space/config";
import { upstreamHeaders } from "@/lib/ad-space/server";
import { TRIP_PAGE_TOKEN_RE } from "@/lib/trip-page/server";

/**
 * POST /t/<token>/vote: the page's vote, sent on to the backend with the
 * visitor's address, so the backend limits the visitor and not our server.
 * The body is passed as it came; the backend checks every field.
 */
export const dynamic = "force-dynamic";

export async function POST(req: Request, props: { params: Promise<{ token: string }> }) {
  const params = await props.params;
  if (!TRIP_PAGE_TOKEN_RE.test(params.token)) return NextResponse.json({ error: "not_found" }, { status: 404 });
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_input" }, { status: 400 });
  }
  try {
    const res = await fetch(`${API_BASE}/trip-pages/${encodeURIComponent(params.token)}/votes`, {
      method: "POST",
      headers: upstreamHeaders(await headers(), { "content-type": "application/json" }),
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    const data = (await res.json().catch(() => null)) as { data?: { votes?: unknown }; error?: { message?: string } } | null;
    return NextResponse.json(res.ok ? { votes: data?.data?.votes ?? null } : { error: data?.error?.message ?? "failed" }, { status: res.status, headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } });
  } catch {
    return NextResponse.json({ error: "unreachable" }, { status: 502 });
  }
}
