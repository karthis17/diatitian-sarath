import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

const title = "Privacy Policy";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title={title}>
      <h2>Information you share</h2>
      <p>Dietitian Sarath uses the contact details and messages you provide to respond to enquiries and manage bookings. When webinar registration opens, we may use your name, contact details, booking information and payment reference to confirm your booking, deliver access, provide support and handle refunds.</p>
      <h2>Payments and third-party services</h2>
      <p>Once checkout opens, PhonePe will process webinar payments and may share a transaction reference and payment status with us. Keep full card details, UPI PINs and one-time passwords out of messages to us. PhonePe handles payment data under its own <a href="https://www.phonepe.com/privacy-policy/">privacy policy</a>. Zoom and WhatsApp handle information you share through their services under their respective privacy policies.</p>
      <h2>Retention and privacy requests</h2>
      <p>We keep contact and booking information as needed to deliver services, resolve disputes and comply with recordkeeping obligations. Contact us to request access, correction or deletion of your personal information or to raise a privacy concern.</p>
    </PolicyPage>
  );
}
