import type { Block } from "@/lib/pages/types";

import { Chat } from "./Chat";
import { Compare } from "./Compare";
import { Hero } from "./Hero";
import { List } from "./List";
import { Countdown, Flights, LinkButton, Pay, Photo, Place, Questions, Stays, Table, Timeline } from "./Own";
import { Parts } from "./Parts";
import { Stats } from "./Stats";
import { Text } from "./Text";
import type { Look } from "./shared";

/**
 * One block, by its type. A type or a variant this web does not know yet is
 * skipped (the app and the backend may be newer), never an error.
 */
export function BlockView({ block, mood, path }: { block: Block; path?: string } & Look) {
  if (!block || typeof block !== "object") return null;
  switch (block.type) {
    case "hero":
      return typeof block.value === "string" ? <Hero block={block} mood={mood} /> : null;
    case "stats":
      return Array.isArray(block.items) ? <Stats block={block} mood={mood} /> : null;
    case "parts":
      return Array.isArray(block.items) ? <Parts block={block} mood={mood} /> : null;
    case "compare":
      return Array.isArray(block.items) ? <Compare block={block} mood={mood} /> : null;
    case "list":
      return Array.isArray(block.items) ? <List block={block} mood={mood} path={path} /> : null;
    case "text":
      return typeof block.body === "string" ? <Text block={block} mood={mood} /> : null;
    case "chat":
      return Array.isArray(block.messages) ? <Chat block={block} /> : null;
    case "countdown":
      return typeof block.words === "string" ? <Countdown block={block} mood={mood} /> : null;
    case "timeline":
      return Array.isArray(block.items) ? <Timeline block={block} mood={mood} /> : null;
    case "table":
      return Array.isArray(block.columns) && Array.isArray(block.rows) ? <Table block={block} mood={mood} /> : null;
    case "qa":
      return Array.isArray(block.items) ? <Questions block={block} mood={mood} /> : null;
    case "button":
      return typeof block.label === "string" ? <LinkButton block={block} /> : null;
    case "place":
      return typeof block.name === "string" ? <Place block={block} mood={mood} /> : null;
    case "stays":
      return Array.isArray(block.items) ? <Stays block={block} mood={mood} path={path} /> : null;
    case "flights":
      return Array.isArray(block.items) ? <Flights block={block} mood={mood} /> : null;
    case "photo":
      return typeof block.url === "string" ? <Photo block={block} /> : null;
    case "pay":
      return typeof block.label === "string" ? <Pay block={block} mood={mood} /> : null;
    default:
      return null;
  }
}
