import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BookingSection } from "@/components/BookingSection";
import { Reveal } from "@/components/Reveal";
import {
  getServiceBySlug,
  SERVICES,
  SITE_CONTACT,
  SITE_URL,
} from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Program Not Found",
    };
  }

  const canonicalPath = `/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_URL}${canonicalPath}`,
      type: "website",
      images: [
        {
          url: service.image.src,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [service.image.src],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);
  const pageUrl = `${SITE_URL}/services/${service.slug}`;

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
            name: "Programs",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: `${service.title} Nutrition Program`,
        description: service.seoDescription,
        url: pageUrl,
        serviceType: service.title,
        areaServed: {
          "@type": "Place",
          name: "India & Worldwide (Online)",
        },
        provider: {
          "@type": "Person",
          name: SITE_CONTACT.brand,
          jobTitle: `${SITE_CONTACT.title} (${SITE_CONTACT.credential})`,
          email: SITE_CONTACT.email,
          telephone: SITE_CONTACT.phonePrimaryDisplay,
        },
        offers: [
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
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
        <section
          className="wrap service-hero"
          aria-labelledby="service-hero-heading"
        >
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Programs</Link>
              <span aria-hidden="true">/</span>
              <span>{service.title}</span>
            </nav>

            <span className="hello">
              <b aria-hidden="true">{service.icon}</b>
              {service.eyebrow}
            </span>
            <h1 id="service-hero-heading">{service.heroTitle}</h1>
            <p className="lead">{service.heroLead}</p>

            <div className="actions">
              <a className="btn btn-primary" href="#book">
                Book a Consultation
              </a>
              <a
                className="btn btn-ghost"
                href={SITE_CONTACT.whatsappPrimaryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <aside
            className={`service-summary-card service-summary-card--${service.tone}`}
            aria-label={`${service.title} program summary`}
          >
            <div className="service-detail-media">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                preload={true}
                placeholder="blur"
                className="service-card-img"
                sizes="(max-width: 899px) 90vw, 440px"
              />
            </div>

            <div>
              <h2
                style={{ fontSize: "clamp(1.35rem, 1.15rem + 0.7vw, 1.6rem)" }}
              >
                {service.title}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                <span translate="no">{SITE_CONTACT.brand}</span> ·{" "}
                {SITE_CONTACT.credential}
              </p>
            </div>

            <div className="service-meta-box">
              <div className="service-meta-row">
                <span>Best suited for</span>
                <strong>{service.whoItIsFor}</strong>
              </div>
              <div className="service-meta-row">
                <span>Typical timeline</span>
                <strong>{service.timeline}</strong>
              </div>
              <div className="service-meta-row">
                <span>Follow-ups</span>
                <strong>{service.checkIns}</strong>
              </div>
              <div className="service-meta-row">
                <span>Kitchen style</span>
                <strong>{service.kitchenFocus}</strong>
              </div>
            </div>
          </aside>
        </section>

        <section className="about" aria-labelledby="service-approach-heading">
          <Reveal className="wrap">
            <h2 id="service-approach-heading">
              How we approach {service.title.toLowerCase()} together
            </h2>
            <div>
              {service.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="sign" translate="no">
                – Sarath
              </p>
            </div>
          </Reveal>
        </section>

        <section className="wrap" aria-labelledby="service-pillars-heading">
          <Reveal>
            <div className="head">
              <h2 id="service-pillars-heading">What your plan focuses on</h2>
              <p className="lead">
                Practical clinical pillars adapted to your lab reports, work
                hours and family meals.
              </p>
            </div>
            <div className="pillars-grid">
              {service.pillars.map((pillar) => (
                <article key={pillar.title} className="pillar-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section
          className="steps-section"
          aria-labelledby="service-symptoms-heading"
        >
          <Reveal className="wrap">
            <div className="head">
              <h2 id="service-symptoms-heading">
                Signs &amp; goals this {service.title.toLowerCase()} program
                helps with
              </h2>
              <p className="lead">
                Ideal if you are experiencing any of the following and want
                structured, Tamil-friendly guidance.
              </p>
            </div>
            <ul className="tick-list symptoms-grid">
              {service.symptoms.map((symptom) => (
                <li key={symptom.title}>
                  <strong>{symptom.title}:</strong> {symptom.description}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="meal-band" aria-labelledby="service-sample-heading">
          <Reveal className="wrap">
            <div className="head">
              <h2 id="service-sample-heading">
                What a typical day can look like
              </h2>
              <p className="lead">
                Sample Indian and Tamil-friendly home meals — customised during
                your consultation to match your preferences and cooking
                schedule.
              </p>
            </div>
            <div className="meal-grid">
              {service.sampleDay.map((meal) => (
                <article key={meal.time} className="meal-card">
                  <span className="meal-time">{meal.time}</span>
                  <h3>{meal.title}</h3>
                  <p>{meal.details}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="wrap" aria-labelledby="service-included-heading">
          <Reveal className="checklist-split">
            <div className="info-panel">
              <h2 id="service-included-heading">Included in this program</h2>
              <ul className="tick-list">
                {service.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div style={{ marginTop: "0.5rem" }}>
                <Link className="btn btn-ghost" href="/#plans">
                  Compare 1, 2 &amp; 3-Month Plans
                </Link>
              </div>
            </div>

            <div>
              <div className="head" style={{ marginBottom: "1rem" }}>
                <h2>Common questions on {service.title}</h2>
              </div>
              <div className="faq">
                {service.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section
          className="plans"
          aria-labelledby="service-other-heading"
        >
          <Reveal className="wrap">
            <div className="head">
              <h2 id="service-other-heading">Explore other nutrition programs</h2>
            </div>
            <ServiceGrid items={otherServices} ctaLabel="View Program" />
          </Reveal>
        </section>

        <BookingSection
          defaultProgram={service.title}
          heading={`Start your ${service.title} plan`}
          description="Book a Phone Call Consultation (₹800) or WhatsApp Chat Consultation (₹500). Share your reports and daily routine, and we’ll build a practical plan together."
        />
      </main>

      <SiteFooter />
    </>
  );
}
