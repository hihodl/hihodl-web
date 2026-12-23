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
 * - The options stand side by side and are swiped (Alex, 23-Dec-2026: never a
 *   long column); an item still needed shows them without a tap. A hotel HOLD
 *   sells opens its sheet (`path`), to look at: it is booked in the app.
 * - The chosen option shows on the item's line while it is folded.
 *
 * Readers only read: nothing here changes the list (the maker does that in
 * HOLD). Links open in a new tab, without a Referer, never followed by search
 * engines.
 */
export function List({ block, mood, path }: { block: ListBlock; path?: string } & Look) {
  const items = (Array.isArray(block.items) ? block.items : []).filter((it) => it && typeof it.title === "string");
  if (!items.length) return null;
  return (
    <>
      {block.disclosure ? (
        <p dir="auto" className={`mb-4 text-[13px] font-medium leading-[18px] ${SUB}`}>
          {block.disclosure}
        </p>
      ) : null}
      <ul data-build className={mood === "bold" ? "border-t-2 border-[var(--ink)]" : "border-t border-[var(--line)]"}>
        {items.map((it) => (
          <li key={it.id} className="border-b border-[var(--hair)]">
            {it.options?.length ? <Folding item={it} mood={mood} openLabel={block.openLabel} path={path} /> : <Row item={it} mood={mood} />}
          </li>
        ))}
      </ul>
    </>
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

function Folding({ item, mood, openLabel, path }: { item: ListItemView; openLabel: string; path?: string } & Look) {
  const picked = item.options.find((o) => o.chosen) ?? null;
  return (
    <details className="group" open={item.status === "needed"}>
      <summary className="flex cursor-pointer list-none items-start gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <Head item={item} mood={mood} picked={picked} />
        <svg
          aria-hidden
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`mt-1 shrink-0 transition-transform duration-200 group-open:rotate-180 ${DIM}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      {item.note && picked ? (
        <p dir="auto" className={`-mt-1 mb-3 ps-[34px] text-[13.5px] font-medium leading-[19px] ${SUB}`}>
          {item.note}
        </p>
      ) : null}
      <ul className="-mx-4 mb-4 flex snap-x snap-mandatory scroll-px-4 gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {item.options.map((o) => (
          <Option key={o.id} option={o} openLabel={openLabel} path={path} />
        ))}
      </ul>
    </details>
  );
}

/** A category glyph for an option with no photo of its own (never a stock photo of something else). */
function Tile({ kind }: { kind: ListOptionView["kind"] }) {
  const d =
    kind === "place"
      ? "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21zM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6z"
      : kind === "product"
        ? "M6 7h12l-1 13H7L6 7zM9 7V5.5a3 3 0 0 1 6 0V7"
        : "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L11.5 6.8M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5";
  return (
    <span aria-hidden className={`grid h-[158px] w-full shrink-0 place-items-center bg-[var(--chip)] ${DIM}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

/**
 * One option as a small card that sells it (Alex, 22-Dec-2026: "véndemelo
 * más… que salga tipo Google Maps"): its photo (the store's product photo,
 * the place's own site preview or Wikimedia; never a stock photo), the name as
 * the link, what and where it is ("Pastelería · Alfama"), one line of its own
 * words, and how it is now ("Abierto · cierra a las 20:00"). Every line is
 * written by the server from a real source; no stars, since no source we may
 * show gives a rating.
 */
function Option({ option, openLabel, path }: { option: ListOptionView; openLabel: string; path?: string }) {
  const sheet = option.hotelId && path ? `${path}/stay/${encodeURIComponent(option.hotelId)}` : null;
  const link = option.url && option.url.startsWith("https://") ? option.url : null;
  const map = option.mapUrl && option.mapUrl.startsWith("https://") ? option.mapUrl : null;
  const what = [option.category, option.area ?? option.store, option.paidLabel && `(${option.paidLabel})`].filter(Boolean).join(" · ");
  // A paid link says which site it comes from (hihodl.xyz, never the page): Amazon does not allow hiding it.
  const out = option.paidLabel ? ({ rel: "noopener nofollow sponsored", referrerPolicy: "origin" } as const) : ({ rel: "noopener noreferrer nofollow" } as const);
  const photo = option.imageUrl && option.imageUrl.startsWith("https://") ? option.imageUrl : null;
  return (
    <li className={`relative flex w-[268px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border ${option.chosen ? "border-[var(--ink)] bg-[var(--card)]" : "border-[var(--line)] bg-[var(--chip)]"}`}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- a store's or a place's own photo, any host: next/image would need every host listed
        <img src={photo} alt="" loading="lazy" referrerPolicy="no-referrer" className={`h-[158px] w-full shrink-0 bg-white ${/logo/i.test(photo) ? "object-contain p-2" : "object-cover"}`} />
      ) : (
        <Tile kind={option.kind} />
      )}
      {photo && option.photoCredit ? <span className="absolute start-2 top-[138px] max-w-[250px] truncate text-[10px] font-semibold leading-[14px] text-white [text-shadow:0_0_3px_rgba(0,0,0,0.8)]">{option.photoCredit}</span> : null}
      <span className="flex min-w-0 flex-1 flex-col p-3.5">
        <span className="flex items-baseline gap-2">
          {sheet ? (
            <a href={sheet} dir="auto" className="line-clamp-2 min-w-0 flex-1 text-[15.5px] font-bold after:absolute after:inset-0">
              {option.name}
            </a>
          ) : link ? (
            <a href={link} target="_blank" {...out} dir="auto" className="line-clamp-2 min-w-0 flex-1 text-[15.5px] font-bold text-[color:var(--pg-link)] underline-offset-[3px] hover:underline">
              {option.name}
            </a>
          ) : (
            <span dir="auto" className="line-clamp-2 min-w-0 flex-1 text-[15.5px] font-bold">
              {option.name}
            </span>
          )}
          {option.price ? <span className="pg-tab shrink-0 text-[14.5px] font-extrabold">{option.price}</span> : null}
        </span>
        {what ? <span className={`mt-0.5 block truncate text-[13px] font-semibold ${SUB}`}>{what}</span> : null}
        {option.description ? (
          <span dir="auto" className={`mt-0.5 line-clamp-2 text-[13px] font-medium leading-[18px] ${SUB}`}>
            {option.description}
          </span>
        ) : null}
        {option.hours ? (
          <span className={`mt-1 flex items-start gap-1.5 text-[12.5px] font-bold leading-[17px] ${SUB}`}>
            <span aria-hidden className={`mt-[5px] h-[7px] w-[7px] shrink-0 rounded-full ${option.openNow ? "bg-[#34C759]" : "bg-[var(--chip-line)]"}`} />
            <span dir="auto">{option.hours}</span>
          </span>
        ) : null}
        <span className="mt-auto flex items-center justify-end gap-2 pt-2.5">
          {option.chosen ? (
            <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--solid)] text-[color:var(--on-solid)]">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          ) : null}
          {map && !sheet && !link ? (
            <a
              href={map}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex h-8 shrink-0 items-center rounded-full border border-[var(--chip-line)] px-3 text-[13px] font-extrabold transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              {option.mapLabel ?? "Map"}
            </a>
          ) : null}
          {sheet ? (
            // The whole card is the link; this only says so.
            <span aria-hidden className="inline-flex h-8 shrink-0 items-center rounded-full border border-[var(--line)] bg-white px-3.5 text-[13px] font-extrabold text-[#0F0F1A] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.10)]">
              {openLabel}
            </span>
          ) : link ? (
            <a
              href={link}
              target="_blank"
              {...out}
              tabIndex={-1}
              aria-hidden
              className="inline-flex h-8 shrink-0 items-center rounded-full border border-[var(--line)] bg-white px-3.5 text-[13px] font-extrabold text-[#0F0F1A] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.10)] transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              {openLabel}
            </a>
          ) : null}
        </span>
      </span>
    </li>
  );
}
