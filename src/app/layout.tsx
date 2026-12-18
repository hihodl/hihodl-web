import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AgentTools } from "@/components/site/AgentTools";
import { Analytics } from "@/components/site/Analytics";
import { SEARCH_ENDPOINT, SEARCH_INSTRUCTIONS } from "@/lib/agents/discovery";

const SITE = "https://hihodl.xyz";
const OG_URL = `${SITE}/banner-social.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "HOLD — Money, finally social.",
    template: "%s | HOLD",
  },
  description:
    "A dollar account with AI assistants that pay, split and plan with your friends. Send to a @username, get paid back, and keep the keys on your phone.",
  alternates: { canonical: SITE },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "HOLD",
    title: "HOLD — Money, finally social.",
    description:
      "A dollar account with AI assistants that pay, split and plan with your friends. Send to a @username, get paid back, and keep the keys on your phone.",
    images: [
      {
        url: OG_URL,
        width: 1200,
        height: 630,
        alt: "HOLD — Money, finally social.",
        type: "image/png",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hiihodl",
    creator: "@hiihodl",
    title: "HOLD — Money, finally social.",
    description:
      "A dollar account with AI assistants that pay, split and plan with your friends. Send to a @username, get paid back, and keep the keys on your phone.",
    images: [OG_URL],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Search for Agents: where an agent searches the whole site instead of crawling it.
  other: {
    "agent:endpoint": SEARCH_ENDPOINT,
    "agent:method": "GET",
    "agent:instructions": SEARCH_INSTRUCTIONS,
    "agent:documentation": `${SITE}/agents`,
  },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-abyss text-text antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700;800;900&family=Source+Serif+4:ital,opsz,wght@1,8..60,300&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/* For AI agents: what they can use here (lib/agents/discovery.ts). */}
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" type="application/json" />
        <link rel="ard" href="/.well-known/ard.json" type="application/json" />
        <link rel="api-catalog" href="/.well-known/api-catalog" type="application/linkset+json" />
        <link rel="service-doc" href="/agents" />
      </head>
      <body className="bg-abyss text-text min-h-dvh">
        {children}
        <Analytics />
        <AgentTools />
      </body>
    </html>
  );
}
