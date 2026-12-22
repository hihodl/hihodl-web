// Server-only by construction: no "use client" file imports this module.
import { API_BASE } from "@/lib/ad-space/config";
import { upstreamHeaders } from "@/lib/ad-space/server";

import type { PageView, PublicPage } from "./types";

/**
 * Reading a shared page on the server, for hihodl.xyz/@<handle>/<name>
 * (rewritten to /pages/<handle>/<name>). The backend draws it from live data
 * on every read (hihodl-backend api/pages-public.router.ts) and says nothing
 * at all of a page kept for people on HOLD. Never cached. Every read carries
 * the visitor's address, so the backend limits the visitor.
 */

/**
 * Loose sanity checks only, so nothing odd is sent on: a handle is
 * `[a-z0-9_]`, a name `[a-z0-9-]` ("informe-noviembre-x7k2pq", "boda"). The
 * API's 404 decides the rest.
 */
export const PAGE_HANDLE_RE = /^[a-z0-9_]{1,40}$/;
export const PAGE_NAME_RE = /^[a-z0-9-]{2,64}$/;

export type PageLookup = { kind: "found"; page: PageView } | { kind: "hold_only" } | { kind: "missing" } | { kind: "unreachable" };

const isPage = (p: unknown): p is PageView => {
  const v = p as PageView | null;
  return !!v && typeof v === "object" && typeof v.title === "string" && Array.isArray(v.sections) && !!v.theme && typeof v.theme === "object";
};

export async function getSharedPage(handle: string, name: string, from: Headers | null): Promise<PageLookup> {
  if (!PAGE_HANDLE_RE.test(handle) || !PAGE_NAME_RE.test(name)) return { kind: "missing" };
  try {
    const res = await fetch(`${API_BASE}/pages-public/${encodeURIComponent(handle)}/${encodeURIComponent(name)}`, {
      headers: upstreamHeaders(from),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (res.status === 404 || res.status === 400) return { kind: "missing" };
    if (!res.ok) return { kind: "unreachable" };
    const data = ((await res.json()) as { data?: Partial<PublicPage> })?.data;
    if (data?.access === "link" && isPage(data.page)) return { kind: "found", page: data.page };
    return data?.access === "hold" ? { kind: "hold_only" } : { kind: "unreachable" };
  } catch {
    return { kind: "unreachable" };
  }
}
