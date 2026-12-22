import type { Metadata } from "next";
import { Suspense } from "react";

import { CheckoutScreen } from "@/components/app/stays/CheckoutScreen";

export const metadata: Metadata = { title: "Confirm and pay" };

export default async function BookStayPage(props: { params: Promise<{ hotelId: string }> }) {
  const params = await props.params;
  return (
    <Suspense>
      <CheckoutScreen hotelId={params.hotelId} />
    </Suspense>
  );
}
