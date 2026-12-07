import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BookingSection } from "@/components/BookingSection";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";

export const metadata: Metadata = {
  title: "Nutrition Programs & Services",
  description:
    "Explore evidence-based, practical and Tamil-friendly nutrition programs by Dietitian Sarath (MSc Clinical Nutrition) for weight loss, PCOS/PCOD, thyroid, fertility, hormone balance, menopause, postpartum recovery and women’s wellness.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: `Nutrition Programs & Services | ${SITE_CONTACT.brand}`,
    description:
      "Explore all 10 online clinical nutrition programs built around everyday Tamil & Indian home meals.",
    url: `${SITE_URL}/services/`,
    type: "website",
  },
};

export default function ServicesIndexPage() {
  return (
    <>
      <SiteHeader bookHref="#book" />

      <main id="main-content">
        <section className="wrap" style={{ paddingBottom: "2rem" }}>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Programs" }]} />

          <div className="head">
            <span className="hello" style={{ justifySelf: "start" }}>
              Personalised clinical nutrition
            </span>
            <h1>Programs built around your kitchen and your health</h1>
            <p className="lead">
              Choose a service below to see how we structure meals, lab review,
              a sample day of Indian home food and daily WhatsApp check-ins.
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
