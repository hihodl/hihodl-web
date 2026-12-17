"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { keepMine, keepName, keptMine, keptName, voterKey } from "@/lib/trip-page/votes";
import { NAME_RE, type TripVotes } from "@/lib/trip-page/view";

/**
 * Voting on a trip's page (17-Dec-2026): no account, a first name the first
 * time. One flight and one place to stay each, as many places to eat and
 * things to do as they like. A vote chooses nothing: whoever runs the trip
 * does, in HOLD.
 */
export type VoteWords = { vote: string; voted: string; askName: string; nameHint: string; send: string; failed: string; /** "1 vote", "2 votes"... by count, from 0 to the most voters a trip takes. */
  counts: string[];
};

type Board = { votes: TripVotes; cast: (ref: string, on: boolean) => Promise<boolean>; words: VoteWords };
const Ctx = createContext<Board | null>(null);

export function VoteBoard({ token, initial, words, children }: { token: string; initial: TripVotes; words: VoteWords; children: ReactNode }) {
  const [votes, setVotes] = useState<TripVotes>(initial);
  useEffect(() => setVotes((v) => ({ ...v, mine: keptMine(token) })), [token]);
  const cast = async (ref: string, on: boolean) => {
    const name = keptName();
    if (!name) return false;
    const res = await fetch(`/t/${token}/vote`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ voter: voterKey(), name, ref, on }) }).catch(() => null);
    const next = res?.ok ? ((await res.json()) as { votes?: TripVotes }).votes : null;
    if (!next) return false;
    keepMine(token, next.mine);
    setVotes(next);
    return true;
  };
  return <Ctx.Provider value={{ votes, cast, words }}>{children}</Ctx.Provider>;
}

/** The button under an option, and who voted for it. Nothing when votes are not open. */
export function Vote({ refOf }: { refOf: string | undefined }) {
  const board = useContext(Ctx);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  if (!board || !refOf || !board.votes.open) return null;
  const { votes, cast, words } = board;
  const mine = votes.mine.includes(refOf);
  const these = votes.of[refOf];
  const go = async (on: boolean) => {
    setBusy(true);
    setFailed(false);
    const ok = await cast(refOf, on);
    setBusy(false);
    setFailed(!ok);
  };
  const tap = () => {
    if (!keptName()) {
      setAsking(true);
      setTimeout(() => field.current?.focus(), 0);
      return;
    }
    void go(!mine);
  };
  const save = (e: FormEvent) => {
    e.preventDefault();
    const name = (field.current?.value ?? "").replace(/\s+/g, " ").trim();
    if (!NAME_RE.test(name)) return field.current?.setCustomValidity(words.nameHint), field.current?.reportValidity();
    keepName(name);
    setAsking(false);
    void go(true);
  };
  return (
    <div className="mt-3 flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <button
          type="button"
          onClick={tap}
          disabled={busy}
          aria-pressed={mine}
          className={`inline-flex h-[34px] items-center gap-1.5 rounded-[17px] px-3.5 text-[14px] font-extrabold transition-transform duration-150 ease-out active:scale-[0.96] disabled:opacity-60 ${mine ? "bg-[var(--solid)] text-[color:var(--on-solid)]" : "border border-[var(--chip-line)] bg-[var(--chip)]"}`}
        >
          <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {mine ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />}
          </svg>
          {mine ? words.voted : words.vote}
        </button>
        {these ? (
          <span className="text-[13.5px] font-bold text-[color:var(--sub)]" dir="auto">
            {words.counts[these.count] ?? these.count} · {these.names.slice(0, 4).join(", ")}
            {these.names.length > 4 ? "…" : ""}
          </span>
        ) : null}
      </div>
      {asking ? (
        <form onSubmit={save} className="flex max-w-[360px] gap-2">
          <label className="sr-only" htmlFor={`name-${refOf}`}>
            {words.askName}
          </label>
          <input
            ref={field}
            id={`name-${refOf}`}
            maxLength={24}
            autoComplete="given-name"
            placeholder={words.askName}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className="h-[40px] min-w-0 flex-1 rounded-[20px] border border-[var(--chip-line)] bg-[var(--chip)] px-4 text-[15px] font-bold outline-none placeholder:text-[color:var(--dim)] focus:border-[color:var(--sub)]"
          />
          <button type="submit" className="h-[40px] shrink-0 rounded-[20px] bg-[var(--solid)] px-4 text-[14px] font-extrabold text-[color:var(--on-solid)] active:scale-[0.97]">
            {words.send}
          </button>
        </form>
      ) : null}
      {failed ? <p className="text-[13px] font-bold text-[color:var(--sub)]">{words.failed}</p> : null}
    </div>
  );
}
