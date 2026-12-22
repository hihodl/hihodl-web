import type { Metadata } from "next";

import { JoinScreen } from "@/components/app/partners/JoinScreen";

export const metadata: Metadata = { title: "Join a partner team" };

export default async function PartnerJoinPage(props: { params: Promise<{ code: string }> }) {
  const params = await props.params;
  return <JoinScreen code={params.code} />;
}
