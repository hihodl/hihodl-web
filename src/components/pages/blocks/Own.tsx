import { t } from "@/lib/app/i18n";
import type { ButtonBlock, CountdownBlock, FlightsBlock, PayBlock, PhotoBlock, PlaceBlock, QaBlock, StaysBlock, TableBlock, TimelineBlock } from "@/lib/pages/types";

import { DIM, SUB, type Look } from "./shared";

/**
 * The pieces a maker puts on their own page (22-Dec-2026, backend
 * page-look.ts): a countdown, a programme, a table, questions and answers, a
 * button, a place, places to sleep. Every word comes written; nothing here is HTML from anyone.
 */
const strong = (mood: Look["mood"]) => (mood === "bold" ? "text-[19px] font-black tracking-[-0.02em]" : mood === "editorial" ? "pg-serif text-[22px]" : "text-[16.5px] font-bold");
const rule = (mood: Look["mood"]) => (mood === "bold" ? "border-t-2 border-[var(--ink)]" : "border-t border-[var(--line)]");
/** Every main button is white with dark ink, as in HiChat. */
const PILL = "inline-flex h-[44px] max-w-full items-center justify-center rounded-full bg-[var(--solid)] px-6 text-[15px] font-extrabold text-[color:var(--on-solid)]";

/** A link is drawn only when it is https, whatever the server sent. */
const https = (u: unknown): string | null => (typeof u === "string" && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : null);

export function Countdown({ block, mood }: { block: CountdownBlock } & Look) {
  return (
    <div data-build className="flex flex-col gap-2">
      {block.label ? (
        <p dir="auto" className={`text-[15px] font-bold ${SUB}`}>
          {block.label}
        </p>
      ) : null}
      <p dir="auto" className={mood === "editorial" ? "pg-serif text-[52px] leading-[56px] sm:text-[76px] sm:leading-[80px]" : "text-[44px] font-black leading-[46px] tracking-[-0.045em] sm:text-[68px] sm:leading-[70px]"}>
        {block.words}
      </p>
      <p dir="auto" className={`text-[14px] font-semibold ${DIM}`}>
        <time dateTime={block.date}>{block.dateText}</time>
      </p>
    </div>
  );
}

export function Timeline({ block, mood }: { block: TimelineBlock } & Look) {
  return (
    <ol data-build className={rule(mood)}>
      {block.items.map((it, i) => (
        <li key={i} className="flex gap-4 border-b border-[var(--hair)] py-4 sm:gap-8">
          {it.when ? (
            <span dir="auto" className={`pg-tab w-[84px] shrink-0 pt-0.5 text-[14px] font-bold sm:w-[120px] ${SUB}`}>
              {it.when}
            </span>
          ) : null}
          <span className="min-w-0 flex-1">
            <span dir="auto" className={`block ${strong(mood)}`}>
              {it.title}
            </span>
            {it.note ? (
              <span dir="auto" className={`mt-1 block text-[14px] font-medium leading-[20px] ${SUB}`}>
                {it.note}
              </span>
            ) : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Table({ block, mood }: { block: TableBlock } & Look) {
  return (
    <div data-build className={`overflow-x-auto ${rule(mood)}`}>
      <table className="w-full min-w-[420px] border-collapse text-start">
        <thead>
          <tr>
            {block.columns.map((c, i) => (
              <th key={i} scope="col" dir="auto" className={`py-3 pe-4 text-start text-[12.5px] font-bold ${DIM}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((r, i) => (
            <tr key={i} className="border-t border-[var(--hair)]">
              {block.columns.map((_, j) => (
                <td key={j} dir="auto" className={`py-3 pe-4 align-top text-[15px] leading-[21px] ${j === 0 ? "font-bold" : `font-medium ${SUB}`}`}>
                  {Array.isArray(r) ? r[j] : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Each question folds open onto its answer, in place. */
export function Questions({ block, mood }: { block: QaBlock } & Look) {
  return (
    <div data-build className={rule(mood)}>
      {block.items.map((it, i) => (
        <details key={i} className="group border-b border-[var(--hair)]">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
            <span dir="auto" className={`min-w-0 flex-1 ${strong(mood)}`}>
              {it.q}
            </span>
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none ${DIM}`}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <p dir="auto" className={`max-w-[640px] whitespace-pre-line pb-5 text-[15.5px] font-medium leading-[23px] ${SUB}`}>
            {it.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export function LinkButton({ block }: { block: ButtonBlock }) {
  const url = https(block.url);
  if (!url) return null;
  return (
    <div data-build>
      <a href={url} target="_blank" rel="noopener noreferrer nofollow ugc" className={PILL}>
        <span dir="auto" className="truncate">
          {block.label}
        </span>
      </a>
      {/* Where it goes, so a button never hides its address. */}
      <p className={`mt-2 text-[12.5px] font-semibold ${DIM}`}>{new URL(url).hostname.replace(/^www\./, "")}</p>
    </div>
  );
}

/** The maker's photo in its own shape; its room is kept before it arrives, so nothing jumps. */
export function Photo({ block }: { block: PhotoBlock }) {
  const url = https(block.url);
  if (!url) return null;
  return (
    <figure data-build>
      {/* eslint-disable-next-line @next/next/no-img-element -- a private photo behind a short link */}
      <img
        src={url}
        alt={block.caption ?? ""}
        width={block.width}
        height={block.height}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-auto max-h-[80vh] w-full rounded-[24px] border border-[var(--line)] bg-[var(--card)] object-cover"
      />
      {block.caption ? (
        <figcaption dir="auto" className={`mt-3 text-[14px] font-medium leading-[20px] ${SUB}`}>
          {block.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Paying the page's maker through their pay link. Only ever hihodl.xyz's own pay page. */
export function Pay({ block, mood }: { block: PayBlock } & Look) {
  if (!/^https:\/\/hihodl\.xyz\/pay\/[A-Za-z0-9_-]+$/.test(block.url)) return null;
  return (
    <div data-build className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-5">
      <div className="min-w-0">
        <p dir="auto" className={strong(mood)}>
          {block.title}
        </p>
        {block.note ? (
          <p dir="auto" className={`mt-1 text-[14px] font-medium ${SUB}`}>
            {block.note}
          </p>
        ) : null}
      </div>
      <a href={block.url} target="_blank" rel="noopener noreferrer nofollow" className={PILL}>
        <span dir="auto" className="truncate">
          {block.label}
        </span>
      </a>
    </div>
  );
}

export function Place({ block, mood }: { block: PlaceBlock } & Look) {
  const url = https(block.mapUrl);
  return (
    <div data-build className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--line)] bg-[var(--card)] p-5">
      <div className="min-w-0">
        <p dir="auto" className={strong(mood)}>
          {block.name}
        </p>
        {block.area ? (
          <p dir="auto" className={`mt-1 text-[14px] font-medium ${SUB}`}>
            {block.area}
          </p>
        ) : null}
      </div>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer nofollow" className={PILL}>
          {block.mapLabel}
        </a>
      ) : null}
    </div>
  );
}

/**
 * Places to sleep as cards with their own photo (Alex, 22-Dec-2026: never a
 * table of areas). With `path`, the photo, the name and a line of words open
 * the hotel's sheet; the link is on the name, stretched over the card.
 */
export function Stays({ block, mood, path }: { block: StaysBlock; path?: string } & Look) {
  const nights = block.checkin ? `?in=${encodeURIComponent(block.checkin)}` : "";
  return (
    <div data-build>
      {block.nightsText ? (
        <p dir="auto" className={`pg-tab mb-4 text-[15px] font-bold ${SUB}`}>
          {block.nightsText}
        </p>
      ) : null}
      <ul className="grid gap-4 sm:grid-cols-2">
        {block.items.map((s) => {
          const photo = https(s.photoUrl);
          const map = https(s.mapUrl);
          const sheet = path ? `${path}/stay/${encodeURIComponent(s.hotelId)}${nights}` : null;
          return (
            <li key={s.hotelId} className="relative flex flex-col overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--card)]">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- the supplier's own photo
                <img src={photo} alt="" loading="lazy" referrerPolicy="no-referrer" className="aspect-[16/10] w-full object-cover" />
              ) : null}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                  <p dir="auto" className={`min-w-0 ${strong(mood)}`}>
                    {sheet ? (
                      <a href={sheet} className="after:absolute after:inset-0">
                        {s.name}
                      </a>
                    ) : (
                      s.name
                    )}
                  </p>
                  {s.rating ? <span className="pg-tab shrink-0 rounded-full bg-[var(--chip)] px-2.5 py-1 text-[13px] font-extrabold">{s.rating}</span> : null}
                </div>
                {s.stars ? (
                  <p role="img" aria-label={`${s.stars}/5`} className={`mt-1 text-[12px] tracking-[0.12em] ${SUB}`}>
                    {"★".repeat(Math.min(5, s.stars))}
                  </p>
                ) : null}
                {s.note ? (
                  <p dir="auto" className="mt-2 text-[14.5px] font-semibold leading-[20px]">
                    {s.note}
                  </p>
                ) : null}
                {s.area ? (
                  <p dir="auto" className={`mt-2 text-[13px] font-medium leading-[18px] ${SUB}`}>
                    {s.area}
                  </p>
                ) : null}
                {sheet ? <p className="mt-3 text-[13.5px] font-bold underline decoration-[var(--chip-line)] underline-offset-4">{t("publicPages.trip.seeHotel")}</p> : null}
                <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                  <div className="min-w-0">
                    {s.price ? <p className="pg-tab text-[22px] font-extrabold leading-[26px] tracking-[-0.02em]">{s.price}</p> : null}
                    {s.priceNote ? (
                      <p dir="auto" className={`text-[12.5px] font-medium leading-[17px] ${SUB}`}>
                        {s.priceNote}
                      </p>
                    ) : null}
                  </div>
                  {map ? (
                    <a href={map} target="_blank" rel="noopener noreferrer nofollow" aria-label={`${s.mapLabel}: ${s.name}`} className="relative z-[1] inline-flex h-9 shrink-0 items-center rounded-full bg-[var(--solid)] px-4 text-[13.5px] font-extrabold text-[color:var(--on-solid)]">
                      {s.mapLabel}
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** How to get there: a row for each city people come from, with its cheapest fare. */
export function Flights({ block, mood }: { block: FlightsBlock } & Look) {
  return (
    <div data-build>
      {block.datesText ? (
        <p dir="auto" className={`pg-tab mb-4 text-[15px] font-bold ${SUB}`}>
          {block.datesText}
        </p>
      ) : null}
      <ul className={rule(mood)}>
        {block.items.map((f) => (
          <li key={`${f.origin}${f.destination}`} className="flex items-start justify-between gap-4 border-b border-[var(--hair)] py-4">
            <div className="min-w-0">
              <p dir="auto" className={strong(mood)}>
                {f.from} → {f.to}
              </p>
              {f.note ? (
                <p dir="auto" className="mt-1 text-[14.5px] font-semibold leading-[20px]">
                  {f.note}
                </p>
              ) : null}
              {f.details ? (
                <p dir="auto" className={`mt-1 text-[13px] font-medium leading-[18px] ${SUB}`}>
                  {f.details}
                </p>
              ) : null}
            </div>
            <div className="max-w-[46%] shrink-0 text-end">
              {f.price ? <p className="pg-tab text-[19px] font-extrabold leading-[24px] tracking-[-0.02em]">{f.price}</p> : null}
              {f.priceNote ? (
                <p dir="auto" className={`text-[12.5px] font-medium leading-[17px] ${SUB}`}>
                  {f.priceNote}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
