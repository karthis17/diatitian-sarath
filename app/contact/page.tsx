import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Reveal } from "@/components/Reveal";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation | Dietitian Sarath",
  description:
    "Book an online nutrition consultation with Dietitian Sarath (MSc Clinical Nutrition, 12+ years experience). Phone Call Consultation (₹800) or WhatsApp Chat Consultation (₹500).",
  keywords: [
    "book dietitian consultation online",
    "Dietitian Sarath contact",
    "WhatsApp nutrition consultation India",
    "Tamil dietitian appointment",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Book a Consultation | Dietitian Sarath",
    description:
      "Schedule your Phone Call (₹800) or WhatsApp Chat (₹500) consultation with Dietitian Sarath.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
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
            name: "Contact & Book Now",
            item: `${SITE_URL}/contact`,
          },
        ],
      },
      {
        "@type": "ContactPage",
        name: `Contact ${SITE_CONTACT.brand}`,
        url: `${SITE_URL}/contact`,
        mainEntity: {
          "@type": "Person",
          name: "Sarath Kumar P",
          alternateName: SITE_CONTACT.brand,
          telephone: SITE_CONTACT.phonePrimaryDisplay,
          email: SITE_CONTACT.email,
        },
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
        <section className="wrap" aria-labelledby="contact-hero-heading">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Contact &amp; Book Now</span>
          </nav>

          <div className="head">
            <span className="hello" style={{ justifySelf: "start" }}>
              100% Online · Phone Call (₹800) &amp; WhatsApp Chat (₹500)
            </span>
            <h1 id="contact-hero-heading">
              Book your consultation with{" "}
              <span translate="no">{SITE_CONTACT.brand}</span>
            </h1>
            <p className="lead">
              Choose a 1-on-1 Phone Call Consultation (₹800) or WhatsApp Chat
              Consultation (₹500). Tell us what you’re dealing with and we’ll
              build a practical, Tamil-friendly plan together.
            </p>
          </div>

          <div className="ref-contact-grid">
            <article className="ref-contact-card">
              <span
                className="ref-contact-icon ref-contact-icon--wa"
                aria-hidden="true"
              >
                💬
              </span>
              <h2>WhatsApp Chat (₹500)</h2>
              <p>
                Message directly on WhatsApp to start a chat consultation or
                share your recent blood reports.
              </p>
              <a
                href={SITE_CONTACT.whatsappPrimaryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {SITE_CONTACT.phonePrimaryDisplay} →
              </a>
            </article>

            <article className="ref-contact-card">
              <span className="ref-contact-icon" aria-hidden="true">
                📞
              </span>
              <h2>Phone Call (₹800)</h2>
              <p>
                Book a 1-on-1 Phone Call Consultation to walk through your lab
                markers, symptoms and daily routine.
              </p>
              <a
                href={`tel:${SITE_CONTACT.phonePrimaryDisplay.replace(/\s+/g, "")}`}
              >
                Call {SITE_CONTACT.phonePrimaryDisplay} →
              </a>
            </article>

            <article className="ref-contact-card">
              <span className="ref-contact-icon" aria-hidden="true">
                ✉️
              </span>
              <h2>Email &amp; Alternate Line</h2>
              <p>
                Reach out by email or call our alternate WhatsApp/phone number
                for scheduling support.
              </p>
              <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email} →</a>
            </article>
          </div>
        </section>

        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
