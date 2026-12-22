import type { Metadata } from "next";

import { PhoneLink } from "@/components/app/link/PhoneLink";
import { linkUniversalUrl } from "@/lib/link/intent";
import { IOS_APP_ID } from "@/lib/appLinks";

export const dynamic = "force-dynamic";

/**
 * Safari's smart app banner opens THIS session in the HOLD app
 * (`app-argument`): the one way in on an iPhone that needs no tap on a link
 * Safari would keep for itself.
 */
export async function generateMetadata(
  props: { params: Promise<{ sessionId: string }>; searchParams: Promise<{ k?: string | string[] }> }
): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const k = typeof searchParams.k === "string" ? searchParams.k : null;
  const here = `https://app.hihodl.xyz/link/${encodeURIComponent(params.sessionId)}${k ? `?k=${encodeURIComponent(k)}` : ""}`;
  return { itunes: { appId: IOS_APP_ID, appArgument: linkUniversalUrl(here) } };
}

export default async function LinkPage(props: { params: Promise<{ sessionId: string }> }) {
  const params = await props.params;
  return <PhoneLink sessionId={params.sessionId} />;
}
