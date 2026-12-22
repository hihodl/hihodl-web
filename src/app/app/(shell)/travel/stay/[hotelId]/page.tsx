import type { Metadata } from "next";
import { Suspense } from "react";

import { StayScreen } from "@/components/app/stays/StayScreen";

export const metadata: Metadata = { title: "Stay" };

export default async function OneStayPage(props: { params: Promise<{ hotelId: string }> }) {
  const params = await props.params;
  return (
    <Suspense>
      <StayScreen hotelId={params.hotelId} />
    </Suspense>
  );
}
