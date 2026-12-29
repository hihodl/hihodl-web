import type { ChatBlock } from "@/lib/pages/types";

import { SUB } from "./shared";

/**
 * A shared conversation, as it looks in HiChat: the person's words on the
 * right, the assistant's on the left under their name. Only words, each one
 * already cleaned by the server.
 */
export function Chat({ block }: { block: ChatBlock }) {
  return (
    <ol className="mx-auto flex w-full max-w-[680px] flex-col gap-2">
      {block.messages.map((m, i) => {
        const turn = i > 0 && block.messages[i - 1].me !== m.me;
        const named = !m.me && !!block.name && (i === 0 || turn);
        return (
          <li key={i} className={`flex flex-col ${m.me ? "items-end" : "items-start"} ${turn ? "mt-3" : ""}`}>
            {named ? <span className={`mb-1.5 ps-4 text-[13px] font-bold ${SUB}`}>{block.name}</span> : null}
            <p
              dir="auto"
              className={`max-w-[88%] whitespace-pre-line break-words rounded-[22px] px-4 py-2.5 text-[16.5px] font-medium leading-[24px] ${
                m.me ? "bg-[var(--solid)] text-[color:var(--on-solid)]" : "border border-[var(--line)] bg-[var(--card)] backdrop-blur-xl"
              }`}
            >
              {m.text}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
