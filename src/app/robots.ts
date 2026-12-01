import type { MetadataRoute } from "next";

/**
 * robots.txt.
 *
 * Open by default — everything here is meant to be read. The disallowed
 * prefixes are the ones that carry an order reference or a one-time code in the
 * URL: indexing those puts somebody's checkout or invite link in a search
 * result, which is a privacy problem long before it is an SEO one.
 *
 * `/statements/verify` is the sharpest case of that rule: the URL a scanned QR
 * opens carries the document's own figures in its query string, so an indexed
 * one would put a person's balance in a search result. The page also sends
 * `noindex` itself, because robots.txt asks and a meta tag tells.
 *
 * `/api/og/` is carved back out of the `/api/` rule on purpose. Twitterbot
 * honours robots.txt for card images, and an og:image it may not fetch is a
 * link card with no picture: every Ad Space share on X would post blank.
 * The longest matching rule wins, so the allow beats the disallow.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/og/"],
      // `/b/` is a session's manage link: the token in it is the booking.
      // `/o/` is an offer's manage link, the same kind of credential.
      // `/e/` is a guest's conversation with a seller, the same kind again.
      // `/p/` is a production brand's delivery link, the same kind again.
      // `/r/` is a sponsor's report: read-only, still a bearer link.
      // `/f/` is a shared flight: read-only, still a bearer link.
      // `/account/undo-email` carries the token that undoes a login email change.
      // `/pay/r/` is a receipt, private to its payer. `/pay/<code>` itself is
      // NOT disallowed: X must fetch the page to draw the generic card, and the
      // page tells crawlers `noindex` itself.
      disallow: ["/api/", "/founders/checkout", "/invite/", "/thank-you", "/statements/verify", "/b/", "/o/", "/e/", "/p/", "/r/", "/f/", "/pay/r/", "/account/undo-email"],
    },
    sitemap: "https://hihodl.xyz/sitemap.xml",
  };
}
