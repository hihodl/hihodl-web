"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { API_BASE } from "@/lib/ad-space/config";
import { productUrl } from "@/lib/app/paths";
import { withStoreAttribution } from "@/lib/analytics/mixpanel";
import { APP_STORE_URL, PLAY_STORE_URL, oneLinkForTrip } from "@/lib/appLinks";

type Resolved = { partner?: { name?: unknown } | null };

export default function InviteRedirect() {
  const { code } = useParams<{ code: string }>();
  // Set when the link is a group's join link: the page then stays up with an
  // "Open the group" button instead of leaving for the store.
  const [groupLink, setGroupLink] = useState<string | null>(null);
  // The link asks to join a personal trip (`?trip=`): the words say trip and ask.
  const [isTrip, setIsTrip] = useState(false);
  // With a OneLink the store install keeps the ask: nobody needs to come back here.
  const [tripStore, setTripStore] = useState<string | null>(null);
  // Set when the code is a HOLD Partner's link: the heading names them.
  const [partnerName, setPartnerName] = useState<string | null>(null);

  // Who sent the link. Fire and forget: the redirect below never waits for it,
  // and an unknown code, a slow API or a failure simply keeps the plain words.
  useEffect(() => {
    if (!code) return;
    const ctrl = new AbortController();
    fetch(`${API_BASE}/referrals/resolve`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ code }),
      credentials: "omit",
      signal: ctrl.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { data?: Resolved; partner?: Resolved["partner"] } | null) => {
        // The backend's envelope, or a bare body.
        const name = (body?.data ?? body)?.partner?.name;
        if (typeof name === "string" && name.trim()) {
          setPartnerName(name.trim());
          // A partner's link: count the open for their desk. A KPI only, so
          // it is a beacon that nothing waits on.
          void fetch(`${API_BASE}/partners/visit`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ code }),
            credentials: "omit",
            keepalive: true,
          }).catch(() => undefined);
        }
      })
      .catch(() => {
        /* the page reads the same without it */
      });
    return () => ctrl.abort();
  }, [code]);

  useEffect(() => {
    if (!code) return;

    // A creator's team invitation is this same link with `?seat=<code>` on the
    // end. The app's deep link below carries the invite code and nothing after
    // it, and the store fallback carries nothing at all, so a seat sent that
    // way was lost on every device. The creator console takes seats in the
    // browser with no install (HOLD Spaces, app.hihodl.xyz), so a link carrying
    // one goes there instead. The
    // seat alone says whose invitation it is; the invite code is not passed on.
    // Read from `location` rather than `useSearchParams`: this runs once, after
    // mount, and needs no Suspense boundary around the whole page for it.
    // A crew invitation is the lead's link with `?crew=<code>`: same reasoning
    // as a seat, taken in the browser at app.hihodl.xyz/spaces/crew.
    const crew = new URLSearchParams(window.location.search).get("crew");
    if (crew && /^[A-Za-z0-9_-]{16,128}$/.test(crew)) {
      const q = new URLSearchParams({ join: crew });
      window.location.replace(productUrl(`/spaces/crew?${q.toString()}`));
      return;
    }

    const seat = new URLSearchParams(window.location.search).get("seat");
    if (seat && /^[A-Za-z0-9_-]{16,128}$/.test(seat)) {
      const q = new URLSearchParams({ seat });
      window.location.replace(productUrl(`/spaces/team?${q.toString()}`));
      return;
    }

    // A group's join link is the sharer's invite link with `?group=<code>`.
    // The deep link carries it into the app. Someone without HOLD has no app
    // to open, and a store install drops every parameter, so for a group the
    // page never leaves for the store on its own: it stays up with the store
    // buttons and an "Open the group" button that works once HOLD is installed.
    const group = new URLSearchParams(window.location.search).get("group");
    if (group && /^[A-Za-z0-9]{10,32}$/.test(group)) {
      const q = new URLSearchParams({ group });
      const deepLink = `hihodl://invite/${encodeURIComponent(code)}?${q.toString()}`;
      setGroupLink(deepLink);
      window.location.href = deepLink;
      return;
    }

    // A personal trip's page asks to join with `?trip=<page token>` (20-Dec-2026):
    // the trip has no group yet, and the app sends the ask once the person is
    // signed in. Same as a group: the page stays up with the store buttons and
    // an "Open" button that carries the token once HOLD is installed.
    const trip = new URLSearchParams(window.location.search).get("trip");
    if (trip && /^[A-Za-z0-9_-]{43}$/.test(trip)) {
      const q = new URLSearchParams({ trip });
      const deepLink = `hihodl://invite/${encodeURIComponent(code)}?${q.toString()}`;
      setIsTrip(true);
      setTripStore(oneLinkForTrip(code, trip));
      setGroupLink(deepLink);
      window.location.href = deepLink;
      return;
    }

    // Try to open the app via deep link.
    //
    // `hihodl`, not `hold`: the app registers exactly one custom scheme, and
    // that is it — `scheme: "hihodl"` in app.json, `hihodl` in Info.plist and
    // in the Android manifest. `hold://` is registered on neither platform, so
    // it opened nothing and every invite fell through to the store, code lost.
    window.location.href = `hihodl://invite/${code}`;

    // Fallback: after 1.5s, redirect to the appropriate store
    const timer = setTimeout(() => {
      const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
      const isAndroid = /Android/.test(navigator.userAgent);

      if (isIOS) {
        window.location.href = withStoreAttribution(APP_STORE_URL);
      } else if (isAndroid) {
        window.location.href = withStoreAttribution(PLAY_STORE_URL);
      } else {
        // Desktop fallback — go to homepage
        window.location.href = "https://hihodl.xyz";
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [code]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0A1929",
        color: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: 24,
        textAlign: "center",
      }}
    >
      <div style={{ marginBottom: 24 }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="24" fill="#FFB703" />
          <text
            x="24"
            y="30"
            textAnchor="middle"
            fill="#0A1929"
            fontSize="20"
            fontWeight="900"
          >
            H
          </text>
        </svg>
      </div>
      <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>
        {partnerName
          ? groupLink
            ? `${partnerName} invited you to a trip on HOLD`
            : `${partnerName} invited you to HOLD`
          : groupLink
            ? isTrip
              ? "You\u2019re invited to a trip on HOLD"
              : "You\u2019re invited to a group on HOLD"
            : "You\u2019ve been invited to HOLD"}
      </h1>
      <p
        style={{
          fontSize: 16,
          color: "rgba(255,255,255,0.6)",
          marginBottom: 32,
          maxWidth: 400,
        }}
      >
        {groupLink && isTrip && tripStore ? (
          <>
            Get HOLD and sign in. Your ask to join goes on its own, and
            you&rsquo;re in the trip once they say yes.
          </>
        ) : groupLink && isTrip ? (
          <>
            Three steps, and you&rsquo;re asking to join:
            <ol style={{ textAlign: "left", margin: "16px auto 0", paddingLeft: 22, maxWidth: 320, lineHeight: 1.7, color: "#fff" }}>
              <li>Get HOLD with the buttons below.</li>
              <li>Open it and sign in.</li>
              <li>
                Come back to <strong>this page</strong> and tap Ask to join.
              </li>
            </ol>
            <span style={{ display: "block", marginTop: 12 }}>Keep this page open. You&rsquo;re in the trip once they say yes.</span>
          </>
        ) : groupLink ? (
          <>
            Split the bill and pay your share in dollars, straight from your
            phone. Get HOLD, then come back to this page and tap Open the group.
          </>
        ) : partnerName ? (
          <>
            Book stays, flights and eSIMs at HOLD&rsquo;s prices, earn HiPoints
            on every stay, and pay in dollars straight from your phone.
          </>
        ) : (
          <>
            Your friend invited you to join HOLD, the gasless stablecoin wallet.
            Book a stay of $100, or invest $100 in Savings and keep it for 30
            days, within 90 days, and you both get HiPoints.
          </>
        )}
      </p>
      {groupLink ? (
        <a
          href={groupLink}
          style={{
            padding: "14px 28px",
            backgroundColor: "#FFB703",
            borderRadius: 14,
            color: "#0A1929",
            textDecoration: "none",
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          {isTrip ? "Ask to join" : "Open the group"}
        </a>
      ) : (
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>
          Redirecting to the app...
        </p>
      )}
      <div style={{ marginTop: 32, display: "flex", gap: 16 }}>
        <a
          href={tripStore ?? APP_STORE_URL}
          style={{
            padding: "12px 24px",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 12,
            color: "#fff",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          App Store
        </a>
        <a
          href={tripStore ?? PLAY_STORE_URL}
          style={{
            padding: "12px 24px",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 12,
            color: "#fff",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Google Play
        </a>
      </div>
    </div>
  );
}
