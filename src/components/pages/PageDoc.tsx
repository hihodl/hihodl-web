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
 * colours the marks by rank (style.ts), and the cover is a photo the page
 * already shows (page.cover, Alex, 27-Dec-2026) or, without one, glass over the
 * page's ground.
 * `meta`: the line under the title (when the numbers were read). `foot`: what
 * comes after the last section. `path`: where the page is ("/@ana/boda"), so
 * a hotel on it opens its own sheet; without it (the gallery) it opens nothing.
 */

/** Whether the page is a conversation somebody shared. */
export const isChat = (page: PageView) => Array.isArray(page.sections) && page.sections.some((s) => Array.isArray(s?.blocks) && s.blocks.some((b) => b?.type === "chat"));

export function PageDoc({ page, meta, foot, anchor, path }: { page: PageView; meta?: ReactNode; foot?: ReactNode; anchor?: string; path?: string }) {
  const mood: PageMood = MOODS.includes(page.theme?.mood) ? page.theme.mood : "calm";
  const chat = isChat(page);
  const sections = (Array.isArray(page.sections) ? page.sections : [])
    .filter((s) => s && Array.isArray(s.blocks))
    // The photo on top is not shown again below, unless it has words of its own.
    .map((s) => ({ ...s, blocks: s.blocks.filter((b) => !(b.type === "photo" && !b.caption && !!page.cover && b.url === page.cover.url)) }))
    .filter((s) => s.blocks.length || s.heading);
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
      {chat ? (
        <h1 dir="auto" className="mx-auto w-full max-w-[680px] pt-4 text-[26px] font-extrabold leading-[32px] tracking-[-0.5px] sm:text-[32px] sm:leading-[38px]">
          {page.title}
        </h1>
      ) : (
        <Cover page={page} mood={mood} meta={meta} />
      )}
      <div className={`pg-sections ${chat ? "mt-6" : mood === "editorial" ? "mt-16 sm:mt-24" : mood === "bold" ? "mt-10 sm:mt-14" : "mt-14 sm:mt-20"}`}>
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

/** A web address a photo may come from: https only. */
const photoOf = (page: PageView) => (page.cover && /^https:\/\//i.test(page.cover.url) ? page.cover : null);

function CoverPhoto({ cover }: { cover: { url: string; credit: string | null } }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- a photo the page already shows, from its own address */}
      <img src={cover.url} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,24,0.05)_20%,rgba(8,16,24,0.88)_100%)]" />
      {cover.credit ? (
        <p dir="auto" className="absolute end-4 top-3 max-w-[60%] truncate text-[10px] font-semibold text-white/75">
          {cover.credit}
        </p>
      ) : null}
    </>
  );
}

function Cover({ page, mood, meta }: { page: PageView; mood: PageMood; meta?: ReactNode }) {
  const sub = page.subtitle ? (
    <p dir="auto" className={`text-[16px] font-bold ${mood === "editorial" ? "pg-serif text-[21px] !font-light" : ""}`}>
      {page.subtitle}
    </p>
  ) : null;
  const cover = photoOf(page);
  if (mood === "editorial") {
    return (
      <header className="pt-4">
        {cover ? (
          <div data-build className="relative mb-7 aspect-[16/10] w-full overflow-hidden rounded-[24px] sm:mb-9 sm:aspect-[21/9]">
            <CoverPhoto cover={cover} />
          </div>
        ) : null}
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
      className={`relative flex flex-col justify-end overflow-hidden border border-[var(--line)] bg-[var(--card)] backdrop-blur-xl ${bold ? "min-h-[360px] rounded-[34px] p-5 sm:min-h-[440px] sm:p-9" : "min-h-[260px] rounded-[28px] p-5 sm:min-h-[320px] sm:p-8"} ${cover ? "text-white" : ""}`}
    >
      {cover ? <CoverPhoto cover={cover} /> : null}
      <div className="relative">
        {sub ? <div className={cover ? "text-white/90" : "text-[color:var(--sub)]"}>{sub}</div> : null}
        <h1 dir="auto" className={`pg-h1 mt-2 ${bold ? "max-w-[11ch]" : "max-w-[16ch]"}`}>
          {keepDot(page.title)}
        </h1>
        {meta ? <div className={`mt-4 text-[12.5px] font-semibold ${cover ? "text-white/80" : "text-[color:var(--dim)]"}`}>{meta}</div> : null}
      </div>
    </header>
  );
}
