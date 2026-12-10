import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Live Nutrition Webinar",
  description: "Join Dietitian Sarath for a live nutrition webinar on Zoom every day at 7:00 PM IST. Tickets are ₹199 per person.",
  alternates: { canonical: "/webinar" },
};

export default function WebinarPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="wrap" aria-labelledby="webinar-heading">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Webinar" }]} />
          <div className="head">
            <h1 id="webinar-heading">Live nutrition webinar with Dietitian Sarath</h1>
            <p className="lead">
              Join a live Zoom session on everyday nutrition and practical eating habits.
            </p>
          </div>
          <div className="ref-contact-grid">
            <article className="ref-contact-card">
              <h2>Every day at 7:00 PM IST</h2>
              <p>Attend live on Zoom. After your payment is confirmed, you’ll receive the Zoom meeting link and an invitation to the WhatsApp channel.</p>
              <Link href="/shipping-and-delivery">How webinar access is delivered</Link>
            </article>
            <article className="ref-contact-card">
              <h2>₹199 per person</h2>
              <p>Your ticket covers one live session. PhonePe checkout is coming soon, and registration is currently closed.</p>
              <Link href="/cancellation-and-refund">Cancellation and refund policy</Link>
              <Link href="/contact">Contact webinar support</Link>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
