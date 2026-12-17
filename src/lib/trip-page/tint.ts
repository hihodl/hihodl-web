/**
 * A shared trip's own colours, from the tone of its photo. Pure, like view.ts.
 *
 * Each shade is set by how much light it gives (WCAG luminance), not by HSL
 * lightness: yellow and blue at the same lightness are not equally bright,
 * and the words on top have to be as easy to read over any photo.
 */

export interface Ground {
  ink: string;
  sub: string;
  dim: string;
  card: string;
  bar: string;
  solid: string;
  onSolid: string;
  top: string;
  middle: string;
  ground: string;
  /** Over the foot of the photo, under its white words: "r,g,b", dark in both. */
  veil: string;
}

/** A photo greyer than this has no tone to lend. */
const GREY = 0.06;

type Rgb = [number, number, number];

function rgbOf(hex: string): Rgb | null {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

const hexOf = (c: Rgb) => `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;

export function luminance(c: Rgb): number {
  const [r, g, b] = c.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(rgbOf(a)!), luminance(rgbOf(b)!)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

function hueOf([r, g, b]: Rgb): { h: number; s: number } {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const d = max - min;
  if (!d) return { h: 0, s: 0 };
  const l = (max + min) / 2;
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return { h: h * 60, s: d / (1 - Math.abs(2 * l - 1)) };
}

function hsl(h: number, s: number, l: number): Rgb {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [f(0), f(8), f(4)];
}

/** That hue and saturation, as bright as asked. */
function shade(h: number, s: number, light: number): Rgb {
  let low = 0;
  let high = 1;
  for (let n = 0; n < 16; n++) {
    const mid = (low + high) / 2;
    if (luminance(hsl(h, s, mid)) < light) low = mid;
    else high = mid;
  }
  return hsl(h, s, low);
}

/** Null when there is no tone to take: the page keeps HOLD's blue. */
export function groundOf(tint: string | null | undefined): { dark: Ground; light: Ground } | null {
  const rgb = typeof tint === "string" ? rgbOf(tint) : null;
  if (!rgb) return null;
  const { h, s: own } = hueOf(rgb);
  if (own < GREY) return null;
  const s = Math.min(Math.max(own, 0.2), 0.5);
  const at = (sat: number, light: number) => hexOf(shade(h, sat, light));
  const glass = (sat: number, light: number, alpha: number) => `rgba(${shade(h, sat, light).join(",")},${alpha})`;
  const veil = shade(h, s, 0.01).join(",");
  return {
    dark: {
      ink: "#ffffff",
      sub: at(s * 0.4, 0.64),
      dim: at(s * 0.4, 0.5),
      card: glass(s, 0.009, 0.6),
      bar: glass(s, 0.013, 0.72),
      solid: "#ffffff",
      onSolid: at(s, 0.01),
      top: at(s, 0.06),
      middle: at(s, 0.028),
      ground: at(s, 0.01),
      veil,
    },
    light: {
      ink: at(s, 0.012),
      sub: at(s * 0.6, 0.08),
      dim: at(s * 0.6, 0.11),
      card: "rgba(255,255,255,.82)",
      bar: "rgba(255,255,255,.78)",
      solid: at(s, 0.012),
      onSolid: "#ffffff",
      top: at(s, 0.7),
      middle: at(s, 0.81),
      ground: at(s, 0.89),
      veil,
    },
  };
}
