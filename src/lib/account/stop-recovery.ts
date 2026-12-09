/**
 * Stopping a phone recovery from the account's inbox (TECH-652).
 *
 * When someone proves an account's verified number and asks to get back in,
 * the login email gets `hihodl.xyz/account/stop-recovery?t=<token>`. The
 * attempt goes through after 48 hours unless the owner stops it here or in
 * the app.
 *
 * Opening the link never stops anything (mail scanners open links): only a
 * press of "This wasn't me" sends
 *
 *   POST /phone-recovery/stop { token } → { stopped: true } | 404 (already over)
 *
 * Public route, no sign-in: the token is the proof. It goes in the body, never
 * a URL, with no Referer.
 */

import { API_BASE } from "@/lib/ad-space/config";
import { CheckoutError, apiRequest } from "@/lib/ad-space/checkout-client";

export { tokenFrom } from "./undo-email";

export type StopNote = "again" | "later";

export type StopView =
  | { kind: "ask"; busy: boolean; note: StopNote | null }
  | { kind: "done" }
  /** Already stopped, already over, or not a link of ours: nothing to do here. */
  | { kind: "gone" }
  | { kind: "invalid" };

/** The view for a failed stop, from the one it was pressed on. */
export function viewFromStopError(e: unknown, from: Extract<StopView, { kind: "ask" }>): StopView {
  const status = e instanceof CheckoutError ? e.status : 0;
  if (status === 404) return { kind: "gone" };
  if (status === 400) return { kind: "invalid" };
  return { ...from, busy: false, note: status === 429 ? "later" : "again" };
}

export function stopRecovery(token: string): Promise<{ stopped?: unknown }> {
  return apiRequest<{ stopped?: unknown }>(`${API_BASE}/phone-recovery/stop`, { json: { token }, referrerPolicy: "no-referrer" });
}
