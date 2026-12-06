import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Reveal } from "@/components/Reveal";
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

const PLANS = [
  {
    name: "1 Month Plan",
    duration: "1 month · to get started",
    comparePrice: "₹12,499",
    price: "₹9,999",
    discount: "20% off",
    features: [
      "Personalised clinical diet chart",
      "Daily follow-up check-ins",
      "Direct WhatsApp chat support",
      "Tamil & Indian meal swap options",
    ],
    featured: false,
  },
  {
    name: "2 Months Plan",
    duration: "2 months · steady hormone & fat-loss momentum",
    comparePrice: "₹18,749",
    price: "₹14,999",
    discount: "20% off",
    tag: "Most chosen",
    features: [
      "Personalised clinical diet chart",
      "Daily follow-up review calls",
      "Direct WhatsApp support",
      "Blood report evaluation & plan updates",
      "Eating-out & travel guidance",
    ],
    featured: true,
  },
  {
    name: "3 Months Plan",
    duration: "3 months · complete transformation",
    comparePrice: "₹31,249",
    price: "₹24,999",
    discount: "20% off",
    features: [
      "Personalised clinical diet chart",
      "Daily follow-up review calls",
      "Plan reviewed against new lab reports",
      "Priority WhatsApp support",
      "Long-term maintenance transition",
    ],
    featured: false,
  },
];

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
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Plans",
            item: `${SITE_URL}/plans`,
          },
        ],
      },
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
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Plans</span>
          </nav>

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

          <div className="plan-grid">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={plan.featured ? "plan pick" : "plan"}
              >
                {plan.tag ? <span className="tag">{plan.tag}</span> : null}
                <h2>{plan.name}</h2>
                <p className="for">{plan.duration}</p>
                <div className="price-row">
                  <span className="price">{plan.price}</span>
                  <s
                    className="price-compare"
                    aria-label={`Regular price ${plan.comparePrice}`}
                  >
                    {plan.comparePrice}
                  </s>
                  <span className="price-save">{plan.discount}</span>
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  className={plan.featured ? "btn btn-primary" : "btn btn-ghost"}
                  href="#book"
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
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

            <div className="ref-faq-list">
              {PLAN_FAQS.map((faq) => (
                <details key={faq.question} className="ref-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
