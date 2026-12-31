import type { Metadata } from "next";

/**
 * Metadata for /legal/accounts. The page is a client component (LegalDoc), so the
 * title lives here; the URL is opened from the app before the identity check.
 */

const OG_URL = "https://hihodl.xyz/banner-social.png";
const DESCRIPTION =
  "Virtual accounts in HOLD: who opens them, the identity check, what you can receive, and what happens to the money.";

export const metadata: Metadata = {
  title: "Account Terms",
  description: DESCRIPTION,
  alternates: { canonical: "https://hihodl.xyz/legal/accounts" },
  openGraph: {
    type: "website",
    url: "https://hihodl.xyz/legal/accounts",
    siteName: "HOLD",
    title: "Account Terms | HOLD",
    description: DESCRIPTION,
    images: [{ url: OG_URL, width: 1200, height: 630, alt: "HOLD", type: "image/png" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hiihodl",
    creator: "@hiihodl",
    title: "Account Terms | HOLD",
    description: DESCRIPTION,
    images: [OG_URL],
  },
};

export default function AccountTermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
