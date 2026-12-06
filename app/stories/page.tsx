import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Reveal } from "@/components/Reveal";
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

const CLIENT_STORIES = [
  {
    quote:
      "My cycles became regular after 4 months with Sarath. The best part was I never had to starve myself or cut out home food.",
    result: "Regular cycles in 4 months",
    initial: "P",
    name: "Priya S.",
    program: "PCOS / PCOD & weight balance",
  },
  {
    quote:
      "With simple Tamil-friendly swaps and daily check-ins, my thyroid fatigue eased and I lost 6 kg steadily without feeling weak.",
    result: "6 kg fat loss & steady energy",
    initial: "K",
    name: "Kavitha M.",
    program: "Thyroid health & fat loss",
  },
  {
    quote:
      "After delivery I was exhausted and worried about milk supply. Sarath built quick family-pot meals that restored my energy and helped me drop 5 kg safely.",
    result: "5 kg gentle fat loss & better energy",
    initial: "A",
    name: "Anitha R.",
    program: "Postpartum & lactation recovery",
  },
  {
    quote:
      "Daily WhatsApp follow-ups kept me consistent even during work travel and family weddings. No rebound weight after finishing my 3-month plan.",
    result: "8 kg lost with zero rebound",
    initial: "D",
    name: "Deepa V.",
    program: "Sustainable weight & fat loss",
  },
];

export default function StoriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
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
        name: "Stories",
        item: `${SITE_URL}/stories`,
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
        <section className="wrap" aria-labelledby="stories-hero-heading">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Stories</span>
          </nav>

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

          <div className="stories">
            {CLIENT_STORIES.map((story) => (
              <article key={story.name} className="story">
                <q>{story.quote}</q>
                <span className="result">{story.result}</span>
                <div className="who">
                  <i aria-hidden="true">{story.initial}</i>
                  <div>
                    <b>{story.name}</b>
                    <small>{story.program}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
