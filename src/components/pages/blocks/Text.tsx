import type { TextBlock } from "@/lib/pages/types";

import { SUB, type Look } from "./shared";

/** A plain line. Editorial sets it as a pull quote; bold, large and heavy. */
export function Text({ block, mood }: { block: TextBlock } & Look) {
  if (!block.body) return null;
  const look =
    mood === "editorial"
      ? "pg-serif border-s-2 border-[var(--pg-accent)] ps-5 text-[24px] leading-[32px] sm:text-[28px] sm:leading-[38px]"
      : mood === "bold"
        ? "text-[24px] font-black leading-[29px] tracking-[-0.03em] sm:text-[30px] sm:leading-[36px]"
        : `text-[18px] font-medium leading-[27px] ${SUB}`;
  return (
    <p data-build dir="auto" className={`max-w-[640px] whitespace-pre-line ${look}`}>
      {block.body}
    </p>
  );
}
