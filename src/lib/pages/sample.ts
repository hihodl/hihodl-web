import type { PageGround } from "./grounds";
import { MONEY_CATEGORY_COLORS as C, type Block, type PageMood, type PageSection, type PageView } from "./types";

/**
 * Sample pages for /pages/gallery only: every block in every variant, in each
 * mood, with numbers shaped like the backend's (en-US money, Intl's spaces).
 * Never shown on a real link.
 */

const where = [
  { label: "Eating out", value: "$812.40", share: 0.2854, color: C.eating_out },
  { label: "Travel", value: "$640.00", share: 0.2249, color: C.travel },
  { label: "Shopping", value: "$498.75", share: 0.1752, color: C.shopping },
  { label: "Transport", value: "$312.20", share: 0.1097, color: C.transport },
  { label: "Bills", value: "$286.00", share: 0.1005, color: C.bills },
  { label: "Groceries", value: "$180.45", share: 0.0634, color: C.groceries },
  { label: "Other", value: "$116.50", share: 0.0409, color: C.other },
];
const top5 = where.slice(0, 5);

const changed = [
  { label: "Travel", now: "$640.00", before: "$1,120.00", nowShare: 0.5714, beforeShare: 1, change: "−43%", trend: "down" as const },
  { label: "Eating out", now: "$812.40", before: "$690.10", nowShare: 0.7254, beforeShare: 0.6162, change: "+18%", trend: "up" as const },
  { label: "Shopping", now: "$498.75", before: "$402.00", nowShare: 0.4453, beforeShare: 0.3589, change: "+24%", trend: "up" as const },
  { label: "Transport", now: "$312.20", before: "$355.80", nowShare: 0.2788, beforeShare: 0.3177, change: "−12%", trend: "down" as const },
  { label: "Bills", now: "$286.00", before: "$286.00", nowShare: 0.2554, beforeShare: 0.2554, change: "0%", trend: "flat" as const },
];

const sections = (): PageSection[] => [
  {
    id: "numbers",
    label: "SPENDING · NOVEMBER",
    heading: "The numbers.",
    blocks: [
      { type: "hero", label: "Spent", value: "$2,846.30", sub: "October: $3,103.90", trend: "down" },
      {
        type: "stats",
        variant: "row",
        items: [
          { label: "Money in", value: "$4,200.00" },
          { label: "Net", value: "+$1,353.70" },
          { label: "vs October", value: "−8.3%", trend: "down" },
        ],
      },
    ],
  },
  {
    id: "tiles",
    label: "STATS · TILES",
    heading: "The same numbers, as tiles.",
    blocks: [
      {
        type: "stats",
        variant: "tiles",
        items: [
          { label: "Spent", value: "$2,846.30", trend: "down" },
          { label: "Money in", value: "$4,200.00" },
          { label: "Net", value: "+$1,353.70" },
          { label: "vs October", value: "−8.3%", sub: "October: $3,103.90", trend: "down" },
        ],
      },
      {
        type: "stats",
        variant: "tiles",
        items: [
          { label: "Spent", value: "$2,846.30", trend: "down" },
          { label: "Money in", value: "$4,200.00" },
          { label: "Net", value: "+$1,353.70" },
        ],
      },
    ],
  },
  { id: "where", label: "BY CATEGORY · DONUT", heading: "Where it went.", blocks: [{ type: "parts", variant: "donut", items: top5 }] },
  { id: "bars", label: "BY CATEGORY · BARS", heading: "Eating out led the month.", blocks: [{ type: "parts", variant: "bars", items: where }] },
  { id: "stack", label: "BY CATEGORY · STACK", heading: "All of it, in one line.", blocks: [{ type: "parts", variant: "stack", items: where }] },
  { id: "changed", label: "AGAINST OCTOBER · PAIRED BARS", heading: "What changed.", blocks: [{ type: "compare", variant: "paired_bars", items: changed }] },
  { id: "list", label: "AGAINST OCTOBER · LIST", heading: "Travel fell, eating out rose.", blocks: [{ type: "compare", variant: "list", items: changed }] },
  {
    id: "text",
    label: "TEXT",
    heading: "A line of its own.",
    blocks: [
      { type: "text", body: "Less on travel than in October, a little more on eating out. Money in covered the month with room to spare." },
      // Forward compatible: a block this web does not know is skipped.
      { type: "map", variant: "pins" } as unknown as Block,
      { type: "parts", variant: "treemap", items: top5 } as unknown as Block,
    ],
  },
];

const page = (id: string, mood: PageMood, ground: PageGround, accent: string, title: string): PageView => ({
  id,
  kind: "money",
  title,
  subtitle: "1 Nov – 30 Nov 2026",
  asOf: "2026-12-01T09:12:00.000Z",
  locale: "en",
  theme: { mood, accent, ground },
  sections: sections(),
});

/** Each sample on a different ground; ?ground=<id> in the gallery puts all of them on one. */
export const GALLERY_PAGES: Array<{ id: string; note: string; page: PageView }> = [
  { id: "calm", note: "calm · Lake (HiChat's ground, the default)", page: page("calm", "calm", { kind: "gradient", id: "lake" }, C.eating_out, "My money · November") },
  { id: "bold", note: "bold · Night", page: page("bold", "bold", { kind: "gradient", id: "night" }, C.travel, "My money · November") },
  { id: "editorial", note: "editorial · Dusk", page: page("editorial", "editorial", { kind: "gradient", id: "dusk" }, C.bills, "November, in money") },
  {
    id: "empty",
    note: "empty period · calm · colour Violet",
    page: {
      ...page("empty", "calm", { kind: "colour", id: "violet" }, "#5B8CFF", "My money · December"),
      subtitle: "1 Dec – 31 Dec 2026",
      sections: [{ id: "numbers", label: "SPENDING · DECEMBER", heading: "The numbers.", blocks: [{ type: "text", body: "Nothing spent in this period." }] }],
    },
  },
];
