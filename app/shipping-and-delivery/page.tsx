import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/PolicyPage";

const title = "Shipping and Digital Delivery Policy";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/shipping-and-delivery" },
};

export default function ShippingAndDeliveryPage() {
  return (
    <PolicyPage title={title}>
      <h2>Online delivery</h2>
      <p>The webinar is delivered online via Zoom. There is no physical shipment or shipping charge.</p>
      <h2>Receiving your links</h2>
      <p>Once registration opens, we’ll send the Zoom meeting link and WhatsApp channel invitation to the contact details you provide after payment is confirmed and before your booked session starts. Sessions are scheduled daily at 7:00 PM IST.</p>
      <h2>Missing access links</h2>
      <p>If payment succeeds and your links haven’t arrived, contact us with your session date and transaction reference so we can check the booking and resend your access. See the <Link href="/cancellation-and-refund">Cancellation and Refund Policy</Link> for access issues we can’t resolve.</p>
    </PolicyPage>
  );
}
