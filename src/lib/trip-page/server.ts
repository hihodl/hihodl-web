// Server-only by construction: no "use client" file imports this module.
import { API_BASE } from "@/lib/ad-space/config";
import { upstreamHeaders } from "@/lib/ad-space/server";

import type { SharedTrip } from "./view";

/**
 * Reading a trip somebody shared, on the server, for /t/<token>. The backend
 * gives only what the page shows (hihodl-backend trips/trip-page/trip-page.ts,
 * publicTripOf) and nothing at all of a trip kept for people on HOLD. Never
 * cached. Every read carries the visitor's address, so the backend limits the
 * visitor and not our server.
 */

/** 32 random bytes, base64url: 43 characters. Anything else names no trip. */
export const TRIP_PAGE_TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;

export type TripLookup = { kind: "found"; trip: SharedTrip } | { kind: "hold_only" } | { kind: "missing" } | { kind: "unreachable" };

export async function getSharedTrip(token: string, from: Headers | null): Promise<TripLookup> {
  if (!TRIP_PAGE_TOKEN_RE.test(token)) return { kind: "missing" };
  try {
    const res = await fetch(`${API_BASE}/trip-pages/${encodeURIComponent(token)}`, {
      headers: upstreamHeaders(from),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (res.status === 404 || res.status === 400) return { kind: "missing" };
    if (!res.ok) return { kind: "unreachable" };
    const data = ((await res.json()) as { data?: { access?: string; trip?: SharedTrip | null } })?.data;
    if (data?.trip && Array.isArray(data.trip.items)) return { kind: "found", trip: data.trip };
    return data?.access === "hold" ? { kind: "hold_only" } : { kind: "unreachable" };
  } catch {
    return { kind: "unreachable" };
  }
}
