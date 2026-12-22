import type { ListBlock, ListItemView, ListOptionView } from "@/lib/pages/types";

import { DIM, SUB, type Look } from "./shared";

/**
 * A list page's section (Alex, 22-Dec-2026: "Alfombra 2000 es clicable porque
 * el enlace está por detrás… una pil que ponga open"): what is needed, each
 * thing's options, and which one was chosen.
 *
 * - An item with options folds open in place (<details>), so the whole list
 *   stays one link: "Pastel" opens onto the bakeries found for it.
 * - An option's real name is the link, in the link ink, with a small white
 *   Open pill beside it. Never a bare address.
 * - The chosen option shows on the item's line while it is folded.
 *
 * Readers only read: nothing here changes the list (the maker does that in
 * HOLD). Links open in a new tab, without a Referer, never followed by search
 * engines.
 */
export function List({ block, mood }: { block: ListBlock } & Look) {
  const items = (Array.isArray(block.items) ? block.items : []).filter((it) => it && typeof it.title === "string");
  if (!items.length) return null;
  return (
    <ul data-build className={mood === "bold" ? "border-t-2 border-[var(--ink)]" : "border-t border-[var(--line)]"}>
      {items.map((it) => (
        <li key={it.id} className="border-b border-[var(--hair)]">
          {it.options?.length ? <Folding item={it} mood={mood} openLabel={block.openLabel} /> : <Row item={it} mood={mood} />}
        </li>
      ))}
    </ul>
  );
}

const titleLook = (mood: Look["mood"]) => (mood === "bold" ? "text-[19px] font-black tracking-[-0.02em]" : mood === "editorial" ? "pg-serif text-[22px]" : "text-[16.5px] font-bold");

/** needed: an empty ring. chosen: a ring with a dot. done: a filled check. */
function StatusMark({ item }: { item: ListItemView }) {
  if (item.status === "done") {
    return (
      <span aria-hidden className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[var(--solid)] text-[color:var(--on-solid)]">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
    );
  }
  return (
    <span aria-hidden className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-[1.5px] border-[var(--chip-line)]">
      {item.status === "chosen" ? <span className="h-[10px] w-[10px] rounded-full bg-[var(--ink)]" /> : null}
    </span>
  );
}

function Head({ item, mood, picked }: { item: ListItemView; mood: Look["mood"]; picked?: ListOptionView | null }) {
  return (
    <>
      <StatusMark item={item} />
      <span className="min-w-0 flex-1">
        <span dir="auto" className={`block ${titleLook(mood)} ${item.status === "done" ? "text-[color:var(--sub)]" : ""}`}>
          {item.title}
        </span>
        {picked ? (
          <span dir="auto" className={`mt-0.5 block truncate text-[13.5px] font-semibold ${SUB}`}>
            {picked.name}
            {picked.price ? ` · ${picked.price}` : ""}
          </span>
        ) : item.note ? (
          <span dir="auto" className={`mt-0.5 block text-[13.5px] font-medium leading-[19px] ${SUB}`}>
            {item.note}
          </span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-0.5 text-end">
        {item.budget ? <span className={`pg-tab text-[14px] font-bold`}>{item.budget}</span> : null}
        <span className={`text-[11.5px] font-extrabold uppercase tracking-[0.1em] ${DIM}`}>{item.statusLabel}</span>
      </span>
    </>
  );
}

function Row({ item, mood }: { item: ListItemView } & Look) {
  return (
    <div className="flex items-start gap-3 py-4">
      <Head item={item} mood={mood} />
    </div>
  );
}

function Folding({ item, mood, openLabel }: { item: ListItemView; openLabel: string } & Look) {
  const picked = item.options.find((o) => o.chosen) ?? null;
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-start gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <Head item={item} mood={mood} picked={picked} />
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={`mt-1 shrink-0 transition-transform duration-200 group-open:rotate-180 ${DIM}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      {item.note && picked ? (
        <p dir="auto" className={`-mt-1 mb-3 ps-[34px] text-[13.5px] font-medium leading-[19px] ${SUB}`}>
          {item.note}
        </p>
      ) : null}
      <ul className="mb-4 ms-[34px] flex flex-col gap-2">
        {item.options.map((o) => (
          <Option key={o.id} option={o} openLabel={openLabel} />
        ))}
      </ul>
    </details>
  );
}

function Option({ option, openLabel }: { option: ListOptionView; openLabel: string }) {
  const meta = [option.store, option.price].filter(Boolean).join(" · ");
  const link = option.url && option.url.startsWith("https://") ? option.url : null;
  return (
    <li className={`flex items-center gap-3 rounded-[18px] border p-2.5 pe-3 ${option.chosen ? "border-[var(--ink)] bg-[var(--card)]" : "border-[var(--line)] bg-[var(--chip)]"}`}>
      {option.imageUrl && option.imageUrl.startsWith("https://") ? (
        // eslint-disable-next-line @next/next/no-img-element -- a store's own photo, any host: next/image would need every host listed
        <img src={option.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-12 w-12 shrink-0 rounded-[12px] bg-white object-cover" />
      ) : null}
      <span className="min-w-0 flex-1">
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer nofollow" dir="auto" className="block truncate text-[15px] font-bold text-[color:var(--pg-link)] underline-offset-[3px] hover:underline">
            {option.name}
          </a>
        ) : (
          <span dir="auto" className="block truncate text-[15px] font-bold">
            {option.name}
          </span>
        )}
        {meta ? <span className={`pg-tab mt-0.5 block truncate text-[13px] font-semibold ${SUB}`}>{meta}</span> : null}
      </span>
      {option.chosen ? (
        <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--solid)] text-[color:var(--on-solid)]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      ) : null}
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer nofollow"
          tabIndex={-1}
          aria-hidden
          className="inline-flex h-8 shrink-0 items-center rounded-full border border-[var(--line)] bg-white px-3.5 text-[13px] font-extrabold text-[#0F0F1A] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.10)] transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          {openLabel}
        </a>
      ) : null}
    </li>
  );
}
