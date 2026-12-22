import type { Metadata } from "next";

import { BookingScreen } from "@/components/app/stays/BookingScreen";

export const metadata: Metadata = { title: "Booking" };

export default async function OneBookingPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  return <BookingScreen bookingId={params.id} />;
}
