import { groundCss, groundFoot, type PageGround } from "@/lib/pages/grounds";

/**
 * Every colour of a shared page, trip or Pages, and of Privacy and Terms
 * (components/site/legal), in three
 * looks the reader picks for themselves:
 *   HOLD   the default: the page's ground (HiChat's Lake unless its maker
 *          picked another), white ink, glass cards
 *   light  Apple's #F5F5F7 ground, #1D1D1F ink, white cards
 *   dark   Apple's #1D1D1F ground, #F5F5F7 ink, #2C2C2E cards
 * The one thing to do is a white button with dark ink in all three (parts.tsx CTA), as in HiChat.
 */
export const PALETTE = `
.trip{--veil:10,25,41;--ink:#fff;--sub:#D5DCE3;--dim:#A9B8C4;--card:rgba(13,24,32,.5);--line:rgba(255,255,255,.14);--hair:rgba(255,255,255,.10);--chip:rgba(255,255,255,.14);--chip-line:rgba(255,255,255,.26);--solid:#fff;--on-solid:#0a1929;--bar:rgba(13,24,32,.55);color-scheme:dark}
.trip[data-theme=light]{--veil:29,29,31;--ink:#1D1D1F;--sub:#6E6E73;--dim:#86868B;--card:#FFFFFF;--line:rgba(0,0,0,.08);--hair:rgba(0,0,0,.06);--chip:rgba(0,0,0,.05);--chip-line:rgba(0,0,0,.12);--solid:#1D1D1F;--on-solid:#F5F5F7;--bar:rgba(245,245,247,.82);--ground:#F5F5F7;--mesh:#F5F5F7;color-scheme:light}
.trip[data-theme=dark]{--veil:0,0,0;--ink:#F5F5F7;--sub:#A1A1A6;--dim:#86868B;--card:#2C2C2E;--line:rgba(255,255,255,.10);--hair:rgba(255,255,255,.07);--chip:rgba(255,255,255,.10);--chip-line:rgba(255,255,255,.20);--solid:#F5F5F7;--on-solid:#1D1D1F;--bar:rgba(29,29,31,.82);--ground:#1D1D1F;--mesh:#1D1D1F;color-scheme:dark}
`;
/** The HOLD look's ground: the page's own, Lake unless its maker picked another. */
export const holdGround = (g: PageGround | null | undefined) => `.trip{--ground:${groundFoot(g)};--mesh:${groundCss(g)}}`;
