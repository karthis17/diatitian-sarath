import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  buildBreadcrumbJsonLd,
  PHONE_TEL_HREF,
  type FaqItem,
} from "@/lib/content";
import { SITE_CONTACT, SITE_URL } from "@/lib/services";
import sarathHero from "@/public/images/sarath-hero.jpg";
import nasmCertificate from "@/public/images/nasm-certificate.jpg";
import wellnessImg from "@/public/images/services/womens-wellness.jpg";

export const metadata: Metadata = {
  title:
    "About Dietitian Sarath Kumar P | 12+ Years Clinical Nutrition & NASM Coach",
  description:
    "Meet Dietitian Sarath Kumar P (MSc Clinical Nutrition, NASM Certified Nutrition Coach) with 12+ years of clinical experience. Evidence-based Tamil & Indian home-food nutrition for PCOS, thyroid and weight loss, with daily WhatsApp follow-ups.",
  keywords: [
    "Dietitian Sarath Kumar P",
    "MSc Clinical Nutrition dietitian",
    "NASM Certified Nutrition Coach India",
    "online dietitian Tamil Nadu",
    "PCOS diet plan online",
    "thyroid diet consultation",
    "weight loss dietitian Chennai",
    "Indian home food diet plan",
    "women's wellness nutritionist",
  ],
  alternates: { canonical: "/about" },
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
    title: "Clinical expertise over crash diets",
    tag: "MSc Clinical Nutrition & NASM Certified",
    body: "With over 12 years of hands-on clinical nutrition experience, an MSc in Clinical Nutrition and certification as an NASM Certified Nutrition Coach, Sarath Kumar P approaches every client through physiology and lab markers rather than one-size-fits-all templates. Every recommendation is grounded in evidence-based nutrition science.",
  },
  {
    title: "Kitchen-first Tamil & Indian home food",
    tag: "Idli, dosa, rice, sambar, chapati",
    body: "Sustainable health should never require cooking separate gourmet meals or giving up traditional flavours. Plans are built around idli, dosa, rice, sambar, poriyal, chapati, dal and familiar family dishes, adjusted in portion, protein pairing and meal timing so the whole household can eat together.",
  },
  {
    title: "Root-cause hormone & metabolic care",
    tag: "PCOS, thyroid & fertility",
    body: "Weight gain, fatigue, acne, hair fall and irregular periods are signals, not isolated flaws. By reviewing TSH, fasting insulin, HbA1c, ferritin, vitamin D and B12 alongside your symptoms, each plan targets insulin sensitivity, gut health and hormone balance at the root.",
  },
  {
    title: "Science-backed weight loss, no starvation",
    tag: "No supplements, no detox teas",
    body: "Fat loss shouldn’t cost your muscle strength, hair or energy. Instead of detox teas, meal-replacement shakes or extreme calorie cuts, we structure balanced protein, high-volume vegetables and smart evening snacks that keep hunger calm and results lasting.",
  },
  {
    title: "Daily WhatsApp follow-ups",
    tag: "Real-life consistency",
    body: "Real life includes busy office days, family functions, travel and unexpected cravings. That’s why every program includes daily WhatsApp follow-ups, giving you real-time meal swaps, quick feedback and steady accountability without waiting a full week to course-correct.",
  },
  {
    title: "Online consultations across India & worldwide",
    tag: "Chennai, Bengaluru, Mumbai & abroad",
    body: "Whether you live in Chennai, Bengaluru, Mumbai or abroad, everything runs smoothly online. Start with a 1-on-1 Phone Call Consultation (₹800) or a WhatsApp Chat Consultation (₹500) to map out your labs, routine and personalised nutrition roadmap.",
  },
];

const CORE_SERVICES = [
  {
    title: "Clinical hormone & condition management",
    body: "Targeted nutrition programs for PCOS/PCOD, hypothyroidism, Hashimoto’s, irregular periods, PMS, perimenopause and menopause, aligned with your doctor’s care and lab reports.",
  },
  {
    title: "Sustainable weight & fat loss",
    body: "Lose stubborn belly and hormonal weight steadily at a healthy 2–3 kg/month pace using high-satiety Tamil & Indian home meals with zero rebound.",
  },
  {
    title: "Fertility, postpartum & women’s wellness",
    body: "Preconception egg-quality nutrition, IUI/IVF diet support, milk-safe postpartum recovery, and daily energy, gut and hair-fall care for busy women.",
  },
  {
    title: "Lab-report review & daily accountability",
    body: "Comprehensive evaluation of blood markers paired with daily WhatsApp check-ins, restaurant and travel guidance, and long-term maintenance transitions.",
  },
];

const PROCESS = [
  {
    title: "Book a consultation",
    body: "Choose a ₹800 phone call or a ₹500 WhatsApp chat and share your goals, symptoms and daily routine.",
  },
  {
    title: "Lab & lifestyle review",
    body: "Your reports, medical history and food preferences are reviewed so the plan fits your body, not a template.",
  },
  {
    title: "Personalised diet chart",
    body: "Receive a Tamil & Indian home-food plan with portions, protein pairing and meal timing your family can follow.",
  },
  {
    title: "Daily follow-ups",
    body: "Get daily WhatsApp feedback, meal swaps and adjustments so you stay consistent through real life.",
  },
];

const CONDITIONS = [
  "PCOS / PCOD",
  "Hypothyroidism",
  "Hashimoto’s",
  "Weight & fat loss",
  "Irregular periods",
  "PMS",
  "Fertility & IUI/IVF diet",
  "Postpartum recovery",
  "Perimenopause & menopause",
  "Hair fall & fatigue",
];

const FAQS: readonly FaqItem[] = [
  {
    question: "Who is Dietitian Sarath Kumar P?",
    answer:
      "Sarath Kumar P is a clinical dietitian with an MSc in Clinical Nutrition, an NASM Certified Nutrition Coach, and more than 12 years of hands-on clinical experience helping clients with weight loss, PCOS/PCOD, thyroid conditions and hormone balance.",
  },
  {
    question: "Are the diet plans based on Tamil and Indian home food?",
    answer:
      "Yes. Plans are built around everyday foods such as idli, dosa, rice, sambar, poriyal, chapati and dal, adjusted for portion size, protein pairing and meal timing, so you don’t need separate meals or expensive ingredients.",
  },
  {
    question: "How much does a consultation cost?",
    answer:
      "A 1-on-1 Phone Call Consultation is ₹800 and a WhatsApp Chat Consultation is ₹500. One-, two- and three-month programs include a personalised diet chart, daily follow-ups and 20% package savings.",
  },
  {
    question: "Can I consult online if I live outside Tamil Nadu or India?",
    answer:
      "Yes. All consultations and follow-ups run online through phone and WhatsApp, so you can work with Sarath from anywhere in India or abroad.",
  },
  {
    question: "Do you recommend supplements, shakes or crash diets?",
    answer:
      "No. The approach avoids detox teas, meal-replacement shakes and extreme calorie cuts. Weight loss focuses on balanced protein, high-volume vegetables and sustainable habits at a healthy pace of about 2–3 kg per month.",
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
      ]),
      {
        "@type": "ProfilePage",
        url: `${SITE_URL}/about`,
        name: "About Dietitian Sarath Kumar P",
        mainEntity: {
          "@type": "Person",
          name: "Sarath Kumar P",
          alternateName: SITE_CONTACT.brand,
          jobTitle: `${SITE_CONTACT.title} (${SITE_CONTACT.credential})`,
          url: `${SITE_URL}/about`,
          email: SITE_CONTACT.email,
          telephone: SITE_CONTACT.phonePrimaryDisplay,
          knowsAbout: [
            "Clinical nutrition",
            "PCOS and PCOD diet",
            "Thyroid nutrition",
            "Weight loss",
            "Fertility and postpartum nutrition",
            "Indian home-food meal planning",
          ],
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
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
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

      <main id="main-content" className="ab">
        {/* 1. Hero */}
        <section className="wrap ab-hero" aria-labelledby="about-hero-heading">
          <div className="ab-hero-copy">
            <Breadcrumb
              items={[{ label: "Home", href: "/" }, { label: "About" }]}
            />

            <h1 id="about-hero-heading" className="ab-title">
              Healing through food, living through balance: the{" "}
              <span translate="no">{SITE_CONTACT.brand}</span> story
            </h1>

            <p className="ab-lead ab-justify">
              For over <strong>12 years</strong>,{" "}
              <strong translate="no">Sarath Kumar P</strong> (
              {SITE_CONTACT.credential}, NASM Certified Nutrition Coach) has
              helped clients overcome stubborn weight, PCOS/PCOD, thyroid
              imbalances and fatigue using practical, kitchen-first nutrition.
            </p>

            <p className="ab-sub ab-justify">
              No crash diets, powders or complicated recipes. Just honest
              clinical guidance, everyday Tamil &amp; Indian home meals, and{" "}
              <strong>daily WhatsApp follow-ups</strong>.
            </p>

            <div className="ab-actions">
              <a className="btn btn-primary" href="#book">
                Book a consultation
              </a>
              <Link className="btn btn-ghost" href="/services">
                Explore programs
              </Link>
            </div>
          </div>

          <div className="ab-hero-media">
            <div className="ab-photo">
              <Image
                src={sarathHero}
                alt="Dietitian Sarath Kumar P, MSc Clinical Nutrition and NASM Certified Nutrition Coach"
                fill
                preload={true}
                placeholder="blur"
                className="ab-photo-img"
                sizes="(max-width: 899px) 92vw, 440px"
              />
            </div>
            <div className="ab-badge">
              <strong>NASM</strong>
              <span>Certified Nutrition Coach</span>
            </div>
          </div>
        </section>

        {/* 2. Stats band */}
        <section className="ab-stats" aria-label="Credentials at a glance">
          <div className="wrap ab-stats-grid">
            <div>
              <strong>12+</strong>
              <span>Years of clinical experience</span>
            </div>
            <div>
              <strong>MSc</strong>
              <span>Clinical Nutrition</span>
            </div>
            <div>
              <strong>Daily</strong>
              <span>WhatsApp follow-ups</span>
            </div>
            <div>
              <strong>Online</strong>
              <span>Across India &amp; worldwide</span>
            </div>
          </div>
        </section>

        {/* 3. Philosophy */}
        <section
          className="wrap ab-section"
          aria-labelledby="about-story-heading"
        >
          <header className="ab-head">
            <h2 id="about-story-heading">
              Why clients trust Dietitian Sarath for lasting results
            </h2>
            <p className="ab-justify">
              Six principles shape every consultation, diet chart and follow-up,
              from the first phone call to long-term maintenance.
            </p>
          </header>

          <div className="ab-story-grid">
            {STORY_POINTS.map((item, i) => (
              <article key={item.title} className="ab-story-card">
                <span className="ab-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{item.title}</h3>
                <span className="ab-tag">{item.tag}</span>
                <p className="ab-justify">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Core services */}
        <section
          className="ab-services"
          aria-labelledby="about-services-heading"
        >
          <div className="wrap ab-services-grid">
            <div className="ab-services-aside">
              <div className="ab-services-photo">
                <Image
                  src={wellnessImg}
                  alt="Indian home-cooked clinical nutrition meal bowl by Dietitian Sarath"
                  fill
                  placeholder="blur"
                  className="ab-photo-img"
                  sizes="(max-width: 899px) 92vw, 480px"
                />
              </div>
              <ul className="ab-chips" aria-label="Conditions supported">
                {CONDITIONS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="ab-services-copy">
              <h2 id="about-services-heading">Core services</h2>
              <div className="ab-core-list">
                {CORE_SERVICES.map((item) => (
                  <article key={item.title} className="ab-core-item">
                    <h3>{item.title}</h3>
                    <p className="ab-justify">{item.body}</p>
                  </article>
                ))}
              </div>
              <div className="ab-actions">
                <Link className="btn btn-primary" href="/services">
                  Explore all 10 programs
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Process */}
        <section
          className="wrap ab-section"
          aria-labelledby="about-process-heading"
        >
          <header className="ab-head">
            <h2 id="about-process-heading">How working with Sarath works</h2>
            <p className="ab-justify">
              A simple four-step process, fully online, designed around your
              labs, your kitchen and your schedule.
            </p>
          </header>
          <ol className="ab-steps">
            {PROCESS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p className="ab-justify">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. CTA banner */}
        <section className="ab-banner" aria-labelledby="about-banner-heading">
          <div className="wrap ab-banner-grid">
            <div className="ab-price-cards">
              <article>
                <span className="meal-time">Phone consultation</span>
                <h3>₹800 · 1-on-1 call</h3>
                <p className="ab-justify">
                  Detailed clinical assessment of your labs, symptoms, daily
                  schedule and food preferences.
                </p>
              </article>
              <article>
                <span className="meal-time">WhatsApp consultation</span>
                <h3>₹500 · Chat review</h3>
                <p className="ab-justify">
                  Structured WhatsApp consultation to review your goals, routine
                  and best-fit program.
                </p>
              </article>
            </div>

            <div className="ab-banner-copy">
              <h2 id="about-banner-heading">
                Book a diet consultation for lasting results
              </h2>
              <p className="ab-justify">
                Every 1, 2 and 3-month program includes a personalised Tamil
                &amp; Indian diet chart, daily follow-ups and 20% package
                savings.
              </p>
              <div className="ab-actions">
                <a className="btn btn-primary" href="#book">
                  Book now
                </a>
                <Link className="btn btn-ghost" href="/plans">
                  Compare plans (20% off)
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section
          className="wrap ab-section"
          aria-labelledby="about-faq-heading"
        >
          <header className="ab-head">
            <h2 id="about-faq-heading">Frequently asked questions</h2>
          </header>
          <FaqAccordion
            items={FAQS}
            listClassName="ab-faq"
            itemClassName="ab-faq-item"
            answerClassName="ab-justify"
          />
        </section>

        {/* 8. Contact */}
        <section className="ab-contact" aria-labelledby="about-contact-heading">
          <div className="wrap">
            <header className="ab-head">
              <h2 id="about-contact-heading">
                Start your transformation: contact{" "}
                <span translate="no">{SITE_CONTACT.brand}</span>
              </h2>
              <p className="ab-justify">
                Reach out directly via WhatsApp, phone call or the online
                consultation form below.
              </p>
            </header>

            <div className="ab-contact-grid">
              <article>
                <span className="ab-icon ab-icon--wa" aria-hidden="true">
                  💬
                </span>
                <h3>WhatsApp us (₹500)</h3>
                <p className="ab-justify">
                  Start a WhatsApp Chat Consultation to discuss your symptoms,
                  reports and meal preferences directly.
                </p>
                <a
                  href={SITE_CONTACT.whatsappPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </article>

              <article>
                <span className="ab-icon" aria-hidden="true">
                  📞
                </span>
                <h3>Call us (₹800)</h3>
                <p className="ab-justify">
                  Book a 1-on-1 Phone Call Consultation to review your lab
                  markers, routine and clinical nutrition goals.
                </p>
                <a href={PHONE_TEL_HREF}>
                  {SITE_CONTACT.phonePrimaryDisplay}
                </a>
              </article>

              <article>
                <span className="ab-icon" aria-hidden="true">
                  📅
                </span>
                <h3>Book an appointment</h3>
                <p className="ab-justify">
                  Reserve your slot online and pick a convenient time for your
                  personalised consultation.
                </p>
                <a href="#book">Schedule online</a>
              </article>
            </div>
          </div>
        </section>

        {/* 9. Booking form */}
        <BookingSection />

        {/* 10. Certificate */}
        <section
          className="ab-cert"
          id="certificate"
          aria-labelledby="about-cert-heading"
        >
          <div className="wrap">
            <header className="ab-head">
              <h2 id="about-cert-heading">Certified Nutrition Coach, NASM</h2>
              <p className="ab-justify">
                Official certification conferred by the National Academy of
                Sports Medicine upon <strong>Sarath Kumar P</strong>.
              </p>
            </header>

            <article className="ab-cert-card">
              <div className="ab-cert-media">
                <Image
                  src={nasmCertificate}
                  alt="National Academy of Sports Medicine Certified Nutrition Coach certificate conferred upon Sarath Kumar P, Certificate Number 1261801554, Expiration Date 06/11/2028"
                  className="ab-cert-img"
                  placeholder="blur"
                  sizes="(max-width: 899px) 92vw, 760px"
                />
              </div>

              <dl className="ab-cert-meta">
                <div>
                  <dt>Issuing body</dt>
                  <dd>National Academy of Sports Medicine (NASM)</dd>
                </div>
                <div>
                  <dt>Conferred upon</dt>
                  <dd>Sarath Kumar P</dd>
                </div>
                <div>
                  <dt>Certificate number</dt>
                  <dd>1261801554</dd>
                </div>
                <div>
                  <dt>Valid through</dt>
                  <dd>06/11/2028</dd>
                </div>
              </dl>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
