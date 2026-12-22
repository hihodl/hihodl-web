import type { PartItem, PartsBlock } from "@/lib/pages/types";

import { DIM, SUB, colorOf, fraction, type Look } from "./shared";

/**
 * How a whole splits. `bars`: one bar each, longest first. `donut`: a ring
 * with the largest part in its middle. `stack`: one long bar made of every
 * part, and a key under it. The shares only size the marks; every word and
 * amount is the server's.
 */
export function Parts({ block, mood }: { block: PartsBlock } & Look) {
  const items = block.items.filter((p) => p && typeof p.label === "string").slice(0, 8);
  if (!items.length) return null;
  if (block.variant === "bars") return <Bars items={items} mood={mood} />;
  if (block.variant === "donut") return <Donut items={items} mood={mood} />;
  if (block.variant === "stack") return <Stack items={items} mood={mood} />;
  return null;
}

function Dot({ color, mood }: { color: string; mood: Look["mood"] }) {
  return <span aria-hidden className={`pg-mark inline-block shrink-0 ${mood === "editorial" ? "h-[2px] w-3.5" : mood === "bold" ? "h-3 w-3 rounded-[4px]" : "h-2.5 w-2.5 rounded-full"}`} style={{ background: color }} />;
}

function Bars({ items, mood }: { items: PartItem[] } & Look) {
  const top = Math.max(...items.map((p) => fraction(p.share)), 0.0001);
  return (
    <ul data-build className={`flex flex-col ${mood === "bold" ? "gap-3.5" : mood === "editorial" ? "gap-5" : "gap-4"}`}>
      {items.map((p, i) => {
        const color = colorOf(p.color, i);
        const w = `${Math.max(1.5, (fraction(p.share) / top) * 100)}%`;
        return (
          <li key={i}>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className={`flex min-w-0 items-center gap-2 ${mood === "bold" ? "text-[17px] font-black" : mood === "editorial" ? "pg-serif text-[20px]" : "text-[15.5px] font-bold"}`}>
                {mood === "bold" ? null : <Dot color={color} mood={mood} />}
                <span dir="auto" className="truncate">
                  {p.label}
                </span>
              </span>
              <span className={`pg-tab shrink-0 ${mood === "bold" ? "text-[17px] font-black" : mood === "editorial" ? "text-[15px] font-light" : "text-[15px] font-extrabold"}`}>{p.value}</span>
            </div>
            <div className={`pg-bar w-full overflow-hidden ${mood === "editorial" ? "bg-[var(--hair)]" : "rounded-full bg-[var(--chip)]"} ${mood === "bold" ? "!rounded-[8px]" : ""}`}>
              <div className={`pg-grow pg-mark h-full ${mood === "editorial" ? "" : mood === "bold" ? "rounded-[8px]" : "rounded-full"}`} style={{ width: w, background: color, ["--d" as string]: `${i * 70}ms` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** r so that the ring is 100 long: a share is its length. */
const R = 15.91549;

function Donut({ items, mood }: { items: PartItem[] } & Look) {
  const total = items.reduce((s, p) => s + fraction(p.share), 0) || 1;
  const gap = items.length > 1 ? (mood === "bold" ? 1.6 : mood === "editorial" ? 0.9 : 1.1) : 0;
  let at = 0;
  const arcs = items.map((p, i) => {
    const len = (fraction(p.share) / total) * 100;
    const start = at;
    at += len;
    return { color: colorOf(p.color, i), len: Math.max(0, len - gap), start, i };
  });
  const lead = items[0];
  return (
    <div data-build className="grid items-center gap-7 sm:grid-cols-[minmax(0,300px)_1fr] sm:gap-10">
      <div className="relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[300px]">
        <svg viewBox="0 0 42 42" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx={21} cy={21} r={R} fill="none" className="pg-ring" stroke="var(--hair)" />
          {arcs.map((a) => (
            <circle
              key={a.i}
              cx={21}
              cy={21}
              r={R}
              fill="none"
              className="pg-ring pg-arc pg-mark"
              stroke={a.color}
              strokeLinecap={mood === "calm" && a.len > 3 ? "round" : "butt"}
              strokeDasharray={`${a.len} ${100 - a.len}`}
              strokeDashoffset={-a.start}
              style={{ ["--d" as string]: `${a.i * 90}ms` }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[22%] text-center">
          <span className={`pg-label ${SUB}`} dir="auto">
            {lead.label}
          </span>
          <span className={`pg-tab mt-1.5 ${mood === "bold" ? "text-[clamp(26px,8vw,34px)] font-black tracking-[-0.05em]" : mood === "editorial" ? "text-[clamp(26px,8vw,34px)] font-extralight tracking-[-0.04em]" : "text-[clamp(24px,7vw,30px)] font-bold tracking-[-0.04em]"}`}>{lead.value}</span>
        </div>
      </div>
      <Key items={items} mood={mood} columns={1} />
    </div>
  );
}

function Key({ items, mood, columns }: { items: PartItem[]; columns: 1 | 2 } & Look) {
  return (
    <ul className={`grid ${columns === 2 ? "grid-cols-2 gap-x-5" : "grid-cols-1"}`}>
      {items.map((p, i) => (
        <li key={i} className={`flex border-t border-[var(--hair)] py-3 ${columns === 2 ? "flex-col items-start gap-1" : "items-center gap-2.5"}`}>
          <span className={`flex min-w-0 items-center gap-2.5 ${columns === 2 ? "w-full" : "flex-1"}`}>
            <Dot color={colorOf(p.color, i)} mood={mood} />
            <span dir="auto" className={`truncate ${mood === "editorial" ? "pg-serif text-[18px]" : mood === "bold" ? "text-[15.5px] font-black" : "text-[15px] font-bold"}`}>
              {p.label}
            </span>
          </span>
          <span className={`pg-tab shrink-0 ${columns === 2 ? `${mood === "editorial" ? "ps-6" : mood === "bold" ? "ps-[22px]" : "ps-5"} text-[14px] ${DIM} ${mood === "editorial" ? "font-light" : "font-bold"}` : `text-[15px] ${mood === "editorial" ? "font-light" : "font-extrabold"}`}`}>{p.value}</span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ items, mood }: { items: PartItem[] } & Look) {
  const total = items.reduce((s, p) => s + fraction(p.share), 0) || 1;
  const h = mood === "bold" ? "h-[76px] rounded-[18px]" : mood === "editorial" ? "h-[30px] rounded-none" : "h-[52px] rounded-[16px]";
  return (
    <div data-build>
      <div className={`flex w-full gap-[3px] overflow-hidden ${h}`}>
        {items.map((p, i) => (
          <div key={i} className="pg-grow pg-mark h-full min-w-[3px]" style={{ width: `${(fraction(p.share) / total) * 100}%`, background: colorOf(p.color, i), ["--d" as string]: `${i * 60}ms` }} />
        ))}
      </div>
      <div className="mt-5">
        <Key items={items} mood={mood} columns={2} />
      </div>
    </div>
  );
}
