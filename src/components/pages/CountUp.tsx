"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * A number that counts up to its value when its piece of the page builds in.
 * It ends on the exact string the server sent: the in-between frames are only
 * a picture of the count, drawn in the same format (sign, symbol, separators,
 * decimals). Without motion, or a value with no number in it, it is just the
 * string. Screen readers get the value once.
 */
export function CountUp({ value, className, style }: { value: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const host = ref.current?.closest<HTMLElement>("[data-build]");
    const root = ref.current?.closest<HTMLElement>(".pg");
    const plan = countPlan(value);
    if (!host || !plan || !root?.classList.contains("pg-anim") || host.hasAttribute("data-built")) return;
    setShown(plan(0));
    let raf = 0;
    let end = 0;
    const start = () => {
      // The last frame is the exact value even when frames are held back (a tab in the background).
      end = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        setShown(value);
      }, 1300);
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1200);
        if (p >= 1) return setShown(value);
        setShown(plan(1 - (1 - p) ** 4));
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    host.addEventListener("pg:built", start, { once: true });
    return () => {
      host.removeEventListener("pg:built", start);
      cancelAnimationFrame(raf);
      clearTimeout(end);
      setShown(value);
    };
  }, [value]);
  return (
    <span className={className} style={style}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>
        {shown}
      </span>
    </span>
  );
}

/**
 * How to draw `value` part of the way to its number. Finds the first run of
 * digits ("1,234.56", "1.234,56", "12 345,6" with Intl's spaces), tells the
 * decimal mark from the grouping one, and redraws the run in that format.
 */
export function countPlan(value: string): ((p: number) => string) | null {
  const m = /\d(?:[\d.,'\u00a0\u202f\u2009 ]*\d)?/.exec(value);
  if (!m) return null;
  const run = m[0];
  const seps = [...run.matchAll(/\D/g)];
  let dec = -1;
  const last = seps[seps.length - 1];
  if (last && (last[0] === "." || last[0] === ",")) {
    const after = run.length - (last.index ?? 0) - 1;
    const mixed = seps.some((s) => s[0] !== last[0]);
    if (after !== 3 || mixed) dec = last.index ?? -1;
  }
  const intPart = dec < 0 ? run : run.slice(0, dec);
  const decimals = dec < 0 ? 0 : run.length - dec - 1;
  const group = intPart.match(/\D/)?.[0] ?? null;
  const mark = dec < 0 ? "" : run[dec];
  const target = Number(`${intPart.replace(/\D/g, "")}.${dec < 0 ? "0" : run.slice(dec + 1)}`);
  if (!Number.isFinite(target)) return null;
  const head = value.slice(0, m.index);
  const tail = value.slice(m.index + run.length);
  return (p: number) => {
    const [i, d = ""] = (target * p).toFixed(decimals).split(".");
    const grouped = group ? i.replace(/\B(?=(\d{3})+(?!\d))/g, group) : i;
    return `${head}${grouped}${decimals ? mark + d : ""}${tail}`;
  };
}
