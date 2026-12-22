import type { Metadata } from "next";

import { SpacesSettingsScreen } from "@/components/app/spaces/SpacesSettingsScreen";

export const metadata: Metadata = { title: "Settings" };

export default async function SpacesSettingsPage(props: { searchParams: Promise<{ screen?: string; item?: string }> }) {
  const searchParams = await props.searchParams;
  return <SpacesSettingsScreen screen={searchParams.screen} item={searchParams.item} />;
}
