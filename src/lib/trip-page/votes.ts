/**
 * Voting from a trip's page in the browser: the random key that is "you" on
 * this trip, and your first name, kept in this browser only. Pure but for
 * localStorage; the server keeps only the key's hash.
 */
const KEY = "hold-trip-voter";
const NAME = "hold-trip-name";

/** 32 random bytes, base64url: what the backend takes as a voter. */
export function voterKey(): string {
  try {
    const kept = localStorage.getItem(KEY);
    if (kept && /^[A-Za-z0-9_-]{43}$/.test(kept)) return kept;
  } catch {
    // Private mode: a key for this visit only.
  }
  const b = crypto.getRandomValues(new Uint8Array(32));
  const key = btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  try {
    localStorage.setItem(KEY, key);
  } catch {}
  return key;
}

export function keptName(): string | null {
  try {
    return localStorage.getItem(NAME);
  } catch {
    return null;
  }
}
export function keepName(name: string): void {
  try {
    localStorage.setItem(NAME, name);
  } catch {}
}

/** The refs this browser voted for on one trip, so the buttons say so after a reload. */
const mineKey = (token: string) => `hold-trip-votes:${token.slice(0, 12)}`;
export function keptMine(token: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(mineKey(token)) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
export function keepMine(token: string, refs: readonly string[]): void {
  try {
    localStorage.setItem(mineKey(token), JSON.stringify(refs));
  } catch {}
}
