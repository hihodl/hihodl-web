import type { Metadata } from "next";

import { SalesScreen } from "@/components/app/spaces/SalesScreen";

export const metadata: Metadata = { title: "Sales" };

export default async function SalesPage(
  props: { searchParams: Promise<{ event?: string; listing?: string; offer?: string }> }
) {
  const searchParams = await props.searchParams;
  return <SalesScreen event={searchParams.event ?? null} listing={searchParams.listing ?? null} offer={searchParams.offer ?? null} />;
}
