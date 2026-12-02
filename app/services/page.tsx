import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BookingSection } from "@/components/BookingSection";

export const metadata: Metadata = {
  title: "Nutrition Programs & Services",
  description:
    "Explore evidence-based, practical and Tamil-friendly nutrition programs by Dietitian Sarath (MSc Clinical Nutrition) for weight loss, PCOS/PCOD, thyroid, fertility, hormone balance, menopause, postpartum recovery and women’s wellness.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <SiteHeader bookHref="#book" />

      <main id="main-content">
        <section className="wrap" style={{ paddingBottom: "2rem" }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Programs</span>
          </nav>

          <div className="head">
            <span className="hello" style={{ justifySelf: "start" }}>
              <b aria-hidden="true">🌿</b>
              Personalised clinical nutrition
            </span>
            <h1>Programs built around your kitchen and your health</h1>
            <p className="lead">
              Choose a service below to see how we structure meals, lab review,
              a sample day of Indian home food and weekly WhatsApp check-ins.
            </p>
          </div>

          <ServiceGrid ctaLabel="View Program Details" />
        </section>

        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
