import type { Metadata } from "next";

import { MenuScreen } from "@/components/app/main/MenuScreen";

export const metadata: Metadata = { title: "Menu" };

export default async function MenuPage(props: { searchParams: Promise<{ screen?: string; item?: string }> }) {
  const searchParams = await props.searchParams;
  return <MenuScreen screen={searchParams.screen} item={searchParams.item} />;
}
