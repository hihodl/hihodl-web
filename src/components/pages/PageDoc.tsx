import type { ReactNode } from "react";

import { luminance } from "@/lib/trip-page/tint";
import { PAGE_DEFAULT_ACCENT, type PageCover, type PageMood, type PageSection, type PageView } from "@/lib/pages/types";

import { BlockView } from "./blocks";
import { Build } from "./Build";
import { MOTION_ON, PAGE_CSS } from "./style";

const HEX = /^#[0-9a-f]{6}$/i;
const MOODS: readonly PageMood[] = ["calm", "bold", "editorial"];
const hexOr = (c: unknown, or: string) => (typeof c === "string" && HEX.test(c) ? c : or);
const rgb = (hex: string): [number, number, number] => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
/** Dark ink on a light accent, white on a deep one. */
const onAccent = (hex: string) => (luminance(rgb(hex)) > 0.36 ? "#0A1929" : "#FFFFFF");

/** The ground colour a page's frame takes its tone from. */
export function tintOf(page: Pick<PageView, "theme">): string | null {
  const c = page.theme?.cover;
  if (c?.type === "photo") return hexOr(c.tint, "") || null;
  if (c?.type === "field") return hexOr(c.colors?.[0], "") || null;
  return hexOr(page.theme?.accent, "") || null;
}

/**
 * A whole page: its cover, then its sections, each a small caps label, a
 * plain sentence for a heading and its blocks. The look comes from the
 * page's theme: the mood sets the type scale and rhythm, the accent colours
 * it, the cover opens it. `meta`: the line under the title (when the numbers
 * were read). `foot`: what comes after the last section.
 */
export function PageDoc({ page, meta, foot, anchor }: { page: PageView; meta?: ReactNode; foot?: ReactNode; anchor?: string }) {
  const mood: PageMood = MOODS.includes(page.theme?.mood) ? page.theme.mood : "calm";
  const accent = hexOr(page.theme?.accent, PAGE_DEFAULT_ACCENT);
  const sections = (Array.isArray(page.sections) ? page.sections : []).filter((s) => s && Array.isArray(s.blocks));
  return (
    <article
      id={anchor}
      lang={page.locale || undefined}
      data-mood={mood}
      suppressHydrationWarning
      className="pg relative mx-auto w-full max-w-[880px] scroll-mt-6"
      style={{ ["--pg-accent" as string]: accent, ["--pg-on-accent" as string]: onAccent(accent) }}
    >
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <script dangerouslySetInnerHTML={{ __html: MOTION_ON }} />
      <Build />
      <Cover page={page} mood={mood} accent={accent} meta={meta} />
      <div className={`pg-sections ${mood === "editorial" ? "mt-16 sm:mt-24" : mood === "bold" ? "mt-10 sm:mt-14" : "mt-14 sm:mt-20"}`}>
        {sections.map((s, i) => (
          <Section key={s.id || i} section={s} index={i} mood={mood} />
        ))}
      </div>
      {foot}
    </article>
  );
}

function Section({ section, index, mood }: { section: PageSection; index: number; mood: PageMood }) {
  const blocks = section.blocks.map((b, i) => <BlockView key={i} block={b} mood={mood} />);
  return (
    <section id={section.id ? `s-${section.id}` : undefined} className={mood === "editorial" ? "border-t border-[var(--line)] pt-5" : ""}>
      <header data-build className={mood === "bold" ? "mb-6" : mood === "editorial" ? "mb-10 sm:mb-12" : "mb-8"}>
        {section.label ? <Label text={section.label} index={index} mood={mood} /> : null}
        {section.heading ? (
          <h2 dir="auto" className={`pg-h2 ${mood === "editorial" ? "mt-5 max-w-[16ch]" : mood === "bold" ? "mt-4 max-w-[14ch]" : "mt-3 max-w-[20ch]"}`}>
            {section.heading}
          </h2>
        ) : null}
      </header>
      <div className="pg-blocks">{blocks}</div>
    </section>
  );
}

function Label({ text, index, mood }: { text: string; index: number; mood: PageMood }) {
  if (mood === "bold") {
    return (
      <p dir="auto" className="pg-label inline-flex h-[26px] items-center rounded-[8px] bg-[var(--pg-accent)] px-2.5 text-[color:var(--pg-on-accent)]">
        {text}
      </p>
    );
  }
  if (mood === "editorial") {
    return (
      <p dir="auto" className="pg-label flex items-center gap-3 text-[color:var(--sub)]">
        <span className="pg-tab text-[color:var(--ink)]">{String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden className="h-px w-8 bg-[var(--chip-line)]" />
        {text}
      </p>
    );
  }
  return (
    <p dir="auto" className="pg-label flex items-center gap-2 text-[color:var(--sub)]">
      <span aria-hidden className="pg-mark h-2 w-2 rounded-full bg-[var(--pg-accent)]" />
      {text}
    </p>
  );
}

/** "My money · November": the dot stays at the end of a line, never starts one. */
const keepDot = (title: string) => title.replace(/ · /g, "\u00a0· ");

// ── the cover ───────────────────────────────────────────────────────────────

function Field({ cover, accent }: { cover: PageCover | undefined; accent: string }) {
  if (cover?.type === "photo" && typeof cover.url === "string" && /^https:\/\//.test(cover.url)) {
    const tint = hexOr(cover.tint, accent);
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element -- a photo from any host the server allows. */}
        <img src={cover.url} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 mix-blend-multiply" style={{ background: tint, opacity: 0.55 }} />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,14,24,0)_30%,rgba(6,14,24,.78)_100%)]" />
      </>
    );
  }
  const [a, b] = cover?.type === "field" && Array.isArray(cover.colors) ? [hexOr(cover.colors[0], accent), hexOr(cover.colors[1], "#1E293B")] : [accent, "#1E293B"];
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 85% at 0% 0%, ${a} 0%, transparent 62%), radial-gradient(110% 95% at 100% 100%, ${b} 0%, transparent 68%), radial-gradient(70% 60% at 85% 10%, ${b}99 0%, transparent 70%), linear-gradient(155deg, ${a} 0%, #0B1622 100%)`,
        }}
      />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,14,24,0)_35%,rgba(6,14,24,.62)_100%)]" />
    </>
  );
}

function Cover({ page, mood, accent, meta }: { page: PageView; mood: PageMood; accent: string; meta?: ReactNode }) {
  const sub = page.subtitle ? (
    <p dir="auto" className={`text-[16px] font-bold ${mood === "editorial" ? "pg-serif text-[21px] !font-light" : ""}`}>
      {page.subtitle}
    </p>
  ) : null;
  if (mood === "editorial") {
    return (
      <header className="pt-4">
        <div data-build>
          {sub ? <div className="text-[color:var(--sub)]">{sub}</div> : null}
          <h1 dir="auto" className="pg-h1 mt-3 max-w-[14ch]">
            {keepDot(page.title)}
          </h1>
          {meta ? <div className="mt-5 text-[12.5px] text-[color:var(--dim)]">{meta}</div> : null}
        </div>
        <div data-build className="relative mt-8 aspect-[16/7] w-full overflow-hidden sm:mt-10">
          <Field cover={page.theme?.cover} accent={accent} />
        </div>
      </header>
    );
  }
  const bold = mood === "bold";
  return (
    <header data-build className={`relative flex flex-col justify-end overflow-hidden text-white ${bold ? "min-h-[440px] rounded-[34px] p-5 sm:min-h-[520px] sm:p-9" : "min-h-[340px] rounded-[28px] p-5 sm:min-h-[400px] sm:p-8"}`}>
      <Field cover={page.theme?.cover} accent={accent} />
      <div className="relative">
        {sub ? <div className="text-white/80">{sub}</div> : null}
        <h1 dir="auto" className={`pg-h1 mt-2 ${bold ? "max-w-[11ch]" : "max-w-[16ch]"}`}>
          {keepDot(page.title)}
        </h1>
        {meta ? <div className="mt-4 text-[12.5px] font-semibold text-white/70">{meta}</div> : null}
      </div>
    </header>
  );
}
