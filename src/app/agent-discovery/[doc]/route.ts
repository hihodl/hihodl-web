import { NextResponse } from "next/server";

import { agentSkillsIndex, aiCatalog, apiCatalog, authMd, holdSkill, mcpServerCard, poppyDocument } from "@/lib/agents/discovery";

/**
 * The agent discovery documents. next.config.js rewrites each public path
 * (/.well-known/..., /auth.md) here; the bodies live in lib/agents/discovery.ts.
 */

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
  "Access-Control-Expose-Headers": "ETag",
  "Cache-Control": "public, max-age=3600",
};

type Doc = { type: string; body: () => unknown };

const DOCS: Record<string, Doc> = {
  "mcp-server-card": { type: "application/json", body: mcpServerCard },
  "mcp-server-cards": { type: "application/json", body: () => [mcpServerCard()] },
  "api-catalog": { type: "application/linkset+json", body: apiCatalog },
  "ai-catalog": { type: "application/json", body: aiCatalog },
  "agent-skills-index": { type: "application/json", body: agentSkillsIndex },
  "skill-hold": { type: "text/markdown; charset=utf-8", body: holdSkill },
  poppy: { type: "application/json", body: poppyDocument },
  "auth-md": { type: "text/markdown; charset=utf-8", body: authMd },
};

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(DOCS).map((doc) => ({ doc }));
}

export async function GET(_req: Request, props: { params: Promise<{ doc: string }> }) {
  const params = await props.params;
  const doc = DOCS[params.doc];
  if (!doc) return new NextResponse("Not found", { status: 404 });
  const value = doc.body();
  const body = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  return new NextResponse(body, { headers: { ...CORS, "Content-Type": doc.type } });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}
