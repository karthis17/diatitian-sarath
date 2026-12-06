import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PlanGrid } from "@/components/PlanGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { buildBreadcrumbJsonLd } from "@/lib/content";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";

export const metadata: Metadata = {
  title: "Nutrition Plans & Pricing | 20% Off 1, 2 & 3-Month Programs",
  description:
    "Compare 1, 2 and 3-month online clinical nutrition plans by Dietitian Sarath (MSc Clinical Nutrition, 12+ years experience). Includes personalised diet charts, daily follow-ups and 20% off.",
  keywords: [
    "dietitian consultation fees India",
    "online nutrition plan pricing",
    "PCOS diet plan cost",
    "weight loss dietitian packages",
    "Dietitian Sarath plans",
  ],
  alternates: {
    canonical: "/plans",
  },
  openGraph: {
    title: "Nutrition Plans & Pricing | Dietitian Sarath",
    description:
      "Compare 1, 2 and 3-month Tamil & Indian home-food nutrition plans with daily WhatsApp follow-ups and 20% savings.",
    url: `${SITE_URL}/plans`,
    type: "website",
  },
};

const PLAN_FAQS = [
  {
    question: "How do I start before choosing a 1, 2 or 3-month plan?",
    answer:
      "You can book a single Phone Call Consultation (₹800) or WhatsApp Chat Consultation (₹500) first. We’ll review your reports, goals and routine, and recommend the best duration for you.",
  },
  {
    question: "Are daily follow-ups included in every plan?",
    answer:
      "Yes. Every 1, 2 and 3-month program includes daily WhatsApp follow-ups so your meals, cravings and travel schedules adjust in real time.",
  },
  {
    question: "Do I have to buy special supplements or protein powders?",
    answer:
      "No. All plans are built around everyday Tamil & Indian home cooking using ingredients from your own kitchen.",
  },
];

export default function PlansPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { label: "Home", href: "/" },
        { label: "Plans", href: "/plans" },
      ]),
      {
        "@type": "OfferCatalog",
        name: "Clinical Nutrition Plans & Consultation Fees",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Phone Call Consultation",
            price: "800",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "WhatsApp Chat Consultation",
            price: "500",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "1 Month Plan",
            price: "9999",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "2 Months Plan",
            price: "14999",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "3 Months Plan",
            price: "24999",
            priceCurrency: "INR",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader bookHref="#book" />

      <main id="main-content">
        <section className="wrap" aria-labelledby="plans-hero-heading">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Plans" }]} />

          <div className="head">
            <span className="hello" style={{ justifySelf: "start" }}>
              20% Off All Programs · Daily Follow-Ups Included
            </span>
            <h1 id="plans-hero-heading">
              Choose the nutrition plan that suits your pace
            </h1>
            <p className="lead">
              Every online program by{" "}
              <span translate="no">{SITE_CONTACT.brand}</span> (
              {SITE_CONTACT.credential}, 12+ years experience) includes a
              personalised Tamil &amp; Indian diet chart, daily WhatsApp
              follow-ups and lab-report review. Or start with a single
              consultation: <strong>₹800 (Phone Call)</strong> or{" "}
              <strong>₹500 (WhatsApp Chat)</strong>.
            </p>
          </div>

          <PlanGrid headingLevel="h2" />
        </section>

        <section
          className="ref-faq-section plans"
          aria-labelledby="plans-faq-heading"
        >
          <Reveal className="wrap">
            <div className="ref-section-head">
              <h2 id="plans-faq-heading" style={{ color: "var(--leaf)" }}>
                Questions about plans &amp; consultations
              </h2>
            </div>

            <FaqAccordion
              items={PLAN_FAQS}
              listClassName="ref-faq-list"
              itemClassName="ref-faq-item"
            />
          </Reveal>
        </section>

        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
