import type { Metadata } from "next";

import { MetricScreen } from "@/components/app/analytics/MetricScreen";

export const metadata: Metadata = { title: "Analytics" };

/** Spent, Income or Net cashflow; the range rides in the query, as the app passes it in params. */
export default async function AnalyticsMetricPage(
  props: {
    params: Promise<{ key: string }>;
    searchParams: Promise<Record<string, string | string[] | undefined>>;
  }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  return <MetricScreen metric={params.key} query={searchParams} />;
}
