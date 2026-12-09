/**
 * The files AI agents look for on hihodl.xyz, all in one place.
 *
 * Everything an agent can actually use runs on api.hihodl.xyz: the MCP server,
 * its OAuth (RFC 8414 + RFC 9728), x402 and the UCP profile. Until 9-Dec-2026
 * the website never pointed at any of it, so an agent that started from
 * hihodl.xyz (which is where they start) found nothing and Cloudflare's
 * "Is your site agent ready" scan gave us 25/100. These documents are only
 * pointers to the API; no fact in them may be one the API does not serve.
 *
 * Formats, read 9-Dec-2026:
 *   MCP Server Card   experimental-ext-server-card schema.ts (SEP-2127)
 *   Agent Skills      cloudflare/agent-skills-discovery-rfc v0.2.0
 *   AI Catalog / ARD  ai-catalog.io + agenticresourcediscovery.org v0.91
 *   API Catalog       RFC 9727 (application/linkset+json, RFC 9264)
 *   Poppy             personalagentprotocol.org spec 1.0, website only (web: {})
 *   Content Signals   contentsignals.org, inside the User-agent group
 *   Search for Agents Cloudflare docs, agent:* meta tags
 *
 * OAuth metadata is deliberately NOT copied here: RFC 8414 needs the issuer to
 * match the host that serves it, and ours is api.hihodl.xyz. A copy on the
 * website would be a document strict clients must reject.
 */
import { createHash } from "node:crypto";

import { API_BASE, MCP_URL, OAUTH, SCOPES, TOOLS } from "./reference";

export const SITE = "https://hihodl.xyz";
const DOMAIN = "hihodl.xyz";

export const SEARCH_ENDPOINT = `${SITE}/.well-known/search?q={query}`;
export const SEARCH_INSTRUCTIONS =
  "Search everything on hihodl.xyz (products, fees, security, legal, the agents reference). Replace {query} with plain words. Results come back as Markdown with links.";

// MCP Server Card: name is reverse DNS with exactly one slash, description 100
// characters at most, no tools in the card, no auth field (the client finds the
// OAuth from the 401 and RFC 9728, which our API serves).
export function mcpServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: "xyz.hihodl/hold",
    title: "HOLD",
    version: "1.0.0",
    description: "Your HOLD wallet for AI assistants: balances, trips, payment links, payments you approve.",
    websiteUrl: `${SITE}/agents`,
    icons: [{ src: `${SITE}/icon-512.png`, mimeType: "image/png", sizes: ["512x512"] }],
    remotes: [{ type: "streamable-http", url: MCP_URL }],
  };
}

/** RFC 9727: one API, its docs and its health check. */
export function apiCatalog() {
  return {
    linkset: [
      {
        anchor: MCP_URL,
        "service-doc": [{ href: `${SITE}/agents`, type: "text/html" }],
        "service-desc": [{ href: `${SITE}/.well-known/mcp/server-card.json`, type: "application/mcp-server-card+json" }],
        status: [{ href: `${API_BASE}/api/v1/health`, type: "application/json" }],
      },
      {
        anchor: `${API_BASE}/x402`,
        "service-doc": [{ href: `${SITE}/agents#developers`, type: "text/html" }],
      },
    ],
  };
}

/** AI Catalog (/.well-known/ai-catalog.json) and ARD (/.well-known/ard.json) share one body. */
export function aiCatalog() {
  return {
    specVersion: "1.0",
    host: { displayName: "HOLD", identifier: `did:web:${DOMAIN}`, url: SITE, documentation: `${SITE}/agents` },
    entries: [
      {
        identifier: `urn:air:${DOMAIN}:wallet:mcp`,
        displayName: "HOLD MCP server",
        description:
          "Connect an AI assistant to a person's HOLD account: balances and activity, hotel and flight search, payment links, and payments or bookings the person approves with Face ID. OAuth 2.1 with PKCE.",
        type: "application/mcp-server-card+json",
        url: `${SITE}/.well-known/mcp/server-card.json`,
        representativeQueries: [
          "What is my HOLD balance?",
          "Find me a hotel in Lisbon for next weekend and book it from my wallet",
          "Send a payment link to Ana for 40 dollars",
          "Pay this x402 API from my stablecoin wallet",
        ],
      },
      {
        identifier: `urn:air:${DOMAIN}:wallet:agent-skill`,
        displayName: "Use HOLD from an AI assistant",
        description: "Agent Skill: how to connect to HOLD's MCP server and what each permission allows.",
        type: "text/markdown",
        url: `${SITE}/.well-known/agent-skills/hold/SKILL.md`,
        representativeQueries: ["How do I connect Claude to my HOLD wallet?", "What can an AI assistant do with HOLD?"],
      },
    ],
  };
}

/** Poppy, website only: we sign people in to stores with Poppy, we do not issue Poppy sessions. */
export function poppyDocument() {
  return {
    protocol_version: "1.0",
    organization: { name: "HOLD", domain: DOMAIN, logo_uri: `${SITE}/icon-512.png` },
    web: {},
  };
}

function scopeLines() {
  return SCOPES.map((s) => `- \`${s.id}\`: ${s.name}. ${s.plain} ${s.moves}`).join("\n");
}

function toolLines() {
  return TOOLS.map((t) => `- \`${t.name}\` (${t.scope}${t.readOnly ? ", read only" : ""}): ${t.description}`).join("\n");
}

/** The one skill we publish. Its digest is computed from these exact bytes. */
export function holdSkill(): string {
  return `---
name: hold
description: Connect to a person's HOLD stablecoin wallet over MCP to read balances, search hotels and flights, ask for money and propose payments they approve with Face ID.
---

# Use HOLD from an AI assistant

HOLD is a non-custodial stablecoin wallet that also plans the person's days. Its MCP server lets you work on their account, inside the permissions they grant.

## Connect

1. MCP endpoint: \`${MCP_URL}\` (Streamable HTTP, \`Authorization: Bearer <token>\`).
2. Without a token it answers 401 with \`WWW-Authenticate\` pointing to \`${API_BASE}/.well-known/oauth-protected-resource\` (RFC 9728).
3. Authorization server: \`${API_BASE}/.well-known/oauth-authorization-server\`. Register as a public client (\`POST ${API_BASE}/oauth/register\`, RFC 7591) or use a client ID metadata document, then authorization code with PKCE (S256).
4. The person approves the connection in the HOLD app: a 6 character code or a QR, valid ${OAUTH.connectWindowMinutes} minutes.
5. Access tokens last ${OAUTH.accessTokenMinutes} minutes, refresh tokens ${OAUTH.refreshTokenDays} days. Limit: ${OAUTH.callsPerMinute} tool calls a minute per connection.

HOLD for agents is in beta and invite only: an account that is not on the list cannot finish the connection.

## Permissions (OAuth scopes)

${scopeLines()}

## Tools

${toolLines()}

## Rules

- Amounts are decimal strings.
- Every proposal and payment takes \`why\`: one sentence the person reads before approving.
- Never say something was paid or booked until \`get_action\` says completed or a pay tool says paid.
- Proposals expire after ${OAUTH.proposalHours} hours.

Full reference: ${SITE}/agents
`;
}

export function sha256Digest(text: string): string {
  return `sha256:${createHash("sha256").update(text, "utf8").digest("hex")}`;
}

export function agentSkillsIndex() {
  return {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: "hold",
        type: "skill-md",
        description:
          "Connect to a person's HOLD stablecoin wallet over MCP to read balances, search hotels and flights, ask for money and propose payments they approve with Face ID.",
        url: "/.well-known/agent-skills/hold/SKILL.md",
        digest: sha256Digest(holdSkill()),
      },
    ],
  };
}

/** /auth.md: how an agent gets a token for HOLD, as a procedure it can follow. */
export function authMd(): string {
  return `# Authenticating to HOLD as an agent

You are an agent that wants to act on a person's HOLD account. HOLD uses standard OAuth 2.1; there is no API key.

## Step 1: Discover

- Protected resource: \`${MCP_URL}\`
- Resource metadata: \`${API_BASE}/.well-known/oauth-protected-resource\` (RFC 9728)
- Authorization server metadata: \`${API_BASE}/.well-known/oauth-authorization-server\` (RFC 8414). Issuer: \`${API_BASE}\`.

## Step 2: Register

Either send a client ID metadata document URL as your \`client_id\`, or register a public client:

\`\`\`
POST ${API_BASE}/oauth/register
Content-Type: application/json

{"client_name": "Your agent", "redirect_uris": ["https://your.app/callback"], "token_endpoint_auth_method": "none"}
\`\`\`

Up to ${OAUTH.registrationsPerHour} registrations an hour per IP address. No client secret is issued.

## Step 3: Ask the person

Send them to \`${API_BASE}/oauth/authorize\` with \`response_type=code\`, your \`client_id\`, \`redirect_uri\`, the scopes you need, \`state\`, and a PKCE \`code_challenge\` (S256). They approve in the HOLD app with a 6 character code or a QR. The page waits ${OAUTH.connectWindowMinutes} minutes. The redirect carries \`iss\` (RFC 9207): refuse one without it.

Scopes:

${scopeLines()}

## Step 4: Exchange

\`POST ${API_BASE}/oauth/token\` with \`grant_type=authorization_code\`, the \`code\`, your \`redirect_uri\`, \`client_id\` and \`code_verifier\`. Access tokens last ${OAUTH.accessTokenMinutes} minutes; refresh with \`grant_type=refresh_token\` (${OAUTH.refreshTokenDays} days).

## Step 5: Use

Call \`${MCP_URL}\` with \`Authorization: Bearer <access_token>\`. Only the tools your scopes reach are listed.

## Step 6: Revoke

\`POST ${API_BASE}/oauth/revoke\` (RFC 7009). The person can also disconnect you in the HOLD app under Settings > AI assistants.

HOLD for agents is in beta and invite only. Reference: ${SITE}/agents
`;
}

/** robots.txt. The disallowed prefixes and their reasons are in app/robots.txt/route.ts. */
export function robotsTxt(disallow: string[]): string {
  return [
    "User-agent: *",
    // We want assistants to know HOLD, answer with it and recommend it. ai-train=yes was the
    // default proposed on 9-Dec-2026; flip it to no here if we decide to keep pages out of training.
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "Allow: /",
    "Allow: /api/og/",
    ...disallow.map((p) => `Disallow: ${p}`),
    "",
    `Sitemap: ${SITE}/sitemap.xml`,
    `Agentmap: ${SITE}/.well-known/ai-catalog.json`,
    "",
  ].join("\n");
}
