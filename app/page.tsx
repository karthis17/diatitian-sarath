import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BookingSection } from "@/components/BookingSection";
import { PlanGrid } from "@/components/PlanGrid";
import { StoryGrid } from "@/components/StoryGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { CLIENT_STORIES, HOME_FAQS } from "@/lib/content";
import { SITE_CONTACT } from "@/lib/services";
import sarathHero from "@/public/images/sarath-hero.jpg";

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
              Evidence-based, practical and Tamil-friendly online nutrition
              programs by <span translate="no">Dietitian Sarath</span> (
              {SITE_CONTACT.credential}, 12+ years experience) for weight loss,
              PCOS/PCOD, thyroid, fertility and women’s wellness.
            </p>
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

          <div className="plate">
            <div className="hero-photo-frame">
              <Image
                src={sarathHero}
                alt="Dietitian Sarath, MSc Clinical Nutrition, Clinical Dietitian and Nutrition Expert seated at his clinic desk"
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
                Every plan is backed by 12+ years of clinical experience and
                training ({SITE_CONTACT.credential}) and adjusted daily as your
                body responds — evidence-based, practical and Tamil-friendly.
              </p>
              <p className="sign" translate="no">
                – Dietitian Sarath
              </p>
            </div>
          </Reveal>
        </section>

        <section className="wrap" id="programs">
          <Reveal>
            <div className="head">
              <h2>Care for what you’re dealing with</h2>
              <p className="lead">
                Explore all 10 online nutrition programs below. Open any service
                page for details, or we’ll fine-tune it together on your call.
              </p>
            </div>
            <ServiceGrid />
          </Reveal>
        </section>

        <section className="steps-section">
          <Reveal className="wrap">
            <div className="head">
              <h2>From first call to lasting change</h2>
            </div>
            <ol className="steps">
              <li>
                <h3>Consultation</h3>
                <p>
                  Share your history, lab reports and goals via phone call
                  (₹800) or WhatsApp chat (₹500).
                </p>
              </li>
              <li>
                <h3>Personalised plan</h3>
                <p>
                  Get a Tamil-friendly diet plan built around your condition,
                  routine and food preferences.
                </p>
              </li>
              <li>
                <h3>Daily follow-ups</h3>
                <p>
                  Check in every day so the plan adjusts as your body responds.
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
                Every online program includes a personalised diet chart, daily
                follow-ups and WhatsApp support.
              </p>
            </div>
            <PlanGrid headingLevel="h3" />
          </Reveal>
        </section>

        <section className="wrap" id="stories">
          <Reveal>
            <div className="head">
              <h2>Real people, real progress</h2>
            </div>
            <StoryGrid stories={CLIENT_STORIES.slice(0, 2)} />
          </Reveal>
        </section>

        <section className="faq-section" id="faq">
          <Reveal className="wrap">
            <div className="head">
              <h2>Things people ask before they start</h2>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </Reveal>
        </section>

        {/* <section className="wrap">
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
        </section> */}

        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
