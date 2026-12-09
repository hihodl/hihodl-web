/**
 * Markdown for agents: our own HTML, read back as Markdown.
 *
 * An agent that sends `Accept: text/markdown` gets the page's words without the
 * markup, scripts and styles, which is most of what it pays tokens for.
 * Cloudflare does this at the edge too ("Markdown for Agents"), but only on Pro
 * plans and up; this keeps it working on any plan, and agrees with the
 * Cloudflare format (front matter, text/markdown, Vary: Accept).
 *
 * The converter is deliberately small: our pages are server rendered marketing
 * and docs pages we write ourselves, not arbitrary HTML. Headings, paragraphs,
 * lists, links, emphasis, code and tables survive; everything else becomes text.
 */
import { SEARCH_ENDPOINT, SEARCH_INSTRUCTIONS, SITE } from "./discovery";

/** Sent on our own fetch so middleware does not rewrite it back to Markdown. */
export const RENDER_HEADER = "x-hold-markdown-render";

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–", hellip: "…", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", middot: "·", copy: "©", euro: "€" };

function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function attr(tag: string, name: string): string | null {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return m ? decode(m[2] ?? m[3] ?? "") : null;
}

function meta(html: string, key: string): string | null {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    if ((attr(tag, "name") ?? attr(tag, "property")) === key) return attr(tag, "content");
  }
  return null;
}

function absolute(href: string, base: string): string {
  try {
    return new URL(href, base).toString();
  } catch {
    return href;
  }
}

const inlineText = (s: string) => decode(s.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

export type PageMarkdown = { title: string; description: string; markdown: string };

export function htmlToMarkdown(html: string, url: string): PageMarkdown {
  const title = inlineText(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "") || "HOLD";
  const description = meta(html, "description") ?? "";

  let body = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html;

  // Not content: code, chrome and anything only a browser can use.
  body = body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript|svg|template|iframe|canvas|video|audio|form|button|select|nav|footer)\b[\s\S]*?<\/\1>/gi, "");

  body = body
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_m, c: string) => `\n\n\`\`\`\n${decode(c.replace(/<[^>]+>/g, "")).trim()}\n\`\`\`\n\n`)
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_m, c: string) => `\`${inlineText(c)}\``)
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, n: string, c: string) => `\n\n${"#".repeat(Number(n))} ${inlineText(c)}\n\n`)
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_m, a: string, c: string) => {
      const text = inlineText(c);
      const href = attr(` ${a}`, "href");
      if (!text) return "";
      if (!href || href.startsWith("#") || href.startsWith("javascript:")) return text;
      return `[${text}](${absolute(href, url)})`;
    })
    .replace(/<img\b[^>]*>/gi, (tag) => {
      const alt = attr(tag, "alt");
      return alt ? ` ${alt} ` : "";
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, c: string) => {
      const t = inlineText(c);
      return t ? `**${t}**` : "";
    })
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, c: string) => {
      const t = inlineText(c);
      return t ? `*${t}*` : "";
    })
    .replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_m, row: string) => {
      const cells = [...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) => inlineText(c[1]).replace(/\|/g, "\\|"));
      return cells.length ? `\n| ${cells.join(" | ")} |` : "";
    })
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|section|article|header|ul|ol|table|blockquote|dl|dd|dt)>/gi, "\n\n")
    .replace(/<[^>]+>/g, " ");

  const markdown = decode(body)
    .split("\n")
    .map((l) => l.replace(/[ \t ]+/g, " ").trim())
    .join("\n")
    .replace(/^- \s*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return { title, description, markdown };
}

function yamlString(s: string): string {
  return JSON.stringify(s);
}

/** The Markdown document an agent receives, with the same front matter Cloudflare writes. */
export function markdownDocument(page: PageMarkdown, url: string): string {
  const front = [
    "---",
    `title: ${yamlString(page.title)}`,
    page.description ? `description: ${yamlString(page.description)}` : null,
    `url: ${yamlString(url)}`,
    "agent:",
    `  endpoint: ${yamlString(SEARCH_ENDPOINT)}`,
    `  method: "GET"`,
    `  instructions: ${yamlString(SEARCH_INSTRUCTIONS)}`,
    `  documentation: ${yamlString(`${SITE}/agents`)}`,
    "---",
  ]
    .filter(Boolean)
    .join("\n");
  const heading = page.markdown.startsWith("# ") ? "" : `# ${page.title}\n\n`;
  return `${front}\n\n${heading}${page.markdown}\n`;
}

/** Roughly what the document costs an agent, for the x-markdown-tokens header. */
export const estimateTokens = (s: string) => Math.ceil(s.length / 4);

/** Our own page as HTML, cached for an hour. Null when it is not a 200 HTML page. */
export async function fetchPage(origin: string, path: string): Promise<{ html: string; url: string } | null> {
  const url = new URL(path, origin);
  if (url.origin !== new URL(origin).origin) return null;
  try {
    const res = await fetch(url, {
      headers: { Accept: "text/html", [RENDER_HEADER]: "1" },
      next: { revalidate: 3600 },
    });
    if (!res.ok || !(res.headers.get("content-type") ?? "").includes("text/html")) return null;
    return { html: await res.text(), url: `${SITE}${url.pathname}${url.search}` };
  } catch {
    return null;
  }
}
