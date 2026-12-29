/**
 * Pages v1: what hihodl.xyz/@<handle>/<name> draws (.brain/features/pages-v1-contract.md).
 *
 * A copy of the backend's shapes, kept in this one file so the two stay easy
 * to compare: hihodl-backend server/services/pages/money-page.ts (PageView,
 * Block, MONEY_CATEGORY_COLORS, PAGE_DEFAULT_ACCENT). Change it there first.
 *
 * Every value is a string the backend already formatted (currency, locale,
 * the no-break and thin spaces Intl writes). Nothing here or in the renderers
 * computes a number that is shown: `share`, `nowShare` and `beforeShare` only
 * size a mark.
 */

export type Trend = "up" | "down" | "flat";
export type PageMood = "calm" | "bold" | "editorial";
export type PageKind = "money" | "list";

export type HeroBlock = { type: "hero"; label: string; value: string; sub?: string; trend?: Trend };
export type StatItem = { label: string; value: string; sub?: string; trend?: Trend };
export type StatsBlock = { type: "stats"; variant: "tiles" | "row"; items: StatItem[] };
/** `share`: 0..1 of the block's total. */
export type PartItem = { label: string; value: string; share: number; color?: string };
export type PartsBlock = { type: "parts"; variant: "bars" | "donut" | "stack"; items: PartItem[] };
/** `nowShare`, `beforeShare`: 0..1 of the largest amount in the block. */
export type CompareItem = { label: string; now: string; before: string; nowShare: number; beforeShare: number; change: string; trend: Trend };
export type CompareBlock = { type: "compare"; variant: "list" | "paired_bars"; items: CompareItem[] };
export type TextBlock = { type: "text"; body: string };
/** A shared conversation (backend chat-page.ts). `name`: the assistant's. */
export type ChatBlock = { type: "chat"; name: string | null; messages: Array<{ me: boolean; text: string }> };
/** The maker's own pieces (backend page-look.ts). `words` ("in 12 days") and `dateText` are written on each read. */
export type CountdownBlock = { type: "countdown"; label: string | null; date: string; days: number; words: string; dateText: string };
export type TimelineBlock = { type: "timeline"; items: Array<{ when: string | null; title: string; note: string | null }> };
export type TableBlock = { type: "table"; columns: string[]; rows: string[][] };
export type QaBlock = { type: "qa"; items: Array<{ q: string; a: string }> };
export type ButtonBlock = { type: "button"; label: string; url: string };
export type PlaceBlock = { type: "place"; name: string; area: string | null; mapUrl: string; mapLabel: string };
/**
 * Places to sleep, each as the supplier has it. `price` is the whole stay for the
 * nights in `nightsText`, read again every day by the server; `priceNote` says
 * which day. Null: nothing to sell for those nights. Absent: not read.
 */
export type StayView = { hotelId: string; name: string; photoUrl: string | null; area: string | null; stars: number | null; rating: string | null; note: string | null; mapUrl: string | null; mapLabel: string; price?: string | null; priceNote?: string };
/** Each route's cheapest fare for one adult, the whole trip (backend page-flights.ts). */
export type FlightView = { origin: string; destination: string; from: string; to: string; note: string | null; price?: string | null; priceNote?: string; details?: string };
export type FlightsBlock = { type: "flights"; datesText?: string; items: FlightView[] };
/** The maker's photo, through a link that ends in a couple of hours. */
export type PhotoBlock = { type: "photo"; url: string; width: number; height: number; caption: string | null };
/** One of the maker's pay links; `label` is written already ("Pagar 85 US$"). */
export type PayBlock = { type: "pay"; url: string; title: string; note: string | null; amount: string | null; label: string };
export type StaysBlock = { type: "stays"; checkin?: string; nightsText?: string; items: StayView[] };

/**
 * A list page's section (hihodl-backend server/services/pages/list-page.ts).
 * An option's `name` is the link when it has a `url` (https only, checked on
 * the server); `price` is already written in the page's language.
 */
export type ListOptionView = {
  id: string;
  name: string;
  url: string | null;
  store: string | null;
  price: string | null;
  imageUrl: string | null;
  chosen: boolean;
  /** What it is, for the tile when there is no photo. */
  kind?: "place" | "product" | "link";
  /** "Pastelería", "Restaurante": the place's category in the page's language. */
  category?: string | null;
  /** "Alfama, Lisboa": where it is (a business, never a person's address). */
  area?: string | null;
  /** One line of the business's own words (its site's description). */
  description?: string | null;
  /** "Abierto · cierra a las 20:00", read from its opening hours when the page is drawn. */
  hours?: string | null;
  openNow?: boolean | null;
  /** A map search for the place; only a link. */
  mapUrl?: string | null;
  mapLabel?: string | null;
  /** A hotel HOLD sells: its name opens its sheet here, to look at; it is booked in the app. */
  hotelId?: string;
  /** Something to do HOLD sells; here it opens its own link. */
  experienceId?: string;
  /** Whose photo it is, written on it. */
  photoCredit?: string;
  /** Set by affiliate.ts when the link carries our Amazon tag: "paid link", shown beside it. */
  paidLabel?: string;
};
export type ListItemStatus = "needed" | "chosen" | "done";
export type ListItemView = { id: string; title: string; note: string | null; budget: string | null; status: ListItemStatus; statusLabel: string; options: ListOptionView[] };
export type ListBlock = { type: "list"; variant: "collapsible"; sectionId: string; title: string; progress: string; openLabel: string; items: ListItemView[]; /** Amazon's required sentence, when a link here carries our tag. */ disclosure?: string };

export type Block = HeroBlock | StatsBlock | PartsBlock | CompareBlock | TextBlock | ChatBlock | ListBlock | CountdownBlock | TimelineBlock | TableBlock | QaBlock | ButtonBlock | PlaceBlock | StaysBlock | FlightsBlock | PhotoBlock | PayBlock;

export type PageSection = { id: string; label: string; heading: string; blocks: Block[] };

import type { PageGround } from "./grounds";

export type { PageGround };

export type PageView = {
  id: string;
  kind: PageKind;
  title: string;
  subtitle: string | null;
  /** ISO: when these numbers were read. */
  asOf: string;
  /** The maker's language: every word of the page is in it. */
  locale: string;
  /** ground: what the page sits on in its HOLD look, picked by its maker only (grounds.ts). */
  theme: { mood: PageMood; accent: string; ground?: PageGround; /** A shared conversation opens so for a reader who never chose. */ look?: "light" | "dark" };
  sections: PageSection[];
  /** The photo on top, one the page already shows, and whose it is. Absent: only words. */
  cover?: { url: string; credit: string | null };
  /** Options are still arriving: these words, in the page's language, take the line under the title and the page reads itself again. */
  finding?: string;
};

/** GET {API}/pages-public/:handle/:name → { success, data: PublicPage }. */
export type PublicPage = { access: "link"; page: PageView; /** Its maker lets readers make their own from it. */ canUse?: boolean } | { access: "hold"; page: null };

/** One fixed colour per money category, the same in the app (backend MONEY_CATEGORY_COLORS). */
export const MONEY_CATEGORY_COLORS = {
  groceries: "#2FBF71",
  eating_out: "#FF8A3D",
  transport: "#3B82F6",
  bills: "#8B5CF6",
  subscriptions: "#EC4899",
  entertainment: "#FBBF24",
  travel: "#06B6D4",
  health: "#EF4444",
  shopping: "#84CC16",
  people: "#14B8A6",
  other: "#94A3B8",
} as const;

/** The accent of a page with nothing to take a colour from (backend PAGE_DEFAULT_ACCENT). */
export const PAGE_DEFAULT_ACCENT = "#5B8CFF";
