import type { Metadata } from "next";

import { BriefsScreen } from "@/components/app/spaces/BriefsScreen";

export const metadata: Metadata = { title: "Briefs" };

export default async function BriefsPage(
  props: {
    searchParams: Promise<{ tab?: string; brief?: string; write?: string }>;
  }
) {
  const searchParams = await props.searchParams;
  return (
    <BriefsScreen
      tab={searchParams.tab ?? null}
      brief={searchParams.brief ?? null}
      write={searchParams.write === "1"}
    />
  );
}
