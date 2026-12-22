/**
 * How a reader sees a shared page, trip or Pages (Alex, 22-Dec-2026): HOLD is
 * the page's own ground and the default; Light and Dark are Apple's #F5F5F7
 * and #1D1D1F. Kept on this browser only.
 *
 * A new key: before 22-Dec "hold.trip.theme" held "dark" for HOLD's blue, which
 * would now read as the plain dark. Only its "light" is carried over.
 */
export const THEME_KEY = "hold.page.look";
export const OLD_THEME_KEY = "hold.trip.theme";

export type Look = "hold" | "light" | "dark";
export const readLook = (v: unknown): Look => (v === "light" || v === "dark" ? v : "hold");

/** Runs before anything is drawn, so a page kept Light or Dark never flashes HOLD. */
export const REMEMBER_LOOK = `try{var s=localStorage,v=s.getItem(${JSON.stringify(THEME_KEY)})||(s.getItem(${JSON.stringify(OLD_THEME_KEY)})==="light"?"light":"");if(v==="light"||v==="dark")document.currentScript.parentElement.dataset.theme=v}catch(e){}`;
