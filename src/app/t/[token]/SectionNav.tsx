"use client";

import { useEffect, useRef, useState } from "react";

/** The page's sections, with the one being read marked. Plain links: they work before this runs. */
export function SectionNav({ label, sections }: { label: string; sections: Array<{ id: string; title: string }> }) {
  const [at, setAt] = useState(sections[0]?.id);
  const list = useRef<HTMLUListElement>(null);
  const ids = sections.map((s) => s.id).join(" ");

  useEffect(() => {
    const els = ids.split(" ").map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    let frame = 0;
    const read = () => {
      frame = 0;
      // The last one whose top has passed under the bar; at the very end, the last one, however short.
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && window.scrollY > 0;
      const passed = els.filter((e) => e.getBoundingClientRect().top <= 120);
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

  // The marked one stays in sight on a narrow screen. Only the bar moves, never the page.
  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLElement>('[aria-current="true"]');
    const bar = ul?.parentElement;
    if (!a || !bar) return;
    const b = bar.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    if (r.left < b.left + 16) bar.scrollBy({ left: r.left - b.left - 16 });
    else if (r.right > b.right - 16) bar.scrollBy({ left: r.right - b.right + 16 });
  }, [at]);

  return (
    <nav aria-label={label} className="sticky top-0 z-10 -mx-4 mt-3 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
      <ul ref={list} className="flex w-max gap-2">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={s.id === at ? "true" : undefined}
              className="flex h-10 items-center rounded-[20px] border border-[var(--chip-line)] bg-[var(--pill)] px-4 text-[14px] font-bold backdrop-blur-xl transition-colors duration-150 active:opacity-70 aria-[current=true]:border-transparent aria-[current=true]:bg-[var(--solid)] aria-[current=true]:text-[color:var(--on-solid)]"
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
