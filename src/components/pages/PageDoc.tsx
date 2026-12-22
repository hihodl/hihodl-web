import type { ReactNode } from "react";

import type { PageMood, PageSection, PageView } from "@/lib/pages/types";

import { BlockView } from "./blocks";
import { Build } from "./Build";
import { MOTION_ON, PAGE_CSS } from "./style";

const MOODS: readonly PageMood[] = ["calm", "bold", "editorial"];

/**
 * A whole page: its cover, then its sections, each a small caps label, a
 * plain sentence for a heading and its blocks. The look comes from the
 * page's theme: the mood sets the type scale and rhythm, the tonal palette
 * colours the marks by rank (style.ts), and the cover is glass over
 * the page's ground, never a colour or a photo of its own (Alex, 22-Dec-2026).
 * `meta`: the line under the title (when the numbers were read). `foot`: what
 * comes after the last section. `path`: where the page is ("/@ana/boda"), so
 * a hotel on it opens its own sheet; without it (the gallery) it opens nothing.
 */

export function PageDoc({ page, meta, foot, anchor, path }: { page: PageView; meta?: ReactNode; foot?: ReactNode; anchor?: string; path?: string }) {
  const mood: PageMood = MOODS.includes(page.theme?.mood) ? page.theme.mood : "calm";
  const sections = (Array.isArray(page.sections) ? page.sections : []).filter((s) => s && Array.isArray(s.blocks));
  return (
    <article
      id={anchor}
      lang={page.locale || undefined}
      data-mood={mood}
      suppressHydrationWarning
      className="pg relative mx-auto w-full max-w-[880px] scroll-mt-6"
    >
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <script dangerouslySetInnerHTML={{ __html: MOTION_ON }} />
      <Build />
      <Cover page={page} mood={mood} meta={meta} />
      <div className={`pg-sections ${mood === "editorial" ? "mt-16 sm:mt-24" : mood === "bold" ? "mt-10 sm:mt-14" : "mt-14 sm:mt-20"}`}>
        {sections.map((s, i) => (
          <Section key={s.id || i} section={s} index={i} mood={mood} path={path} />
        ))}
      </div>
      {foot}
    </article>
  );
}

function Section({ section, index, mood, path }: { section: PageSection; index: number; mood: PageMood; path?: string }) {
  const blocks = section.blocks.map((b, i) => <BlockView key={i} block={b} mood={mood} path={path} />);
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

function Cover({ page, mood, meta }: { page: PageView; mood: PageMood; meta?: ReactNode }) {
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
        <div data-build aria-hidden className="mt-8 h-px w-full bg-[var(--ink)] sm:mt-10" />
      </header>
    );
  }
  const bold = mood === "bold";
  return (
    <header
      data-build
      className={`relative flex flex-col justify-end overflow-hidden border border-[var(--line)] bg-[var(--card)] backdrop-blur-xl ${bold ? "min-h-[360px] rounded-[34px] p-5 sm:min-h-[440px] sm:p-9" : "min-h-[260px] rounded-[28px] p-5 sm:min-h-[320px] sm:p-8"}`}
    >
      <div className="relative">
        {sub ? <div className="text-[color:var(--sub)]">{sub}</div> : null}
        <h1 dir="auto" className={`pg-h1 mt-2 ${bold ? "max-w-[11ch]" : "max-w-[16ch]"}`}>
          {keepDot(page.title)}
        </h1>
        {meta ? <div className="mt-4 text-[12.5px] font-semibold text-[color:var(--dim)]">{meta}</div> : null}
      </div>
    </header>
  );
}
