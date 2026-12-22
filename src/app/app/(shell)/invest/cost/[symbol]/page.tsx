import type { Metadata } from "next";

import { CostBasisScreen } from "@/components/app/money/CostBasisScreen";

export const metadata: Metadata = { title: "What you paid" };

export default async function CostBasisPage(props: { params: Promise<{ symbol: string }> }) {
  const params = await props.params;
  return <CostBasisScreen symbol={params.symbol} />;
}
