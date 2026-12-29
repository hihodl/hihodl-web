import { readFile } from "fs/promises";
import { join } from "path";

import { ImageResponse } from "next/og";

import { CARD_H, CARD_W, ChatCard, chatOf } from "@/components/pages/ChatCard";
import { GALLERY_PAGES } from "@/lib/pages/sample";
import { getSharedPage, type PageLookup } from "@/lib/pages/server";
import type { PageView } from "@/lib/pages/types";

/**
 * The picture of a shared conversation's link: /api/og/p/<handle>/<name>.
 * Read as the page is, on every request and never kept here, so a stopped link
 * has none. Any other page is a 404: its card says its title and no number.
 */
export const dynamic = "force-dynamic";

let read: Promise<Buffer> | null = null;
const font = () => (read ??= readFile(join(process.cwd(), "assets/fonts/Inter-SemiBold.ttf")));

const PRIVATE = { "Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow, noarchive" };

/** /api/og/p/sample/dark, to look at it. Never on the live site. */
function sample(look: string): PageLookup {
  const page = GALLERY_PAGES.find((g) => g.id === "chat")?.page;
  if (!page) return { kind: "missing" };
  const theme: PageView["theme"] = look === "dark" || look === "light" ? { ...page.theme, look } : { ...page.theme, ground: { kind: "gradient", id: look } };
  return { kind: "found", page: { ...page, theme }, canUse: false };
}

export async function GET(req: Request, props: { params: Promise<{ handle: string; name: string }> }) {
  const { handle, name } = await props.params;
  const found = handle === "sample" && process.env.VERCEL_ENV !== "production" ? sample(name) : await getSharedPage(handle, name, req.headers);
  if (found.kind !== "found" || !chatOf(found.page)) return new Response("Not found", { status: found.kind === "unreachable" ? 503 : 404, headers: PRIVATE });
  return new ImageResponse(<ChatCard page={found.page} />, { width: CARD_W, height: CARD_H, headers: PRIVATE, fonts: [{ name: "Inter", data: await font(), weight: 600, style: "normal" }] });
}
