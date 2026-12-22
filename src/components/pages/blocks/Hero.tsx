import type { HeroBlock } from "@/lib/pages/types";

import { CountUp } from "../CountUp";

import { SUB, TrendMark, type Look } from "./shared";

/**
 * One big number. Calm: the number alone under a short accent rule. Bold: a
 * slab of the page's colour. Editorial: a thin giant figure on a hairline,
 * its note in italic serif.
 */
export function Hero({ block, mood }: { block: HeroBlock } & Look) {
  const sub = block.sub || block.trend ? (
    <p className={`mt-3 flex items-center gap-1.5 text-[15px] font-bold leading-[20px] ${mood === "bold" ? "opacity-75" : SUB} ${mood === "editorial" ? "pg-serif text-[19px] !font-light" : ""}`}>
      <TrendMark trend={block.trend} />
      {block.sub ? <span dir="auto">{block.sub}</span> : null}
    </p>
  ) : null;

  if (mood === "bold") {
    return (
      <div data-build className="pg-box overflow-hidden rounded-[30px] bg-[var(--pg-accent)] px-5 pb-6 pt-5 text-[color:var(--pg-on-accent)] sm:px-8 sm:pb-8 sm:pt-7">
        <p className="pg-label" dir="auto">
          {block.label}
        </p>
        <CountUp value={block.value} className="pg-hero mt-6 block sm:mt-10" style={{ ["--len" as string]: block.value.length }} />
        {sub}
      </div>
    );
  }
  if (mood === "editorial") {
    return (
      <div data-build className="pg-box border-t border-[var(--ink)] pt-3">
        <p className={`pg-label ${SUB}`} dir="auto">
          {block.label}
        </p>
        <CountUp value={block.value} className="pg-hero mt-5 block sm:mt-8" style={{ ["--len" as string]: block.value.length }} />
        {sub}
      </div>
    );
  }
  return (
    <div data-build className="pg-box pt-1">
      <span aria-hidden className="block h-[3px] w-10 rounded-full bg-[var(--pg-accent)]" />
      <p className={`pg-label mt-4 ${SUB}`} dir="auto">
        {block.label}
      </p>
      <CountUp value={block.value} className="pg-hero mt-3 block" style={{ ["--len" as string]: block.value.length }} />
      {sub}
    </div>
  );
}
