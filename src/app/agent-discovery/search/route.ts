import { NextResponse, type NextRequest } from "next/server";

import { SITE } from "@/lib/agents/discovery";
import { fetchPage, htmlToMarkdown } from "@/lib/agents/markdown";
import { PAGES } from "@/lib/site-pages";

/**
 * Search for Agents: GET /.well-known/search?q=... (rewritten here by
 * next.config.js) answers with the best pages of the site, as Markdown, so an
 * agent does not have to crawl us to find the fees or the security page.
 *
 * The index is the sitemap's page list, read through the same Markdown
 * converter and cached an hour per page. Scoring is plain word matching,
 * weighted title > description > body: the site has a few dozen pages, so
 * that finds the right one without a search service.
 */

const MAX_RESULTS = 8;
const MAX_QUERY = 200;

type Indexed = { url: string; title: string; description: string; body: string };

async function index(origin: string): Promise<Indexed[]> {
  const pages = await Promise.all(
    PAGES.map(async (p) => {
      const got = await fetchPage(origin, p.path);
      if (!got) return null;
      const md = htmlToMarkdown(got.html, got.url);
      return { url: `${SITE}${p.path === "/" ? "" : p.path}`, title: md.title, description: md.description, body: md.markdown };
    }),
  );
  return pages.filter((p): p is Indexed => p !== null);
}

const words = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").match(/[a-z0-9]{2,}/g) ?? [];

function count(haystack: string, needle: string): number {
  let n = 0;
  for (let i = haystack.indexOf(needle); i !== -1; i = haystack.indexOf(needle, i + needle.length)) n++;
  return n;
}

function snippet(body: string, terms: string[]): string {
  const lower = body.toLowerCase();
  const at = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, at - 120);
  const text = body.slice(start, start + 320).replace(/\s+/g, " ").trim();
  return `${start > 0 ? "…" : ""}${text}${start + 320 < body.length ? "…" : ""}`;
}

async function search(req: NextRequest, q: string) {
  const headers = { "Content-Type": "text/markdown; charset=utf-8", "Access-Control-Allow-Origin": "*", "Accept-Query": "text/plain, application/json", Vary: "Accept" };
  const query = q.trim().slice(0, MAX_QUERY);
  const terms = [...new Set(words(query))];
  if (!terms.length) {
    return new NextResponse(`# Search results for: ${query}\n\nAsk with ?q= and a few words, for example ${SITE}/.well-known/search?q=fees\n`, { status: 400, headers });
  }

  const ranked = (await index(req.nextUrl.origin))
    .map((p) => {
      const title = p.title.toLowerCase();
      const desc = p.description.toLowerCase();
      const body = p.body.toLowerCase();
      let score = 0;
      for (const t of terms) {
        const inBody = count(body, t);
        if (!inBody && !title.includes(t) && !desc.includes(t)) continue;
        score += (title.includes(t) ? 6 : 0) + (desc.includes(t) ? 3 : 0) + Math.min(inBody, 10);
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS);

  const lines = [`# Search results for: ${query}`, ""];
  if (!ranked.length) lines.push(`Nothing on hihodl.xyz matches. Everything we publish is listed in ${SITE}/sitemap.xml and summarised in ${SITE}/llms.txt.`);
  ranked.forEach(({ p, score }, i) => {
    lines.push(`## ${i + 1}. [${p.title}](${p.url})`, "");
    if (p.description) lines.push(p.description, "");
    lines.push(`> ${snippet(p.body, terms)}`, "", `Relevance: ${score}`, "");
  });
  return new NextResponse(lines.join("\n") + "\n", { headers: { ...headers, "Cache-Control": "public, max-age=300" } });
}

export function GET(req: NextRequest) {
  return search(req, req.nextUrl.searchParams.get("q") ?? "");
}

/** The HTTP QUERY method is not routable in Next, so POST carries the same body Cloudflare's QUERY does. */
export async function POST(req: NextRequest) {
  const raw = (await req.text()).slice(0, 2000);
  let q = raw;
  try {
    const json = JSON.parse(raw) as { q?: unknown };
    if (typeof json.q === "string") q = json.q;
  } catch {
    // Plain text body.
  }
  return search(req, q);
}
