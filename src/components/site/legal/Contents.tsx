"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/site/home/Icon";
import { CONTENTS_KEY } from "./contents-state";
import styles from "./legal.module.css";

export type ContentsItem = { id: string; title: string };

/**
 * Heads the list on a laptop and opens and closes it, staying where it is. The text gets wider or narrower, so
 * the line at the top of the window is put back where the reader had it.
 */
export function ContentsToggle() {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(true);
  const root = () => ref.current?.closest<HTMLElement>(".trip");
  useEffect(() => setOpen(root()?.dataset.contents !== "closed"), []);

  const toggle = () => {
    const el = root();
    if (!el) return;
    const line = [...el.querySelectorAll<HTMLElement>("article h2, article h3, article p, article li")].find(
      (n) => n.getBoundingClientRect().bottom > 80,
    );
    const before = line?.getBoundingClientRect().top ?? 0;
    const next = !open;
    if (next) delete el.dataset.contents;
    else el.dataset.contents = "closed";
    if (line && window.scrollY > 0) window.scrollBy({ top: line.getBoundingClientRect().top - before, behavior: "instant" });
    setOpen(next);
    try {
      localStorage.setItem(CONTENTS_KEY, next ? "open" : "closed");
    } catch {
      // Private browsing: it lasts until the page is closed.
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={open}
      aria-controls="contents"
      onClick={toggle}
      className={`${styles.toggle} inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-[12px] px-3 text-[15px] font-medium`}
    >
      {/* A page with its side column: filled while the list shows. */}
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <rect x="2.75" y="3.75" width="14.5" height="12.5" rx="3" />
        <path d="M8 3.75v12.5" />
        <path className={styles.filled} d="M8 3.75H5.75a3 3 0 0 0-3 3v6.5a3 3 0 0 0 3 3H8z" fill="currentColor" stroke="none" />
      </svg>
      Contents
    </button>
  );
}

/** On a phone: one closed row above the text. */
export function ContentsRow({ items }: { items: ContentsItem[] }) {
  const details = useRef<HTMLDetailsElement | null>(null);
  return (
    <details ref={details} className="group mb-12 rounded-[20px] border border-[color:var(--line)] bg-[var(--card)] px-5 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[17px] font-medium text-[color:var(--ink)] [&::-webkit-details-marker]:hidden">
        On this page
        <Icon name="chevron" size={18} className="text-[color:var(--sub)] transition-transform duration-180 group-open:rotate-180" />
      </summary>
      <ul className="border-t border-[color:var(--line)] py-2">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              onClick={() => {
                if (details.current) details.current.open = false;
              }}
              className="block py-2.5 text-[16px] leading-[1.35] text-[color:var(--read)]"
            >
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** On a laptop: beside the text, marking the section being read. */
export function Contents({ items }: { items: ContentsItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let now = items[0]?.id;
      for (const { id } of items) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 140) now = id;
      }
      setActive(atEnd ? items[items.length - 1]?.id : now);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Keep the marked row in view when the list is taller than the window.
  useEffect(() => {
    const box = list.current;
    const row = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!box || !row) return;
    const top = row.offsetTop - box.offsetTop;
    if (top < box.scrollTop || top + row.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTop = top - box.clientHeight / 2;
    }
  }, [active]);

  return (
      <nav ref={list} id="contents" aria-label="On this page" className={styles.contents}>
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "true" : undefined}
                className={`block rounded-[12px] px-3 py-2 text-[15px] leading-[1.35] ${
                  active === i.id ? "bg-[var(--chip)] font-medium text-[color:var(--ink)]" : "text-[color:var(--read)] hover:text-[color:var(--ink)]"
                }`}
              >
                {i.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
  );
}
