import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ReviewReels } from "@/components/ReviewReels";
import { Reveal } from "@/components/Reveal";
import { buildBreadcrumbJsonLd } from "@/lib/content";
import { REVIEW_MEDIA } from "@/lib/reviews";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";

export const metadata: Metadata = {
  title: "Client Success Stories & Real Results | Dietitian Sarath",
  description:
    "Read real client transformations with Dietitian Sarath (MSc Clinical Nutrition, 12+ years experience): regular PCOS/PCOD cycles, thyroid fat loss, postpartum energy and lasting habits.",
  keywords: [
    "PCOS dietitian reviews India",
    "Dietitian Sarath success stories",
    "thyroid weight loss results Tamil",
    "clinical nutrition client testimonials",
  ],
  alternates: {
    canonical: "/stories",
  },
  openGraph: {
    title: "Client Success Stories & Real Results | Dietitian Sarath",
    description:
      "Real client progress with Tamil & Indian home meals and daily WhatsApp follow-ups.",
    url: `${SITE_URL}/stories`,
    type: "website",
  },
};

export default function StoriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    ...buildBreadcrumbJsonLd([
      { label: "Home", href: "/" },
      { label: "Stories", href: "/stories" },
    ]),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader bookHref="#book" />

      <main id="main-content">
        <section className="wrap" aria-labelledby="stories-hero-heading">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Stories" }]} />

          <div className="head">
            <span className="hello" style={{ justifySelf: "start" }}>
              12+ Years Experience · Real Kitchen Results
            </span>
            <h1 id="stories-hero-heading">Real people, real progress</h1>
            <p className="lead">
              How clients across Tamil Nadu, India and worldwide built calmer
              hormones, steadier energy and sustainable fat loss with{" "}
              <span translate="no">{SITE_CONTACT.brand}</span>.
            </p>
          </div>

          <ReviewReels
            items={REVIEW_MEDIA}
            layout="grid"
            ariaLabel="All client video and screenshot reviews"
          />
        </section>

        <section
          className="ref-cta-banner"
          aria-labelledby="stories-cta-heading"
        >
          <Reveal className="wrap ref-cta-grid">
            <div className="proof">
              <div>
                <strong>12+ Years</strong>
                Clinical nutrition experience
              </div>
              <div>
                <strong>Daily</strong>
                WhatsApp follow-ups
              </div>
              <div>
                <strong>20% Off</strong>
                1, 2 &amp; 3-month plans
              </div>
            </div>

            <div className="ref-cta-copy">
              <h2 id="stories-cta-heading">
                Ready to start your own progress story?
              </h2>
              <p>
                Begin with a Phone Call Consultation (₹800) or WhatsApp Chat
                Consultation (₹500) and get a practical plan built around your
                family kitchen.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="#book">
                  Book a Consultation
                </a>
                <Link className="btn btn-ghost" href="/plans">
                  Compare Plans
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
