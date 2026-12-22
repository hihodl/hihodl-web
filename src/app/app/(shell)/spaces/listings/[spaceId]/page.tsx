/**
 * One listing, with its sections as tabs (`?tab=`), so each is its own screen.
 */

import type { Metadata } from "next";

import { ListingRunner } from "@/components/creator/ListingRunner";

export const metadata: Metadata = { title: "Listing" };

export default async function ListingPage(
  props: {
    params: Promise<{ spaceId: string }>;
    searchParams: Promise<{ tab?: string; item?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  return <ListingRunner spaceId={params.spaceId} tab={searchParams.tab} item={searchParams.item} />;
}
