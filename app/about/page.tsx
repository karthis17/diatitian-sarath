import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Reveal } from "@/components/Reveal";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";
import sarathHero from "@/public/images/sarath-hero.jpg";
import nasmCertificate from "@/public/images/nasm-certificate.jpg";
import wellnessImg from "@/public/images/services/womens-wellness.jpg";

export const metadata: Metadata = {
  title:
    "About Dietitian Sarath Kumar P | 12+ Years Clinical Nutrition & NASM Coach",
  description:
    "Learn about Dietitian Sarath Kumar P (MSc Clinical Nutrition, NASM Certified Nutrition Coach) with 12+ years of clinical experience. Evidence-based, Tamil & Indian home-food nutrition programs with daily follow-ups.",
  keywords: [
    "Dietitian Sarath Kumar P",
    "MSc Clinical Nutrition",
    "NASM Certified Nutrition Coach",
    "12 years experience dietitian",
    "Tamil clinical dietitian online",
    "Indian women wellness nutritionist",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title:
      "About Dietitian Sarath Kumar P | Clinical Dietitian & Nutrition Coach",
    description:
      "12+ years of clinical experience. MSc Clinical Nutrition & NASM Certified Nutrition Coach helping clients with PCOS/PCOD, thyroid, weight loss and hormone balance.",
    url: `${SITE_URL}/about`,
    type: "profile",
  },
};

const STORY_POINTS = [
  {
    title:
      "1. Clinical Expertise Over Crash Diets (MSc Clinical Nutrition & NASM Certified)",
    body: "With over 12 years of hands-on clinical nutrition experience, an MSc in Clinical Nutrition, and certification as an NASM Certified Nutrition Coach, Sarath Kumar P approaches every client through physiology and lab markers rather than one-size-fits-all templates. Every recommendation is grounded in evidence-based nutrition science.",
  },
  {
    title: "2. Kitchen-First Nutrition: Everyday Tamil & Indian Home Food",
    body: "Sustainable health should never require cooking separate gourmet meals or giving up traditional flavours. Plans are built around idli, dosa, rice, sambar, poriyal, chapati, dal and familiar family dishes — adjusted in portion, protein pairing and meal timing so the whole household can eat together.",
  },
  {
    title:
      "3. Root-Cause Hormone & Metabolic Care (PCOS, Thyroid & Fertility)",
    body: "Weight gain, fatigue, acne, hair fall and irregular periods are signals, not isolated flaws. By reviewing TSH, fasting insulin, HbA1c, ferritin, vitamin D and B12 alongside your symptoms, each plan targets insulin sensitivity, gut health and hormone balance at the root.",
  },
  {
    title:
      "4. Science-Backed Weight Loss Without Supplements or Starvation",
    body: "Fat loss shouldn’t cost your muscle strength, hair or energy. Instead of detox teas, meal-replacement shakes or extreme calorie cuts, we structure balanced protein, high-volume vegetables and smart evening snacks that keep hunger calm and results lasting.",
  },
  {
    title: "5. Daily WhatsApp Follow-Ups for Real-Life Consistency",
    body: "Real life includes busy office days, family functions, travel and unexpected cravings. That’s why every program includes daily WhatsApp follow-ups — giving you real-time meal swaps, quick feedback and steady accountability without waiting a full week to course-correct.",
  },
  {
    title: "6. Online Consultations Across India & Worldwide",
    body: "Whether you live in Chennai, Bengaluru, Mumbai or abroad, everything runs smoothly online. Start with a 1-on-1 Phone Call Consultation (₹800) or WhatsApp Chat Consultation (₹500) to map out your labs, routine and personalised nutrition roadmap.",
  },
];

const CORE_SERVICES = [
  {
    title: "1. Clinical Hormone & Condition Management",
    body: "Targeted nutrition programs for PCOS/PCOD, hypothyroidism, Hashimoto’s, irregular periods, PMS, perimenopause and menopause — aligned with your doctor’s care and lab reports.",
  },
  {
    title: "2. Sustainable Weight & Fat Loss",
    body: "Lose stubborn belly and hormonal weight steadily at a healthy 2–3 kg/month pace using high-satiety Tamil & Indian home meals with zero rebound.",
  },
  {
    title: "3. Fertility, Postpartum & Women’s Wellness",
    body: "Preconception egg-quality nutrition, IUI/IVF diet support, milk-safe postpartum recovery, and daily energy, gut and hair-fall care for busy women.",
  },
  {
    title: "4. Lab-Report Review & Daily Accountability",
    body: "Comprehensive evaluation of blood markers paired with daily WhatsApp check-ins, restaurant/travel guidance and long-term maintenance transitions.",
  },
];

export default function AboutPage() {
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
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        "@type": "Person",
        name: "Sarath Kumar P",
        alternateName: SITE_CONTACT.brand,
        jobTitle: `${SITE_CONTACT.title} (${SITE_CONTACT.credential})`,
        url: `${SITE_URL}/about`,
        email: SITE_CONTACT.email,
        telephone: SITE_CONTACT.phonePrimaryDisplay,
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "MSc Clinical Nutrition",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Certified Nutrition Coach",
            credentialCategory: "certificate",
            recognizedBy: {
              "@type": "Organization",
              name: "National Academy of Sports Medicine (NASM)",
            },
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
        {/* 1. Split Hero */}
        <section
          className="wrap ref-hero"
          aria-labelledby="about-hero-heading"
        >
          <div className="ref-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>About</span>
            </nav>


            <h1 id="about-hero-heading" className="ref-hero-title">
              Healing Through Food, Living Through Balance: The{" "}
              <span translate="no">{SITE_CONTACT.brand}</span> Story
            </h1>

            <p className="lead">
              For over <strong>12+ years</strong>,{" "}
              <strong translate="no">Sarath Kumar P</strong> (
              {SITE_CONTACT.credential}, NASM Certified Nutrition Coach) has
              helped clients overcome stubborn weight, PCOS/PCOD, thyroid
              imbalances and fatigue using practical, kitchen-first nutrition.
            </p>

            <p className="ref-hero-sub">
              No crash diets, powders or complicated recipes — just honest
              clinical guidance, everyday Tamil &amp; Indian home meals, and{" "}
              <strong>daily WhatsApp follow-ups</strong>.
            </p>

            <div className="actions">
              <a className="btn btn-primary" href="#book">
                Book a Consultation
              </a>
              <Link className="btn btn-ghost" href="/services">
                Explore Programs
              </Link>
            </div>
          </div>

          <div className="ref-hero-media">
            <div className="ref-hero-square">
              <Image
                src={sarathHero}
                alt="Dietitian Sarath Kumar P, MSc Clinical Nutrition and NASM Certified Nutrition Coach"
                fill
                preload={true}
                placeholder="blur"
                className="ref-hero-img"
                sizes="(max-width: 899px) 92vw, 420px"
              />
            </div>
          </div>
        </section>

 

        {/* 3. Core Services Split */}
        <section
          className="wrap ref-solution"
          aria-labelledby="about-services-heading"
        >
          <Reveal className="ref-solution-grid">
                        <div className="ref-solution-aside">
              <div className="ref-solution-media">
                <Image
                  src={wellnessImg}
                  alt="Indian home-cooked clinical nutrition meal bowl by Dietitian Sarath"
                  fill
                  placeholder="blur"
                  className="service-card-img"
                  sizes="(max-width: 899px) 92vw, 480px"
                />
              </div>

              <div className="proof about-proof">
                <div>
                  <strong>12+ Years</strong>
                  Clinical experience
                </div>
                <div>
                  <strong>Daily</strong>
                  WhatsApp follow-ups
                </div>
                <div>
                  <strong>NASM</strong>
                  Certified Coach
                </div>
              </div>
            </div>
            <div className="ref-solution-copy">
              <h2 id="about-services-heading">Core Services</h2>
              <div className="about-core-list">
                {CORE_SERVICES.map((item) => (
                  <div key={item.title} className="about-core-item">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
              <div className="actions" style={{ marginTop: "0.5rem" }}>
                <Link className="btn btn-primary" href="/services">
                  Explore All 8 Programs
                </Link>
              </div>
            </div>


          </Reveal>
        </section>

        {/* 4. Soft Pink Results & Consultation Banner */}
        <section
          className="ref-cta-banner"
          aria-labelledby="about-banner-heading"
        >
          <Reveal className="wrap ref-cta-grid">
            <div className="ref-sample-cards">
              <article className="ref-sample-mini">
                <span className="meal-time">Phone Consultation</span>
                <h3>₹800 · 1-on-1 Call</h3>
                <p>
                  Detailed clinical assessment of your labs, symptoms, daily
                  schedule and food preferences.
                </p>
              </article>
              <article className="ref-sample-mini">
                <span className="meal-time">WhatsApp Consultation</span>
                <h3>₹500 · Chat Review</h3>
                <p>
                  Structured WhatsApp consultation to review your goals, routine
                  and best-fit program.
                </p>
              </article>
            </div>

            <div className="ref-cta-copy">
              <h2 id="about-banner-heading">
                Book a Diet Consultation for Lasting Results
              </h2>
              <p>
                Every 1, 2 and 3-month program includes a personalised Tamil
                &amp; Indian diet chart, daily follow-ups and 20% package
                savings.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="#book">
                  Book Now
                </a>
                <Link className="btn btn-ghost" href="/plans">
                  Compare Plans (20% Off)
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. 3-Column Contact Cards */}
        <section
          className="wrap ref-contact-section"
          aria-labelledby="about-contact-heading"
        >
          <Reveal>
            <div className="ref-section-head">
              <h2 id="about-contact-heading" style={{ color: "var(--leaf)" }}>
                Start Your Transformation: Contact{" "}
                <span translate="no">{SITE_CONTACT.brand}</span> for Expert
                Guidance
              </h2>
              <p className="lead">
                Reach out directly via WhatsApp, phone call or the online
                consultation form below.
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
                <h3>WhatsApp Us (₹500)</h3>
                <p>
                  Start a WhatsApp Chat Consultation to discuss your symptoms,
                  reports and meal preferences directly.
                </p>
                <a
                  href={SITE_CONTACT.whatsappPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp →
                </a>
              </article>

              <article className="ref-contact-card">
                <span className="ref-contact-icon" aria-hidden="true">
                  📞
                </span>
                <h3>Call Us (₹800)</h3>
                <p>
                  Book a 1-on-1 Phone Call Consultation to review your lab
                  markers, routine and clinical nutrition goals.
                </p>
                <a
                  href={`tel:${SITE_CONTACT.phonePrimaryDisplay.replace(/\s+/g, "")}`}
                >
                  {SITE_CONTACT.phonePrimaryDisplay} →
                </a>
              </article>

              <article className="ref-contact-card">
                <span className="ref-contact-icon" aria-hidden="true">
                  📅
                </span>
                <h3>Book an Appointment</h3>
                <p>
                  Reserve your slot online and pick a convenient time for your
                  personalised consultation.
                </p>
                <a href="#book">Schedule Online →</a>
              </article>
            </div>
          </Reveal>
        </section>

        {/* 6. Consultation Booking Form */}
        <BookingSection />

        {/* 7. Verified NASM Certificate at the End */}
        <section
          className="cert-section"
          id="certificate"
          aria-labelledby="about-cert-heading"
        >
          <Reveal className="wrap">
            <div className="ref-section-head">
              <span className="hello">
                Verified Credential
              </span>
              <h2 id="about-cert-heading">
                Certified Nutrition Coach — NASM
              </h2>
              <p className="lead">
                Official certification conferred by the National Academy of
                Sports Medicine upon <strong>Sarath Kumar P</strong>.
              </p>
            </div>

            <article className="cert-card">
              <div className="cert-media">
                <Image
                  src={nasmCertificate}
                  alt="National Academy of Sports Medicine Certified Nutrition Coach certificate conferred upon Sarath Kumar P, Certificate Number 1261801554, Expiration Date 06/11/2028"
                  className="cert-img"
                  placeholder="blur"
                  sizes="(max-width: 899px) 92vw, 760px"
                />
              </div>

              <dl className="cert-meta">
                <div>
                  <dt>Issuing Body</dt>
                  <dd>National Academy of Sports Medicine (NASM)</dd>
                </div>
                <div>
                  <dt>Conferred Upon</dt>
                  <dd>Sarath Kumar P</dd>
                </div>
                <div>
                  <dt>Certificate Number</dt>
                  <dd>1261801554</dd>
                </div>
                <div>
                  <dt>Valid Through</dt>
                  <dd>06/11/2028</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
