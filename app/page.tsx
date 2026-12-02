import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BookingSection } from "@/components/BookingSection";
import { Reveal } from "@/components/Reveal";
import { SITE_CONTACT } from "@/lib/services";
import sarathHero from "@/public/images/sarath-hero.jpg";

const PLANS = [
  {
    name: "Kickstart",
    duration: "1 month · to get started",
    price: "₹3,499",
    features: [
      "Personalised diet chart",
      "1 follow-up review call",
      "WhatsApp chat support",
      "Meal swap suggestions",
    ],
    featured: false,
  },
  {
    name: "Transformation",
    duration: "3 months · shared with Sarath",
    price: "₹8,999",
    tag: "Most chosen",
    features: [
      "Personalised diet chart",
      "Weekly follow-up reviews",
      "Direct WhatsApp support",
      "Report evaluation and updates",
    ],
    featured: true,
  },
  {
    name: "Complete lifestyle",
    duration: "6 months · for lasting change",
    price: "₹15,999",
    features: [
      "Personalised diet chart",
      "Weekly follow-ups",
      "Plan reviewed against new reports",
      "Priority WhatsApp support",
      "Eating-out and travel guidance",
    ],
    featured: false,
  },
];

const GUIDES = [
  {
    slug: "pcod-pcos",
    meta: "Hormonal nutrition · 6 min read",
    title: "PCOS diet basics: what to eat and what to cut down on",
  },
  {
    slug: "thyroid",
    meta: "Metabolism · 4 min read",
    title: "Thyroid-friendly foods and the myths worth ignoring",
  },
  {
    slug: "diabetes",
    meta: "Everyday Indian cooking · 5 min read",
    title: "Easy Indian meals that keep blood sugar steady",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader bookHref="#book" />

      <main id="main-content">
        <section className="wrap hero">
          <div>

            <h1>
              Eat well for your hormones, without giving up the food you love.
            </h1>
            <p className="lead">
              Personalised Indian diet plans for PCOD/PCOS, thyroid, diabetes
              and weight management, with a weekly check-in so you never feel on
              your own.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#book">
                Book a Free Consultation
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
            <div className="proof">
              <div>
                <strong>500+</strong>clients guided
              </div>
              <div>
                <strong>8+ years</strong>of clinical practice
              </div>
            </div>
          </div>

          <div className="plate">
            <div className="hero-photo-frame">
              <Image
                src={sarathHero}
                alt="Dietitian Sarath, MSc Clinical Nutrition, seated at his clinic desk with clinical nutrition books"
                className="hero-photo"
                sizes="(max-width: 639px) 90vw, (max-width: 899px) 460px, 44vw"
                placeholder="blur"
                preload={true}
              />
            </div>
           
          </div>
        </section>

        <section className="about" id="about">
          <Reveal className="wrap">
            <h2>
              Good nutrition should feel like a conversation, not a rulebook.
            </h2>
            <div>
              <p>
                We start with your day: what you cook, when you’re hungry, what
                your family eats. Then we build a plan around it, using foods
                from your own kitchen.
              </p>
              <p>
                Every plan is backed by clinical experience (
                {SITE_CONTACT.credential}) and adjusted each week as your body
                responds — evidence-based, practical and Tamil-friendly.
              </p>
              <p className="sign" translate="no">
                – Sarath
              </p>
            </div>
          </Reveal>
        </section>

        <section className="wrap" id="programs">
          <Reveal>
            <div className="head">
              <h2>Care for what you’re dealing with</h2>
              <p className="lead">
                Pick the program closest to your goal. Explore each service page
                or we’ll fine-tune it together on your first call.
              </p>
            </div>
            <ServiceGrid />
          </Reveal>
        </section>

        <section className="wrap" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="head">
              <h2>From first call to lasting change</h2>
            </div>
            <ol className="steps">
              <li>
                <h3>Free consultation</h3>
                <p>Share your history, reports and goals in a relaxed call.</p>
              </li>
              <li>
                <h3>Personalised plan</h3>
                <p>
                  Get a diet plan built around your condition, routine and food
                  preferences.
                </p>
              </li>
              <li>
                <h3>Weekly follow-ups</h3>
                <p>
                  Check in every week so the plan adjusts as your body responds.
                </p>
              </li>
              <li>
                <h3>Lasting habits</h3>
                <p>
                  Build routines you enjoy, so results hold long after the plan
                  ends.
                </p>
              </li>
            </ol>
          </Reveal>
        </section>

        <section className="plans" id="plans">
          <Reveal className="wrap">
            <div className="head">
              <h2>Choose the pace that suits you</h2>
              <p className="lead">
                Every plan includes a personalised diet chart and WhatsApp
                support.
              </p>
            </div>
            <div className="plan-grid">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={plan.featured ? "plan pick" : "plan"}
                >
                  {plan.tag ? <span className="tag">{plan.tag}</span> : null}
                  <h3>{plan.name}</h3>
                  <p className="for">{plan.duration}</p>
                  <div className="price">{plan.price}</div>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a
                    className={
                      plan.featured ? "btn btn-primary" : "btn btn-ghost"
                    }
                    href="#book"
                  >
                    Get Started
                  </a>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="wrap" id="stories">
          <Reveal>
            <div className="head">
              <h2>Real people, real progress</h2>
            </div>
            <div className="stories">
              <article className="story">
                <q>
                  My cycles became regular after 4 months with Sarath. The best
                  part was I never had to starve myself or cut out roti.
                </q>
                <span className="result">Regular cycles in 4 months</span>
                <div className="who">
                  <i aria-hidden="true">P</i>
                  <div>
                    <b>Priya S.</b>
                    <small>PCOS and weight balance</small>
                  </div>
                </div>
              </article>
              <article className="story">
                <q>
                  My fasting blood sugar dropped from 145 to 102 with simple
                  food swaps and weekly check-ins. Very patient and
                  understanding coach.
                </q>
                <span className="result">Blood sugar: 145 → 102</span>
                <div className="who">
                  <i aria-hidden="true">R</i>
                  <div>
                    <b>Rajesh K.</b>
                    <small>Type 2 diabetes</small>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>
        </section>

        <section className="wrap" id="faq" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="head">
              <h2>Things people ask before they start</h2>
            </div>
            <div className="faq">
              <details>
                <summary>Do I need to stop my medication?</summary>
                <p>
                  No. Diet plans work alongside your doctor’s treatment. Never
                  change or stop medication without talking to your doctor, and
                  I’ll keep my advice in line with it.
                </p>
              </details>
              <details>
                <summary>How do consultations happen?</summary>
                <p>
                  Everything is online. We talk by call, and you can message me
                  on WhatsApp between sessions.
                </p>
              </details>
              <details>
                <summary>How soon will I see changes?</summary>
                <p>
                  Many people notice better energy and digestion within the
                  first two weeks. Changes in weight, cycles or blood reports
                  take longer and depend on your condition.
                </p>
              </details>
              <details>
                <summary>Will I have to give up foods I love?</summary>
                <p>
                  Rarely. We adjust portions, timing and pairings first, so you
                  can keep the foods that matter to you.
                </p>
              </details>
            </div>
          </Reveal>
        </section>

        <section className="wrap" style={{ paddingTop: 0 }}>
          <Reveal>
            <div className="head">
              <h2>Simple guides you can use today</h2>
            </div>
            <div className="guides">
              {GUIDES.map((guide) => (
                <Link
                  key={guide.slug}
                  className="guide"
                  href={`/services/${guide.slug}`}
                >
                  <small>{guide.meta}</small>
                  <h3>{guide.title}</h3>
                </Link>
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
