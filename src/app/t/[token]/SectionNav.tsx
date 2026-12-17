"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

/** Where a section has to be for it to be the one being read: just under the bar. */
const PASSED = 120;
/** Longer than any smooth scroll: after it the bar follows the page again. */
const ARRIVED_MS = 900;

/**
 * The one bar of a shared trip: its sections in a single strip of glass, the
 * one being read marked, light or dark at the end. It stays on top and moves
 * sideways on a phone. Plain links, so it works before this runs.
 */
export function SectionNav({ label, sections, children }: { label: string; sections: Array<{ id: string; title: string }>; children?: ReactNode }) {
  const [at, setAt] = useState(sections[0]?.id);
  const [mark, setMark] = useState<{ left: number; width: number } | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const goingTo = useRef(0);
  const ids = sections.map((s) => s.id).join(" ");

  useEffect(() => {
    const els = ids.split(" ").map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    let frame = 0;
    const read = () => {
      frame = 0;
      // On the way to the one they tapped, the ones it passes over are not being read.
      if (Date.now() < goingTo.current) return;
      // The last one whose top has passed under the bar; at the very end, the last one, however short.
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && window.scrollY > 0;
      const passed = els.filter((e) => e.getBoundingClientRect().top <= PASSED);
      setAt((end ? els[els.length - 1] : passed[passed.length - 1] ?? els[0])?.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  // The mark goes to the one being read, and the strip keeps it in sight. Only the strip moves, never the page.
  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const place = () => {
      const a = ul.querySelector<HTMLElement>('[aria-current="true"]');
      if (a) setMark({ left: a.offsetLeft, width: a.offsetWidth });
    };
    place();
    const a = ul.querySelector<HTMLElement>('[aria-current="true"]');
    const strip = ul.parentElement;
    if (a && strip) {
      const b = strip.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      const by = r.left < b.left + 24 ? r.left - b.left - 24 : r.right > b.right - 40 ? r.right - b.right + 40 : 0;
      if (by) strip.scrollBy({ left: by, behavior: calm() ? "auto" : "smooth" });
    }
    const sizes = new ResizeObserver(place);
    sizes.observe(ul);
    return () => sizes.disconnect();
  }, [at, ids]);

  const go = (e: MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    goingTo.current = calm() ? 0 : Date.now() + ARRIVED_MS;
    setAt(id);
    el.scrollIntoView({ behavior: calm() ? "auto" : "smooth" });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <nav
      aria-label={label}
      className="sticky top-[max(8px,env(safe-area-inset-top))] z-10 flex h-[52px] items-center rounded-[26px] border border-[var(--chip-line)] bg-[var(--bar)] shadow-[0_8px_28px_rgba(0,0,0,0.16)] backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="min-w-0 flex-1 overflow-x-auto [mask-image:linear-gradient(to_right,#000_calc(100%-24px),transparent)] [scrollbar-width:none] rtl:[mask-image:linear-gradient(to_left,#000_calc(100%-24px),transparent)] [&::-webkit-scrollbar]:hidden">
        <ul ref={list} className="relative flex w-max pe-6 ps-[5px]">
          {mark ? (
            <li
              aria-hidden
              role="presentation"
              style={{ width: mark.width, transform: `translateX(${mark.left}px)` }}
              className="pointer-events-none absolute left-0 top-0 h-10 rounded-[20px] bg-[var(--solid)] transition-[transform,width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
            />
          ) : null}
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={(e) => go(e, s.id)}
                aria-current={s.id === at ? "true" : undefined}
                className={`relative flex h-10 items-center whitespace-nowrap rounded-[20px] px-3.5 text-[14px] font-bold text-[color:var(--sub)] transition-colors duration-150 hover:text-[color:var(--ink)] active:opacity-70 aria-[current=true]:text-[color:var(--on-solid)] ${mark ? "" : "aria-[current=true]:bg-[var(--solid)]"}`}
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {children ? <div className="flex shrink-0 items-center border-s border-[var(--line)] pe-1 ps-0.5">{children}</div> : null}
    </nav>
  );
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
