/** @type {import('next').NextConfig} */
const nextConfig = {
  // next/image only ever draws our own files in /public. No remote hosts and no
  // SVG: Next 14 has an unpatched remote code execution in the optimizer with
  // SVG files (fixed in 15.5), and anyone can upload to a shared image host.
  // Every reader gets the title, the link card and the robots tag in <head>, as
  // before Next 15, which streams them into <body> for any browser it does not
  // know as a bot: a link preview we have not heard of would show nothing.
  htmlLimitedBots: /.*/,

  // /rewards is the HiPoints page. Two names for one thing was costing us the
  // only word customers actually use in the app. Permanent because the old URL
  // is in the sitemap and in the footer of every page we have shipped.
  //
  // /smart-account is NOT redirected. It briefly pointed at /savings on
  // 16-aug-2026, which was wrong: Smart Account is the Main balance earning by
  // itself and Savings is money you moved on purpose. Different products,
  // different prices, one page each.
  // The agent discovery documents (lib/agents/discovery.ts). Rewrites run
  // after /public, and none of these paths exist there.
  async rewrites() {
    const doc = (source, name) => ({ source, destination: `/agent-discovery/${name}` });
    return [
      doc("/.well-known/mcp/server-card.json", "mcp-server-card"),
      doc("/.well-known/mcp.json", "mcp-server-card"),
      doc("/.well-known/mcp/server-cards.json", "mcp-server-cards"),
      doc("/.well-known/api-catalog", "api-catalog"),
      doc("/.well-known/ai-catalog.json", "ai-catalog"),
      doc("/.well-known/ard.json", "ai-catalog"),
      doc("/.well-known/agent-skills/index.json", "agent-skills-index"),
      doc("/.well-known/skills/index.json", "agent-skills-index"),
      doc("/.well-known/agent-skills/hold/SKILL.md", "skill-hold"),
      doc("/.well-known/poppy.json", "poppy"),
      doc("/auth.md", "auth-md"),
      doc("/.well-known/search", "search"),
      // A shared page (Pages v1): hihodl.xyz/@<handle>/<name>. An app folder
      // starting with "@" would be a parallel route, so it lives at
      // /pages/[handle]/[name].
      { source: "/@:handle/:name", destination: "/pages/:handle/:name" },
      // One hotel of that page, whole.
      { source: "/@:handle/:name/stay/:hotelId", destination: "/pages/:handle/:name/stay/:hotelId" },
    ];
  },

  async redirects() {
    return [
      { source: "/rewards", destination: "/hipoints", permanent: true },
      // www -> apex, EXCEPT /.well-known/. Android (assetlinks.json) and iOS
      // (apple-app-site-association) never follow redirects when they verify
      // a domain, so www must serve those files itself. This replaces the
      // Vercel domain-level redirect, which redirected everything and made
      // Play Console fail www.hihodl.xyz (29-nov-2026).
      {
        source: "/:path((?!\\.well-known/).*)",
        has: [{ type: "host", value: "www.hihodl.xyz" }],
        destination: "https://hihodl.xyz/:path",
        permanent: true,
      },
    ];
  },

  // Standard hardening — Vercel adds Strict-Transport-Security automatically
  // so we set the rest. CSP is intentionally NOT set here yet because the
  // page uses inline JSON-LD blobs and Tailwind's just-in-time inline styles;
  // a tight CSP would require nonces or hashes per build. That's a v1.1
  // hardening pass once we have time to wire next-safe to inject nonces.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      // Stripe's onramp inside the app. Never cached or indexed, and the camera
      // is allowed here only: Stripe's identity check can ask for a document
      // and a selfie (EU buyers always), which the site wide camera=() blocks.
      {
        source: "/onramp/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Permissions-Policy", value: "camera=*, microphone=(), geolocation=()" },
        ],
      },
      // A session's manage link is its only credential (hispace-in-the-room-v0.md).
      // Listed after the catch-all so these win: no cache anywhere, no index,
      // and no Referer that would carry the token to another site.
      // A shared flight's link is its only credential ("Share my flight", /f/<token>).
      {
        source: "/f/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // A shared trip's link, the same (/t/<token>).
      {
        source: "/t/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/b/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // A shared page (Pages v1, /@<handle>/<name>, served from /pages/), the
      // same as a shared trip.
      {
        source: "/@:handle/:name/:rest*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/pages/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // A production brand's delivery link is its only credential
      // (spaces-content-production-v0.md).
      {
        source: "/p/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // A sponsor's report (a-sponsor-gets-its-report-contract.md): read-only and
      // made to be forwarded, but still a bearer link.
      {
        source: "/r/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // An offer's or bid's manage link is its only credential (hispace-offers-v0.md).
      {
        source: "/o/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // A guest's conversation with a seller: its link is its only credential (spot-enquiries-contract.md).
      {
        source: "/e/:token*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // Pay links and their receipts (pay-links-v0.md): not indexed, not cached,
      // and no Referer carrying a receipt token or a link to another site.
      // Never framed, creators' checkouts (/pay/c/<id>) included: the pay
      // button opens a tab or a popup, and an embedded checkout is a later
      // step with its own route. Said here as well as in the catch-all so a
      // change there can't open these pages to framing.
      {
        source: "/pay/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // The undo link a changed login email's OLD address gets
      // (change-your-login-email-spec): its token undoes the change, so the
      // same treatment as a manage link.
      {
        source: "/account/undo-email",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // The "This wasn't me" link a phone recovery sends to the login email
      // (TECH-652): its token stops the recovery. Same as the undo link.
      {
        source: "/account/stop-recovery",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // A phone-link address carries a session id and its public key
      // (link-your-phone-and-approved-withdrawals.md): not cached, not
      // indexed, no Referer. Both spellings: app.hihodl.xyz/link/… is
      // rewritten to /app/link/… by the middleware.
      {
        source: "/link/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/app/link/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      // The creator's preview of their own page, framed by the console beside
      // the picker that changes it. The catch-all above is X-Frame-Options:
      // DENY, which refuses a frame even from our own origin, so this path
      // says SAMEORIGIN instead — and only this path. Both spellings, because
      // app.hihodl.xyz/preview/… is rewritten to /app/preview/… .
      {
        source: "/preview/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/app/preview/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      // A WalletConnect pairing URI rides in /wc's query (its symKey among
      // it): never cached (the pattern matches /wc itself too), never sent on as a referrer.
      {
        source: "/wc/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      // The pay button creators paste into their sites (public/button.js).
      // Loaded by <script> from any origin, so no CORS is involved; cached
      // for an hour so a fix reaches every site the same day.
      {
        source: "/button.js",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600" },
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        ],
      },
      // RFC 8288 Link headers on the home page, pointing agents at what they can use.
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: '</.well-known/api-catalog>; rel="api-catalog", </agents>; rel="service-doc", </llms.txt>; rel="describedby"; type="text/plain", </.well-known/ai-catalog.json>; rel="ai-catalog"',
          },
        ],
      },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [
          { key: "Content-Type", value: "application/json" },
          { key: "Cache-Control", value: "public, max-age=3600" }
        ]
      },
      {
        source: "/.well-known/assetlinks.json",
        headers: [
          { key: "Content-Type", value: "application/json" },
          { key: "Cache-Control", value: "public, max-age=3600" }
        ]
      }
    ];
  }
};

module.exports = nextConfig;
