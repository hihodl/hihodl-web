"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/site/home/Icon";

export type ContentsItem = { id: string; title: string };

/**
 * The list of contents. On a laptop it stays beside the text and marks the
 * section being read; on a phone it is one closed row above the text.
 */
export function Contents({ items }: { items: ContentsItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const details = useRef<HTMLDetailsElement | null>(null);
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
    <>
      <details ref={details} className="group mb-12 rounded-[20px] bg-[#F4F5F7] px-5 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[17px] font-medium text-[#0F0F1A] [&::-webkit-details-marker]:hidden">
          On this page
          <Icon name="chevron" size={18} className="text-black/50 transition-transform duration-180 group-open:rotate-180" />
        </summary>
        <ul className="border-t border-black/[0.08] py-2">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                onClick={() => {
                  if (details.current) details.current.open = false;
                }}
                className="block py-2.5 text-[16px] leading-[1.35] text-[#3F4A55]"
              >
                {i.title}
              </a>
            </li>
          ))}
        </ul>
      </details>

      <nav ref={list} aria-label="On this page" className="sticky top-28 hidden max-h-[calc(100dvh-9rem)] self-start overflow-y-auto lg:block">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "true" : undefined}
                className={`block py-1.5 text-[15px] leading-[1.35] transition-colors duration-180 ${
                  active === i.id ? "font-medium text-[#0F0F1A]" : "text-[#5F6975] hover:text-[#0F0F1A]"
                }`}
              >
                {i.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
