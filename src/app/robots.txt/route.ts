import { robotsTxt } from "@/lib/agents/discovery";

/**
 * robots.txt, as a route because Next's MetadataRoute.Robots cannot write the
 * Content-Signal and Agentmap lines (lib/agents/discovery.ts).
 *
 * Open by default: everything here is meant to be read. The disallowed
 * prefixes are the ones that carry an order reference or a one-time code in the
 * URL: indexing those puts somebody's checkout or invite link in a search
 * result, which is a privacy problem long before it is an SEO one.
 *
 * `/statements/verify` is the sharpest case of that rule: the URL a scanned QR
 * opens carries the document's own figures in its query string, so an indexed
 * one would put a person's balance in a search result. The page also sends
 * `noindex` itself, because robots.txt asks and a meta tag tells.
 *
 * `/api/og/` is carved back out of the `/api/` rule on purpose (robotsTxt
 * writes the Allow). Twitterbot honours robots.txt for card images, and an
 * og:image it may not fetch is a link card with no picture. The longest
 * matching rule wins, so the allow beats the disallow.
 *
 * The app host answers its own robots.txt in middleware.ts and never gets here.
 */
const DISALLOW = [
  "/api/",
  "/founders/checkout",
  "/invite/",
  "/thank-you",
  "/statements/verify",
  // A session's manage link: the token in it is the booking.
  "/b/",
  // An offer's manage link, the same kind of credential.
  "/o/",
  // A guest's conversation with a seller, the same kind again.
  "/e/",
  // A production brand's delivery link, the same kind again.
  "/p/",
  // A sponsor's report: read only, still a bearer link.
  "/r/",
  // A shared flight: read only, still a bearer link.
  "/f/",
  // A shared trip (/t/) is NOT here, though it is a bearer link too: the bots
  // that draw link previews obey this file, and a trip sent to friends needs
  // its picture. The page and its headers say noindex.
  // A receipt, private to its payer. `/pay/<code>` itself is NOT disallowed:
  // X must fetch the page to draw the generic card, and the page says noindex.
  "/pay/r/",
  // Carries the token that undoes a login email change.
  "/account/undo-email",
  "/account/stop-recovery",
];

export const dynamic = "force-static";

export function GET() {
  return new Response(robotsTxt(DISALLOW), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
