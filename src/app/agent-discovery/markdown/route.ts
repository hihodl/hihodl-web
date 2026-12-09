import { NextResponse, type NextRequest } from "next/server";

import { estimateTokens, fetchPage, htmlToMarkdown, markdownDocument } from "@/lib/agents/markdown";

/**
 * A page as Markdown. middleware.ts rewrites a website request that asks for
 * `Accept: text/markdown` here, with the page it asked for in `?path=`.
 * Browsers never ask for Markdown, so HTML stays the default for people.
 */
export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path") || "/";
  if (!path.startsWith("/") || path.startsWith("//")) return new NextResponse("Bad path", { status: 400 });

  const page = await fetchPage(req.nextUrl.origin, path);
  if (!page) return new NextResponse("# Not found\n", { status: 404, headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } });

  const doc = markdownDocument(htmlToMarkdown(page.html, page.url), page.url);
  return new NextResponse(doc, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "x-markdown-tokens": String(estimateTokens(doc)),
      "Content-Signal": "search=yes, ai-input=yes, ai-train=yes",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
