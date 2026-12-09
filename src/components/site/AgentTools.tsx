"use client";

import { useEffect } from "react";

/**
 * WebMCP: the site's tools for an AI agent driving this browser tab.
 *
 * Mounted once from the root layout, renders nothing. Where the browser has
 * `document.modelContext` (WebMCP, W3C CG draft read 9-Dec-2026) it registers
 * three read-only tools; everywhere else it does nothing. They only read what
 * the site already publishes: search, a page as Markdown, and how to connect an
 * assistant to HOLD. Nothing here signs in, pays or sends.
 */

type ModelContextTool = {
  name: string;
  title?: string;
  description: string;
  inputSchema?: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<unknown>;
};

type ModelContext = { registerTool: (tool: ModelContextTool, options?: { signal?: AbortSignal }) => Promise<void> | void };

const MCP_URL = "https://api.hihodl.xyz/mcp";

async function text(res: Response): Promise<string> {
  const body = await res.text();
  return res.ok ? body : `Request failed (${res.status}).`;
}

const TOOLS: ModelContextTool[] = [
  {
    name: "search_hold_site",
    title: "Search hihodl.xyz",
    description: "Search everything HOLD publishes (products, fees, security, legal, the AI agents reference). Returns Markdown results with links.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "A few plain words, for example: fees for swaps" } },
      required: ["query"],
    },
    annotations: { readOnlyHint: true },
    execute: async ({ query }) => text(await fetch(`/.well-known/search?q=${encodeURIComponent(String(query ?? ""))}`)),
  },
  {
    name: "read_hold_page",
    title: "Read a hihodl.xyz page",
    description: "Read one page of hihodl.xyz as Markdown, for example /how-it-works/fees or /agents.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", description: "The page path, starting with /" } },
      required: ["path"],
    },
    annotations: { readOnlyHint: true },
    execute: async ({ path }) => {
      const p = String(path ?? "/");
      if (!p.startsWith("/") || p.startsWith("//")) return "The path must start with a single /.";
      return text(await fetch(p, { headers: { Accept: "text/markdown" } }));
    },
  },
  {
    name: "connect_assistant_to_hold",
    title: "How to connect an assistant to HOLD",
    description: "How an AI assistant connects to a person's HOLD wallet over MCP: the endpoint, how sign-in works, and where the full reference is.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => ({
      mcpEndpoint: MCP_URL,
      transport: "streamable-http",
      auth: "OAuth 2.1 with PKCE. Metadata at https://api.hihodl.xyz/.well-known/oauth-protected-resource; the person approves in the HOLD app.",
      access: "Beta, invite only.",
      reference: "https://hihodl.xyz/agents",
      skill: "https://hihodl.xyz/.well-known/agent-skills/hold/SKILL.md",
    }),
  },
];

export function AgentTools() {
  useEffect(() => {
    const ctx = (document as unknown as { modelContext?: ModelContext }).modelContext;
    if (!ctx || typeof ctx.registerTool !== "function") return;
    const controller = new AbortController();
    for (const tool of TOOLS) {
      try {
        // Rejects on a duplicate name (a hot reload); the tool is already there then.
        Promise.resolve(ctx.registerTool(tool, { signal: controller.signal })).catch(() => {});
      } catch {
        // An older draft of the API: the site works the same without it.
      }
    }
    return () => controller.abort();
  }, []);
  return null;
}
