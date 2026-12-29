import { groundCss } from "@/lib/pages/grounds";
import type { ChatBlock, PageView } from "@/lib/pages/types";

/**
 * A shared conversation as the picture a link shows in WhatsApp, Messages or
 * X (Alex, 29-Dec-2026): the question and how the answer starts, on the colour
 * it was sent with, and HOLD small under it. As the app's preview shows it.
 *
 * Satori renders this: flex only, inline styles, our own font. The words
 * are the page's, already cleaned by the server.
 */
export const CARD_W = 1200;
export const CARD_H = 630;

const INKS = {
  hold: { ink: "#FFFFFF", mine: "#FFFFFF", onMine: "#0A1929", hers: "rgba(13,24,32,0.55)", line: "rgba(255,255,255,0.18)" },
  dark: { ink: "#F5F5F7", mine: "#F5F5F7", onMine: "#1D1D1F", hers: "#2C2C2E", line: "rgba(255,255,255,0.10)" },
  light: { ink: "#1D1D1F", mine: "#1D1D1F", onMine: "#F5F5F7", hers: "#FFFFFF", line: "rgba(0,0,0,0.08)" },
} as const;
const FLAT = { dark: "#1D1D1F", light: "#F5F5F7" } as const;

/**
 * What our own font (assets/fonts, Inter) writes. Satori would ask Google for
 * any other letter, with the words in the address, so nothing else is ever
 * given to it: signs are dropped, and words in another script are not drawn.
 */
const NOT_OURS = /[^\n\u0020-\u007E\u00A1-\u00AC\u00AE-\u0148\u014A-\u017F\u1EA0-\u1EF9\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03CE\u0400-\u045F\u2010-\u2015\u2018-\u201E\u2022\u2026\u20AC\u2192\u2605]/gu;
const LETTER = /\p{L}/u;
/** The words in our font, or null when some of them are in a script it does not have. */
export function drawable(raw: string): string | null {
  let lost = false;
  const s = raw
    .normalize("NFC")
    .replace(/[\u00A0\u2000-\u200A\u202F]/g, " ")
    .replace(/\u2212/g, "-")
    .replace(NOT_OURS, (c) => ((lost ||= LETTER.test(c)), ""));
  return lost ? null : s.replace(/[^\S\n]+/g, " ");
}

const cut = (s: string, max: number) => {
  const one = s.trim();
  if (one.length <= max) return one;
  const part = one.slice(0, max - 1);
  const space = part.lastIndexOf(" ");
  return `${(space > max / 2 ? part.slice(0, space) : part).replace(/[\s.,;:·]+$/, "")}…`;
};

export const chatOf = (page: PageView): ChatBlock | null => {
  for (const s of page.sections) for (const b of s.blocks ?? []) if (b?.type === "chat" && Array.isArray(b.messages)) return b;
  return null;
};

/** What of it fits: the first question, and the answer to it. */
export function cardWords(chat: ChatBlock): { asked: string | null; said: string | null } {
  const words = chat.messages.slice(0, 12).map((m) => ({ me: m.me, text: drawable(m.text) }));
  const messages = words.flatMap((m) => (m.text?.trim() ? [{ me: m.me, text: m.text }] : []));
  if (words.some((m) => m.text === null)) return { asked: null, said: null };
  const first = messages.findIndex((m) => m.me);
  const asked = first >= 0 ? cut(messages[first].text.replace(/\s+/g, " "), 64) : null;
  const after = messages.slice(first + 1);
  const end = after.findIndex((m) => m.me);
  const lines = (end < 0 ? after : after.slice(0, end)).flatMap((m) => m.text.split("\n")).map((l) => l.trim()).filter(Boolean);
  const said = lines.slice(0, 3).map((l) => cut(l, 39)).join("\n") || null;
  return { asked, said: lines.length === 1 ? cut(lines[0], 112) : said };
}

/** The wordmark (site/Wordmark.tsx), with sizes Satori can read. */
function Hold({ color, height }: { color: string; height: number }) {
  return (
    <svg width={(height * 339) / 82} height={height} viewBox="0 0 339 82" fill={color}>
      <path fillRule="evenodd" d="M0,1H18V33.5H55V1H73V81H55V48.5H18V81H0Z M88,41a43.5,41 0 1,0 87,0a43.5,41 0 1,0 -87,0Z M106,41a25.5,26 0 1,0 51,0a25.5,26 0 1,0 -51,0Z M189,1H207V66H248V81H189Z M259,1H299A39.5,40 0 0,1 299,81H259Z M277,16H300.5A21,25 0 0,1 300.5,66H277Z" />
    </svg>
  );
}

export function ChatCard({ page }: { page: PageView }) {
  const look = page.theme?.look ?? "hold";
  const c = INKS[look] ?? INKS.hold;
  const chat = chatOf(page);
  const { asked, said } = chat ? cardWords(chat) : { asked: null, said: null };
  const bubble = { display: "flex", borderRadius: 40, padding: "24px 34px", fontSize: 42, lineHeight: 1.32, whiteSpace: "pre-wrap" as const };
  const ground = look === "hold" ? { backgroundImage: groundCss(page.theme?.ground) } : { backgroundColor: FLAT[look] };
  if (!asked && !said) {
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", ...ground }}>
        <Hold color={c.ink} height={92} />
      </div>
    );
  }
  return (
    <div style={{ width: "100%", height: "100%", fontFamily: "Inter", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px 60px 44px", ...ground }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {asked ? (
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ ...bubble, maxWidth: 860, backgroundColor: c.mine, color: c.onMine }}>{asked}</div>
          </div>
        ) : null}
        {said ? (
          <div style={{ display: "flex", marginTop: asked ? 26 : 0 }}>
            <div style={{ ...bubble, maxWidth: 1000, backgroundColor: c.hers, color: c.ink, border: `1px solid ${c.line}` }}>{said}</div>
          </div>
        ) : null}
      </div>
      <div style={{ display: "flex" }}>
        <Hold color={c.ink} height={42} />
      </div>
    </div>
  );
}
