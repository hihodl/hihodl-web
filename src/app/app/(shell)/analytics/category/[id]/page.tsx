import type { Metadata } from "next";

import { CategoryScreen } from "@/components/app/analytics/CategoryScreen";

export const metadata: Metadata = { title: "Analytics" };

/** One category's payments for the range in the query. */
export default async function AnalyticsCategoryPage(
  props: {
    params: Promise<{ id: string }>;
    searchParams: Promise<Record<string, string | string[] | undefined>>;
  }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  return <CategoryScreen id={decodeURIComponent(params.id)} query={searchParams} />;
}
