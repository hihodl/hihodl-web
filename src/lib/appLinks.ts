/**
 * Every store link on the site. Import from here — do not inline store URLs.
 *
 * The Android package and the iOS bundle identifier are NOT the same string
 * (app.json declares `com.sayhihodl.hihodlai` for Android and
 * `com.sayhihodl.hihodlyes` for iOS). Using the iOS one on Play returns a 404.
 */

/** The App Store id of HOLD for iPhone (the smart app banner's `app-id`). */
export const IOS_APP_ID = "6755203065";

export const APP_STORE_URL =
  "https://apps.apple.com/nl/app/hihodl-stablecoin-wallet/id6755203065?l=en-GB";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.sayhihodl.hihodlai";

/**
 * UA-sniffing redirector. Sends iPhone and Android to their own store, but
 * 302s Windows and Linux desktop straight to Google Play — so it is only safe
 * on surfaces we already know are mobile. Desktop CTAs use DOWNLOAD_ANCHOR.
 */
export const SMART_LINK_URL = "https://go.hihodl.xyz/app";

/** The homepage section holding both store badges. Absolute so it also resolves from /faq. */
export const DOWNLOAD_ANCHOR = "/#download";

/**
 * HOLD's AppsFlyer OneLink, when one is set (NEXT_PUBLIC_ONELINK_URL, e.g.
 * https://hold.onelink.me/AbCd). Through it a store install keeps what the
 * link carried: the app reads deep_link_value (the referral) and
 * deep_link_sub1 (a trip's ask to join) on its first launch.
 */
export const ONELINK_URL: string | null = process.env.NEXT_PUBLIC_ONELINK_URL?.trim() || null;

/** The OneLink for an invite that carries a trip's page token, or null without one. */
export function oneLinkForTrip(referral: string, tripToken: string): string | null {
  if (!ONELINK_URL) return null;
  const q = new URLSearchParams({ deep_link_value: referral, deep_link_sub1: `trip:${tripToken}`, pid: "hold_web", c: "trip_join" });
  return `${ONELINK_URL}?${q.toString()}`;
}
