import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

const title = "Cancellation and Refund Policy";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/cancellation-and-refund" },
};

export default function CancellationAndRefundPage() {
  return (
    <PolicyPage title={title}>
      <h2>Attendee cancellations</h2>
      <p>Once registration opens, you may request a full refund by contacting us before your booked session begins. Missed sessions are generally ineligible for a refund, subject to applicable law.</p>
      <h2>Organiser cancellations and access issues</h2>
      <p>If Dietitian Sarath cancels or reschedules your session, you may choose a full refund or a transfer to another session. If your session access fails or you see a duplicate charge, contact us with your booking date and transaction reference so we can investigate and refund eligible charges.</p>
      <h2>Refund processing</h2>
      <p>We aim to initiate approved refunds to the original payment method within 5 business days of approval. Your bank or payment provider may take additional time to credit the amount.</p>
    </PolicyPage>
  );
}
