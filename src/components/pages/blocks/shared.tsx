import { MONEY_CATEGORY_COLORS } from "@/lib/pages/types";
import type { PageMood, Trend } from "@/lib/pages/types";

/** What every block renderer is given besides its block. */
export type Look = { mood: PageMood };

const FALLBACK = Object.values(MONEY_CATEGORY_COLORS);
const HEX = /^#[0-9a-f]{6}$/i;

/** An item's own colour, or the palette's, by its place. Never anything but a hex. */
export const colorOf = (color: string | undefined, i: number) => (color && HEX.test(color) ? color : FALLBACK[i % FALLBACK.length]);

/** A mark's size from a share the server sent, kept between 0 and 1. */
export const fraction = (n: unknown) => (typeof n === "number" && Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0);

export const SUB = "text-[color:var(--sub)]";
export const DIM = "text-[color:var(--dim)]";

/** Up, down or level, as a small arrow. Neutral on purpose: more spent is not always bad. */
export function TrendMark({ trend, className = "" }: { trend?: Trend; className?: string }) {
  if (trend !== "up" && trend !== "down" && trend !== "flat") return null;
  return (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`shrink-0 ${className}`}>
      {trend === "up" ? <path d="M4 10l4-4 4 4M8 6v7" transform="translate(0 -1.5)" /> : null}
      {trend === "down" ? <path d="M4 6l4 4 4-4M8 10V3" transform="translate(0 1.5)" /> : null}
      {trend === "flat" ? <path d="M3 8h10M10 5l3 3-3 3" /> : null}
    </svg>
  );
}

/** A change, as a small pill: "↑ +12%". */
export function ChangePill({ change, trend, mood }: { change: string; trend: Trend; mood: PageMood }) {
  const shape = mood === "bold" ? "rounded-[10px] bg-[var(--solid)] text-[color:var(--on-solid)] font-black" : mood === "editorial" ? "rounded-none border-b border-[var(--chip-line)] px-0 font-semibold" : "rounded-full border border-[var(--chip-line)] bg-[var(--chip)] font-extrabold";
  return (
    <span className={`pg-tab inline-flex h-[26px] shrink-0 items-center gap-1 whitespace-nowrap px-2.5 text-[12.5px] ${shape}`}>
      <TrendMark trend={trend} className="-ml-0.5" />
      {change}
    </span>
  );
}
