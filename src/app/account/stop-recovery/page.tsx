import type { Metadata } from "next";

import { StopRecovery } from "@/components/account/StopRecovery";
import { SlimHeader } from "@/components/ad-space/sections";

/**
 * /account/stop-recovery?t=<token> — the "This wasn't me" link the login email
 * gets when someone proves the account's verified number and asks to get back
 * in (TECH-652, backend phone-recovery.router.ts).
 *
 * Opening it never stops anything, because mail scanners open links: only the
 * button does. The token is the only key, treated like the undo email link:
 * never indexed (here, robots.txt and X-Robots-Tag), never cached, never sent
 * on as a Referer (next.config.js), dropped from the address bar once read.
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your HOLD account",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function StopRecoveryPage() {
  return (
    <>
      <SlimHeader />
      <main className="container-page max-w-xl py-10 md:py-16">
        <StopRecovery />
      </main>
    </>
  );
}
