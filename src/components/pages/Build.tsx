"use client";

import { useEffect, useRef } from "react";

/** Each piece rises this long after the one before it. */
const STEP = 120;

/**
 * Builds the page in: every `data-build` piece, as it comes into view, one
 * after another in the order of the page, once. Draws nothing. The piece gets
 * `data-built` and a `pg:built` event (CountUp starts on it). Off when the
 * page has no motion (reduced motion, see MOTION_ON).
 */
export function Build() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>(".pg");
    if (!root || !root.classList.contains("pg-anim")) return;
    root.classList.add("pg-live");
    const timers: number[] = [];
    let free = 0;
    const build = (el: HTMLElement) => {
      el.dataset.built = "";
      el.dispatchEvent(new CustomEvent("pg:built"));
    };
    const io = new IntersectionObserver(
      (entries) => {
        const come = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        come.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        for (const el of come) {
          io.unobserve(el);
          const now = performance.now();
          const at = Math.max(now, free);
          free = at + STEP;
          timers.push(window.setTimeout(() => build(el), at - now));
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll<HTMLElement>("[data-build]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);
  return <span ref={ref} hidden />;
}
