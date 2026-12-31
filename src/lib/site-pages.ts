import type { MetadataRoute } from "next";

/**
 * The website's live pages, in the order that matters. The sitemap lists them
 * (app/sitemap.ts, whose header has the rules for this list) and the agents'
 * site search (/.well-known/search) reads them.
 */

export type Entry = { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] };

export const PAGES: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  // The product pages. Rates move, so they are the ones worth recrawling.
  { path: "/savings", priority: 0.9, changeFrequency: "weekly" },
  { path: "/smart-account", priority: 0.8, changeFrequency: "weekly" },
  { path: "/invest", priority: 0.9, changeFrequency: "weekly" },
  { path: "/hipoints", priority: 0.8, changeFrequency: "weekly" },
  // One entry per product, never a combined one. "esim japan" and "hotel
  // cashback" are different searches by different people a month apart, and a
  // page that answers both ranks for neither.
  { path: "/esim", priority: 0.8, changeFrequency: "weekly" },
  { path: "/travel", priority: 0.7, changeFrequency: "monthly" },
  // HOLD Partners: agencies, creators and organisers who bring travellers.
  { path: "/partners", priority: 0.7, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  // HOLD for AI agents: the connect steps and the developer reference. Beta,
  // invite only, but the page is public: it is what a developer searching
  // "hold mcp" or "x402 pay" should land on.
  { path: "/agents", priority: 0.6, changeFrequency: "monthly" },
  // Every upcoming event a sponsor can buy into, the way into each event page.
  { path: "/events", priority: 0.6, changeFrequency: "daily" },
  // The technical section. Lower priority than a product page because nobody
  // searches for these by name — but they are what a suspicious reader finds
  // when they search "is HOLD safe" or "hold non custodial", and losing that
  // search to somebody else's forum thread is worse than not ranking at all.
  { path: "/how-it-works", priority: 0.6, changeFrequency: "monthly" },
  { path: "/how-it-works/self-custody", priority: 0.6, changeFrequency: "monthly" },
  { path: "/how-it-works/security", priority: 0.6, changeFrequency: "monthly" },
  { path: "/how-it-works/networks", priority: 0.5, changeFrequency: "monthly" },
  { path: "/how-it-works/fees", priority: 0.5, changeFrequency: "monthly" },
  { path: "/how-it-works/modes", priority: 0.4, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  // Linked from the eSIM checkout in the app, so it is read far more often than
  // a legal page normally is — and it is the page that says who the seller is.
  { path: "/legal/esim", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/accounts", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/flights", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/stays", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/experiences", priority: 0.3, changeFrequency: "yearly" },
  { path: "/legal/hipoints", priority: 0.3, changeFrequency: "yearly" },
  // Referenced from both legal pages and quoted to counterparties in compliance
  // reviews, so it is checked far more often than a yearly page. It also changes
  // whenever an integration does, which is the whole reason it exists.
  { path: "/legal/providers", priority: 0.3, changeFrequency: "monthly" },
  { path: "/legal/referral-terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/legal/partner-terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/e-sign", priority: 0.2, changeFrequency: "yearly" },
];
