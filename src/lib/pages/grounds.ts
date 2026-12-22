/**
 * What a shared page sits on (Alex, 22-Dec-2026): one of the app's own
 * backgrounds, never a photo. HiChat's Lake unless the page's maker picked
 * another in the app. Readers can't change it; they only switch HOLD / Light /
 * Dark for themselves (ThemeSwitch).
 *
 * Mirrors of the wallet, keep in step:
 *   gradients  src/features/chatBackgrounds/chatGradients.ts CHAT_GRADIENTS
 *   colours    src/theme/vaultGradients.ts EXTENDED_GRADIENT_OPTIONS heads,
 *              drawn as dashboard-v2/constants.ts panelStopsFor (each head
 *              deepened toward brand navy #023047)
 * The server only names them (backend services/pages/money-page.ts readGround).
 */

export type PageGround = { kind: "gradient"; id: string } | { kind: "colour"; id: string };

const SHAPE = [0, 30, 55, 72, 100] as const;

export const GROUND_GRADIENTS: Readonly<Record<string, readonly [string, string, string, string, string]>> = {
  lake: ["#15304A", "#2A4864", "#4F6478", "#5C6B79", "#3E4955"],
  night: ["#0E1630", "#1F2B52", "#3E4C78", "#56607F", "#2E3448"],
  dusk: ["#2A1E45", "#47335F", "#7A5A7E", "#8E6F84", "#4A3C52"],
  pine: ["#10302B", "#1F4A40", "#466A5C", "#5A7568", "#38483F"],
  sand: ["#3A2618", "#5A3D27", "#8A6A4C", "#97806A", "#4E4338"],
  ember: ["#3A1617", "#5A2A26", "#875046", "#93695E", "#4D3936"],
};

export const GROUND_COLOURS: Readonly<Record<string, readonly [number, number, number]>> = {
  violet: [120, 60, 200],
  aqua: [31, 162, 255],
  mint: [0, 191, 143],
  sunset: [255, 140, 50],
  gold: [186, 139, 2],
  beige: [156, 122, 91],
  rose: [255, 100, 130],
  indigo: [60, 80, 220],
  slate: [148, 163, 184],
  lime: [121, 159, 12],
  forest: [30, 150, 0],
  magenta: [218, 34, 255],
  fuchsia: [236, 0, 140],
};

const NAVY = [2, 48, 71] as const;
const hex2 = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
/** The wallet's deepen(): the hue darkened by `f`, then mixed toward navy by `tint`. */
const deepen = (c: readonly number[], f: number, tint: number) => `#${[0, 1, 2].map((i) => hex2(c[i] * f * (1 - tint) + NAVY[i] * tint)).join("")}`;

/** The ramp a colour is drawn as: the account panel's, top to bottom. */
export function colourStops(id: string): readonly [string, string, string] | null {
  const c = GROUND_COLOURS[id];
  return c ? [deepen(c, 0.7, 0), deepen(c, 0.46, 0.08), deepen(c, 0.34, 0.16)] : null;
}

/** The ground's top colour, for the browser's theme-color and the cover's second tone. */
export function groundTop(g: PageGround | null | undefined): string {
  if (g?.kind === "colour") return colourStops(g.id)?.[0] ?? GROUND_GRADIENTS.lake[0];
  return (g?.kind === "gradient" && GROUND_GRADIENTS[g.id]?.[0]) || GROUND_GRADIENTS.lake[0];
}

/** The CSS background of a ground. Anything unknown is Lake. */
export function groundCss(g: PageGround | null | undefined): string {
  if (g?.kind === "colour") {
    const s = colourStops(g.id);
    if (s) return `linear-gradient(180deg,${s[0]} 0%,${s[1]} 50%,${s[2]} 100%)`;
  }
  const stops = (g?.kind === "gradient" && GROUND_GRADIENTS[g.id]) || GROUND_GRADIENTS.lake;
  return `linear-gradient(180deg,${stops.map((c, i) => `${c} ${SHAPE[i]}%`).join(",")})`;
}

/** The colour the page's foot settles on, under the fixed gradient. */
export function groundFoot(g: PageGround | null | undefined): string {
  if (g?.kind === "colour") return colourStops(g.id)?.[2] ?? GROUND_GRADIENTS.lake[4];
  return ((g?.kind === "gradient" && GROUND_GRADIENTS[g.id]) || GROUND_GRADIENTS.lake)[4];
}
