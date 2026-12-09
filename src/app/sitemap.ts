import type { MetadataRoute } from "next";

import { listPublicBriefs, listPublicEvents } from "@/lib/ad-space/server";
import { esimPath } from "@/lib/esim/countries";
import { PAGES } from "@/lib/site-pages";
import { getEsimPrices } from "@/lib/esim/prices";

/**
 * The sitemap.
 *
 * Every product page was reachable only from the footer, which means a crawler
 * finds them by following links from the home page and nothing tells it which
 * ones matter. Product pages are the reason someone searching "hold smart
 * account" lands on us rather than on a thread about us.
 *
 * RULES FOR THIS LIST
 *
 * 1. Only pages that are LIVE. A URL in a sitemap is a claim that the page
 *    exists and is worth indexing; a 404 in here is a crawl-budget leak and a
 *    quality signal against the whole domain.
 * 2. Nothing transactional. Checkouts and order confirmations carry a reference
 *    in the URL and have nothing to offer a search engine — /founders/checkout
 *    already sets robots noindex for the same reason.
 * 3. Legal pages stay, at low priority. People do search for them, and a
 *    company whose terms are hard to find looks like it wants them to be.
 *
 * /founders is deliberately absent: it is a live Stripe checkout that needs its
 * table and its keys before it is published at all.
 */

// The apex, not www. Measured 07-aug-2026: www 307s to the apex, so anything
// written against www names a URL that redirects — a wasted hop for a crawler
// and a split signal on the page people search for by name.
const SITE = "https://hihodl.xyz";


// Rebuilt hourly, so an event page appears once it has a live space and leaves
// once it is over, without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // One timestamp for the whole file rather than a per-page date we do not
  // track. A lastModified that is really "whenever this deployed" is honest at
  // the file level and a lie at the page level.
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: `${SITE}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  // Event pages, and only the ones the API lists: upcoming or ongoing, with at
  // least one live space (rule 1). Creator spaces are not listed; they are
  // reached from their event page and from X. On any API failure this is empty
  // and the rest of the sitemap still ships.
  const events = await listPublicEvents(50);
  const eventPages: MetadataRoute.Sitemap = events.map((e) => ({
    url: `${SITE}/events/${encodeURIComponent(e.slug)}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  // Open briefs: a brand's call is written to be found, and unlike a creator's
  // space it is not reachable from an event page. Only the open ones — a
  // decided brief keeps working as a link, but it is not somewhere to send
  // anybody new.
  const briefs = await listPublicBriefs(50);
  const briefPages: MetadataRoute.Sitemap = briefs.map((b) => ({
    url: `${SITE}/brief/${encodeURIComponent(b.slug)}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.6,
  }));

  // One page per destination on sale, from the same price table the pages read.
  // "esim japan" is the search; each country is its own answer. On any API
  // failure this is empty, like the events above.
  const esim = await getEsimPrices();
  const esimPages: MetadataRoute.Sitemap =
    esim.kind === "ok"
      ? [...esim.byCode.keys()].map((code) => ({
          url: `${SITE}${esimPath(code)}`,
          lastModified,
          changeFrequency: "weekly",
          priority: 0.7,
        }))
      : [];

  return [...pages, ...eventPages, ...briefPages, ...esimPages];
}
