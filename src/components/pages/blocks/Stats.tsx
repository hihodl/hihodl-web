import type { StatsBlock } from "@/lib/pages/types";

import { CountUp } from "../CountUp";

import { DIM, SUB, TrendMark, type Look } from "./shared";

const COLS = ["", "grid-cols-1", "grid-cols-2", "grid-cols-2 sm:grid-cols-3", "grid-cols-2 sm:grid-cols-4"];

/**
 * Two to four numbers. `tiles`: a grid of cards. `row`: a ledger, one line
 * each on a phone, side by side between rules on a wider screen.
 */
export function Stats({ block, mood }: { block: StatsBlock } & Look) {
  const items = block.items.slice(0, 4);
  if (!items.length) return null;
  if (block.variant === "tiles") {
    const tile =
      mood === "bold"
        ? "rounded-[22px] bg-[var(--solid)] text-[color:var(--on-solid)] p-4 sm:p-5"
        : mood === "editorial"
          ? "border-t border-[var(--line)] pt-3 pb-1"
          : "rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-4 backdrop-blur-xl sm:p-5";
    return (
      <div data-build className={`grid gap-2.5 ${mood === "editorial" ? "gap-x-6 gap-y-6" : ""} ${COLS[items.length]} ${items.length === 3 ? "[&>*:first-child]:col-span-2 sm:[&>*:first-child]:col-span-1" : ""}`}>
        {items.map((s, i) => (
          <div key={i} className={`pg-box flex min-h-[112px] flex-col ${tile}`}>
            <p className={`pg-label flex items-start justify-between gap-2 ${mood === "bold" ? "opacity-70" : SUB}`}>
              <span dir="auto">{s.label}</span>
              <TrendMark trend={s.trend} />
            </p>
            <CountUp value={s.value} className="pg-num mt-auto block whitespace-nowrap pt-5" style={{ ["--len" as string]: s.value.length }} />
            {s.sub ? (
              <p dir="auto" className={`mt-1.5 text-[13px] ${mood === "editorial" ? "font-normal" : "font-bold"} ${mood === "bold" ? "opacity-70" : DIM}`}>
                {s.sub}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    );
  }
  if (block.variant !== "row") return null;
  return (
    <div data-build className={`flex flex-col sm:flex-row ${mood === "editorial" ? "" : "border-y border-[var(--line)]"} ${mood === "bold" ? "border-y-2 border-[var(--ink)]" : ""}`}>
      {items.map((s, i) => (
        <div
          key={i}
          className={`flex items-baseline justify-between gap-4 py-4 sm:flex-1 sm:flex-col sm:items-start sm:justify-start sm:gap-2 sm:px-5 sm:py-5 sm:first:ps-0 ${i ? "border-t border-[var(--hair)] sm:border-s sm:border-t-0" : ""} ${mood === "editorial" && !i ? "border-t border-[var(--line)]" : ""}`}
        >
          <p className={`pg-label flex items-center gap-1.5 ${SUB}`} dir="auto">
            {s.label}
          </p>
          <div className="text-end sm:text-start">
            <span className="inline-flex items-center gap-1.5">
              {s.trend ? <TrendMark trend={s.trend} className={SUB} /> : null}
              <CountUp value={s.value} className={`pg-num ${mood === "bold" ? "" : "!text-[clamp(22px,5.6vw,28px)]"}`} />
            </span>
            {s.sub ? (
              <p className={`mt-0.5 text-[12.5px] font-bold ${DIM}`} dir="auto">
                {s.sub}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
