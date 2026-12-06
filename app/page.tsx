import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { VideoIntroBlock } from "@/components/VideoIntroBlock";
import { FloatingCtas } from "@/components/FloatingCtas";
// Optional before/after lab result card — import and render only when you have real, verified lab numbers:
// import { ResultCard } from "@/components/ResultCard";
import { CLIENT_STORIES, HOME_FAQS, PLANS } from "@/lib/content";
import { SERVICES, SITE_CONTACT, SITE_URL } from "@/lib/services";
import sarathHero from "@/public/images/sarath-hero.jpg";
import plumKitchenImg from "@/public/images/services/pcod-pcos.jpg";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: SITE_URL,
  },
};

type ProgramCategory =
  | "Hormones"
  | "Weight & metabolism"
  | "Women's life stages";

const PROGRAM_CATEGORIES: readonly ProgramCategory[] = [
  "Hormones",
  "Weight & metabolism",
  "Women's life stages",
];

const SERVICE_CATEGORY_MAP: Record<string, ProgramCategory> = {
  "weight-loss": "Weight & metabolism",
  "pcod-pcos": "Hormones",
  thyroid: "Hormones",
  "fertility-conception": "Women's life stages",
  "periods-hormone-balance": "Hormones",
  "menopause-care": "Women's life stages",
  "postpartum-recovery": "Women's life stages",
  "womens-wellness": "Women's life stages",
  "fatty-liver": "Weight & metabolism",
  "diabetes-care": "Weight & metabolism",
};

const PLAN_PER_MONTH: Record<string, string> = {
  "1 Month Plan": "₹9,999 / month",
  "2 Months Plan": "₹7,500 / month",
  "3 Months Plan": "₹8,333 / month",
};

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Share your history, lab reports and goals via phone call (₹800) or WhatsApp chat (₹500).",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Personalised plan",
    description:
      "Get a Tamil-friendly diet plan built around your condition, routine and food preferences.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Daily follow-ups",
    description:
      "Check in every day so the plan adjusts as your body responds.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Lasting habits",
    description:
      "Build routines you enjoy, so results hold long after the plan ends.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z" />
        <path d="m9 10 2 2 4-4" />
      </svg>
    ),
  },
] as const;

const PLACEHOLDER_STORIES = [
  {
    id: "placeholder-1",
    quote:
      "Replace with real testimonial — share how daily WhatsApp check-ins and home meals helped this client.",
    result: "Placeholder result",
    initial: "R",
    name: "Replace with client name",
    program: "Replace with program name",
  },
  {
    id: "placeholder-2",
    quote:
      "Replace with real testimonial — add a verified client quote about their experience and consistency.",
    result: "Placeholder result",
    initial: "R",
    name: "Replace with client name",
    program: "Replace with program name",
  },
] as const;

export default function HomePage() {
  const heroStory = CLIENT_STORIES[0];
  const featuredStories = CLIENT_STORIES.slice(0, 2);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <SiteHeader bookHref="#book" />

      <main id="main-content" className="hm-main">
        {/* 1. HERO (White) */}
        <section className="hm-hero-section">
          <div className="wrap hm-hero">
            <div className="hm-hero-copy">
              <h1>
                Eat well for your hormones, without giving up the food you love.
              </h1>
              <p className="lead hm-body-copy">
                Evidence-based, practical and Tamil-friendly online nutrition
                programs by <span translate="no">Dietitian Sarath</span> (
                {SITE_CONTACT.credential}, 12+ years experience) for weight
                loss, PCOS/PCOD, thyroid, fertility and women’s wellness.
              </p>
              <div className="hm-hero-actions">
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

              <ul
                className="hm-trust-row"
                aria-label="Credentials and care highlights"
              >
                <li>12+ years experience</li>
                <li>MSc Clinical Nutrition</li>
                <li>NASM Certified</li>
                <li>Daily WhatsApp follow-ups</li>
              </ul>
            </div>

            <div className="hm-hero-media">
              <div className="hm-hero-frame">
                <Image
                  src={sarathHero}
                  alt="Dietitian Sarath, MSc Clinical Nutrition, Clinical Dietitian and Nutrition Expert seated at his clinic desk"
                  className="hm-hero-photo"
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 460px, 46vw"
                  placeholder="blur"
                  preload={true}
                />
              </div>
            </div>
          </div>
        </section>



        {/* 3. PLUM QUOTE SECTION (Deep Plum --dark-bg) */}
        <section className="hm-section hm-plum" id="about">
          <div className="wrap hm-plum-grid">
            <div className="hm-plum-copy">
              <span className="hm-plum-mark" aria-hidden="true">
                “
              </span>
              <h2>
                Good nutrition should feel like a conversation, not a rulebook.
              </h2>
              <div className="hm-plum-paragraphs">
                <p>
                  We start with your day: what you cook, when you’re hungry,
                  what your family eats. Then we build a plan around it, using
                  foods from your own kitchen.
                </p>
                <p>
                  Every plan is backed by 12+ years of clinical experience and
                  training ({SITE_CONTACT.credential}) and adjusted daily as
                  your body responds — evidence-based, practical and
                  Tamil-friendly.
                </p>
              </div>



              <p className="hm-plum-sign" translate="no">
                – Dietitian Sarath
              </p>
            </div>

           
          </div>
        </section>

        {/* 4. PROGRAMS GRID (White --bg) */}
        <section className="hm-section hm-section--white" id="programs">
          <div className="wrap hm-wrap-wide">
            <div className="hm-head">
              <h2>Care for what you’re dealing with</h2>
              <p className="lead hm-body-copy">
                Explore all 10 online nutrition programs below. Open any service
                page for details, or we’ll fine-tune it together on your call.
              </p>
              <ul className="hm-legend" aria-label="Program focus areas">
                {PROGRAM_CATEGORIES.map((category) => (
                  <li key={category} className="hm-legend-item">
                    {category}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hm-programs">
              {SERVICES.map((service) => {
                const category =
                  SERVICE_CATEGORY_MAP[service.slug] ?? "Women's life stages";
                return (
                  <Link
                    key={service.slug}
                    className={`hm-prog prog--${service.tone}`}
                    href={`/services/${service.slug}`}
                  >
                    <div className="hm-prog-media hm-food-frame">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        className="hm-food-img hm-prog-img"
                        sizes="(max-width: 519px) 92vw, (max-width: 1099px) 46vw, 240px"
                      />
                    </div>
                    <div className="hm-prog-body">
                      <span className="hm-prog-tag">{category}</span>
                      <h3>{service.title}</h3>
                      <p className="hm-prog-desc">{service.shortDescription}</p>
                      <span className="hm-prog-cta">
                        <span>Start This Program</span>
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. PROCESS (Pale Pink --tint) */}
        <section className="hm-section hm-section--tint" id="process">
          <div className="wrap">
            <div className="hm-head">
              <h2>From first call to lasting change</h2>
            </div>

            <ol className="hm-steps">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="hm-step">
                  <div className="hm-step-top">
                    <span className="hm-step-num" aria-hidden="true">
                      {step.number}
                    </span>
                    <span className="hm-step-icon" aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p className="hm-body-copy">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. PRICING (White --bg) */}
        <section className="hm-section hm-section--white" id="plans">
          <div className="wrap">
            <div className="hm-head">
              <h2>Choose the pace that suits you</h2>
              <p className="lead hm-body-copy">
                Every online program includes a personalised diet chart, daily
                follow-ups and WhatsApp support.
              </p>
            </div>

            <div className="hm-plan-grid">
              {PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={
                    plan.featured ? "hm-plan hm-plan--pick" : "hm-plan"
                  }
                >
                  {plan.tag ? (
                    <span className="hm-plan-tag">{plan.tag}</span>
                  ) : null}
                  <h3>{plan.name}</h3>
                  <p className="hm-plan-for">{plan.duration}</p>

                  <div className="hm-plan-pricing">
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
                    <p className="hm-plan-monthly">
                      {PLAN_PER_MONTH[plan.name]}
                    </p>
                  </div>

                  <ul className="hm-plan-list">
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <a
                    className={
                      plan.featured
                        ? "btn btn-primary hm-plan-btn"
                        : "btn btn-ghost hm-plan-btn"
                    }
                    href="#book"
                  >
                    Get Started
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SOCIAL PROOF (Pale Pink --tint) */}
        <section className="hm-section hm-section--tint" id="stories">
          <div className="wrap">
            <div className="hm-head">
              <h2>Real people, real progress</h2>
              <p className="lead hm-body-copy">
                Client stories from home kitchens across India and abroad.
              </p>
            </div>

            <div className="hm-stories">
              {featuredStories.map((story) => (
                <article key={story.name} className="hm-story">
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

              {PLACEHOLDER_STORIES.map((placeholder) => (
                <article
                  key={placeholder.id}
                  className="hm-story hm-story--placeholder"
                >
                  <span className="hm-placeholder-label">
                    Replace with real testimonial
                  </span>
                  <q>{placeholder.quote}</q>
                  <span className="result">{placeholder.result}</span>
                  <div className="who">
                    <i aria-hidden="true">{placeholder.initial}</i>
                    <div>
                      <b>{placeholder.name}</b>
                      <small>{placeholder.program}</small>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Optional Before / After lab result card — uncomment and pass real, verified client numbers:
            <div className="hm-results-slot">
              <ResultCard
                markerName="HbA1c"
                beforeValue="7.4%"
                afterValue="5.9%"
                timeframe="12 weeks"
                note="With medical supervision and Tamil-friendly home meals."
              />
            </div>
            */}

            <VideoIntroBlock />
          </div>
        </section>

        {/* 8. FAQ (White --bg) */}
        <section className="hm-section hm-section--white" id="faq">
          <div className="wrap">
            <div className="hm-head">
              <h2>Things people ask before they start</h2>
            </div>
            <FaqAccordion
              items={HOME_FAQS}
              defaultOpenFirst={true}
              listClassName="hm-faq"
            />
          </div>
        </section>

        {/* 9. BOOKING SECTION (Deep Plum gradient) */}
        <BookingSection />
      </main>

      <SiteFooter />
      <FloatingCtas />
    </>
  );
}
