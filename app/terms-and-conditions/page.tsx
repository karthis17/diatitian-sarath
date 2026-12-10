import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/PolicyPage";

const title = "Terms and Conditions";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyPage title={title}>
      <h2>Webinar bookings</h2>
      <p>Dietitian Sarath offers a live nutrition webinar on Zoom daily at 7:00 PM IST. Each ₹199 booking covers one attendee for the confirmed session. When registration opens, your booking is confirmed once payment succeeds through PhonePe.</p>
      <h2>Joining the session</h2>
      <p>Use accurate contact details so we can send your Zoom link and WhatsApp channel invitation. Keep your access links private. You’ll need a device and internet connection that can join Zoom. The webinar provides general nutrition education. For individual advice, speak with your healthcare professional.</p>
      <h2>Booking policies</h2>
      <p>See our <Link href="/privacy-policy">Privacy Policy</Link>, <Link href="/cancellation-and-refund">Cancellation and Refund Policy</Link> and <Link href="/shipping-and-delivery">Shipping and Digital Delivery Policy</Link>.</p>
    </PolicyPage>
  );
}
