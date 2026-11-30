// Server-only by construction: no "use client" file imports this module.
import { API_BASE } from "@/lib/ad-space/config";
import { upstreamHeaders } from "@/lib/ad-space/server";

/**
 * "Share my flight" (30-Nov-2026): reading a shared flight on the server for
 * /f/<token>. The backend gives only what the page shows
 * (hihodl-backend flight-day/flight-share.ts, publicFlightOf). Never cached:
 * the page reads again every minute. Every read carries the visitor's address
 * so the backend limits the visitor, not our server.
 */

/** 32 random bytes, base64url: 43 characters. Anything else names no flight. */
export const FLIGHT_SHARE_TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;

export type FlightPhase = "upcoming" | "in_air" | "landed" | "cancelled" | "diverted";

export interface SharedAirport {
  iata: string;
  city: string | null;
  timeZone: string | null;
  terminal: string | null;
  lat: number | null;
  lon: number | null;
}

export interface SharedTimes {
  scheduled: string;
  estimated: string | null;
  minutesLate: number | null;
}

export interface SharedFlight {
  firstName: string | null;
  flightNumber: string | null;
  from: SharedAirport;
  to: SharedAirport & { baggageBelt: string | null };
  departure: SharedTimes;
  arrival: SharedTimes;
  status: string | null;
  phase: FlightPhase;
  position: { lat: number; lon: number; bearing: number; source: "live" | "estimated" } | null;
  durationMin: number | null;
  updatedAt: string | null;
  refreshSeconds: number;
  expiresAt: string;
}

export type FlightLookup = { kind: "found"; flight: SharedFlight } | { kind: "missing" } | { kind: "unreachable" };

export async function getSharedFlight(token: string, from: Headers | null): Promise<FlightLookup> {
  if (!FLIGHT_SHARE_TOKEN_RE.test(token)) return { kind: "missing" };
  try {
    const res = await fetch(`${API_BASE}/flight-shares/${encodeURIComponent(token)}`, {
      headers: upstreamHeaders(from),
      cache: "no-store",
      signal: AbortSignal.timeout(6_000),
    });
    if (res.status === 404 || res.status === 400) return { kind: "missing" };
    if (!res.ok) return { kind: "unreachable" };
    const body = (await res.json()) as { data?: { flight?: SharedFlight } };
    const flight = body?.data?.flight;
    return flight && flight.from && flight.to ? { kind: "found", flight } : { kind: "unreachable" };
  } catch {
    return { kind: "unreachable" };
  }
}
