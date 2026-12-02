import Link from "next/link";
import { SERVICES, SITE_CONTACT } from "@/lib/services";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-brand">
          <Link
            className="logo"
            href="/"
            translate="no"
            style={{ color: "var(--ink)" }}
          >
            <span className="dot" aria-hidden="true">
              S
            </span>
            <span>Dietitian&nbsp;Sarath</span>
          </Link>
          <p style={{ marginTop: "0.8rem", maxWidth: "32ch" }}>
            {SITE_CONTACT.credential}. Personalised nutrition for hormonal
            health, thyroid, diabetes and sustainable weight management.
          </p>
          <p style={{ marginTop: "0.5rem", fontSize: "0.88rem" }}>
            {SITE_CONTACT.tagline}
          </p>
        </div>

        <div>
          <h2>Programs</h2>
          {SERVICES.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </div>

        <div>
          <h2>Explore</h2>
          <Link href="/#about">About</Link>
          <Link href="/services">All Programs</Link>
          <Link href="/#stories">Success Stories</Link>
          <Link href="/#faq">Questions</Link>
          <Link href="/#book">Book a Call</Link>
        </div>

        <div>
          <h2>Contact</h2>
          <a
            href={SITE_CONTACT.whatsappPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ({SITE_CONTACT.phonePrimaryDisplay})
          </a>
          <a
            href={`tel:${SITE_CONTACT.phoneSecondaryDisplay.replace(/\s+/g, "")}`}
          >
            Call ({SITE_CONTACT.phoneSecondaryDisplay})
          </a>
          <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
        </div>

        <p className="fine">
          Disclaimer: Information on this website is for general health
          education only and doesn’t replace professional medical advice. ©{" "}
          2026 <span translate="no">{SITE_CONTACT.brand}</span>.
        </p>
      </div>
    </footer>
  );
}
