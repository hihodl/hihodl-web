import type { CompareBlock, CompareItem } from "@/lib/pages/types";

import { ChangePill, DIM, SUB, fraction, type Look } from "./shared";

/**
 * Now against before. `list`: a line each, before → now and the change.
 * `paired_bars`: two bars each, now in the page's colour over before in grey.
 * The shares (of the largest amount) only size the bars.
 */
export function Compare({ block, mood }: { block: CompareBlock } & Look) {
  const items = block.items.filter((c) => c && typeof c.label === "string").slice(0, 5);
  if (!items.length) return null;
  if (block.variant === "list") return <List items={items} mood={mood} />;
  if (block.variant === "paired_bars") return <Paired items={items} mood={mood} />;
  return null;
}

const nameLook = (mood: Look["mood"]) => (mood === "bold" ? "text-[18px] font-black tracking-[-0.02em]" : mood === "editorial" ? "pg-serif text-[21px]" : "text-[16px] font-bold");

function List({ items, mood }: { items: CompareItem[] } & Look) {
  return (
    <ul data-build className={mood === "bold" ? "border-t-2 border-[var(--ink)]" : "border-t border-[var(--line)]"}>
      {items.map((c, i) => (
        <li key={i} className="flex items-center gap-3 border-b border-[var(--hair)] py-4">
          <div className="min-w-0 flex-1">
            <p dir="auto" className={`truncate ${nameLook(mood)}`}>
              {c.label}
            </p>
            <p className={`pg-tab mt-1 flex flex-wrap items-center gap-x-1.5 text-[14px] font-semibold ${SUB}`}>
              <span className={DIM}>{c.before}</span>
              <span aria-hidden className={DIM}>
                →
              </span>
              <span className={`text-[color:var(--ink)] ${mood === "editorial" ? "font-normal" : "font-extrabold"}`}>{c.now}</span>
            </p>
          </div>
          <ChangePill change={c.change} trend={c.trend} mood={mood} />
        </li>
      ))}
    </ul>
  );
}

function Paired({ items, mood }: { items: CompareItem[] } & Look) {
  const track = mood === "editorial" ? "" : mood === "bold" ? "rounded-[6px]" : "rounded-full";
  const h = mood === "bold" ? "h-[18px]" : mood === "editorial" ? "h-[3px]" : "h-[9px]";
  return (
    <ul data-build className={`flex flex-col ${mood === "editorial" ? "gap-7" : "gap-6"}`}>
      {items.map((c, i) => (
        <li key={i}>
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <p dir="auto" className={`min-w-0 truncate ${nameLook(mood)}`}>
              {c.label}
            </p>
            <ChangePill change={c.change} trend={c.trend} mood={mood} />
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5">
            <div className={`${h} ${track}`}>
              <div className={`pg-grow h-full ${track} bg-[var(--pg-accent)]`} style={{ width: `${Math.max(1.5, fraction(c.nowShare) * 100)}%`, ["--d" as string]: `${i * 80}ms` }} />
            </div>
            <span className={`pg-tab min-w-[76px] text-end text-[14px] ${mood === "editorial" ? "font-normal" : "font-extrabold"}`}>{c.now}</span>
            <div className={`${h} ${track}`}>
              <div className={`pg-grow h-full ${track} bg-[var(--chip-line)]`} style={{ width: `${Math.max(1.5, fraction(c.beforeShare) * 100)}%`, ["--d" as string]: `${i * 80 + 120}ms` }} />
            </div>
            <span className={`pg-tab min-w-[76px] text-end text-[13px] font-semibold ${DIM}`}>{c.before}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
