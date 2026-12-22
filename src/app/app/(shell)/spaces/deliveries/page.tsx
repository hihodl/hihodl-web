import type { Metadata } from "next";

import { DeliveriesScreen } from "@/components/app/spaces/DeliveriesScreen";

export const metadata: Metadata = { title: "Deliveries" };

export default async function DeliveriesPage(
  props: {
    searchParams: Promise<{ event?: string; listing?: string; item?: string; view?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  return (
    <DeliveriesScreen
      event={searchParams.event ?? null}
      listing={searchParams.listing ?? null}
      selected={searchParams.item ?? null}
      view={searchParams.view ?? null}
    />
  );
}
