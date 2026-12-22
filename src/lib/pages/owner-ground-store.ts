"use client";

import { useSyncExternalStore } from "react";

/**
 * What the look switch and the maker's Background sheet share on a shared
 * page (Alex, 22-Dec-2026): when the reader is the page's maker and the HOLD
 * look is on, the H carries a down arrow and opens the sheet. Nobody else
 * ever sees the arrow.
 *
 *   editable  OwnerGround found the page is the reader's (`mine`), or the gallery's preview
 *   open      the sheet is up
 */
type State = { editable: boolean; open: boolean };

let state: State = { editable: false, open: false };
const listeners = new Set<() => void>();
const SERVER: State = { editable: false, open: false };

export function setOwnerGround(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function useOwnerGround(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER,
  );
}
