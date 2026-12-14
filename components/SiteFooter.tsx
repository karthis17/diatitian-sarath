import Link from "next/link";
import { SERVICES, SITE_CONTACT } from "@/lib/services";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-brand">
          <Link
            className="logo"
            href="/"
            translate="no"
          >
            <Image
              src="/images/logo/logo-landscape.png"
              alt="Dietitian Sarath home"
              width={1600}
              height={448}
              sizes="170px"
              style={{ width: 170, height: "auto" }}
              loading="eager"
            />
          </Link>
          <p style={{ marginTop: "0.8rem", maxWidth: "32ch" }}>
            {SITE_CONTACT.title} · {SITE_CONTACT.credential}.
          </p>
          <p style={{ marginTop: "0.45rem", fontSize: "0.88rem" }}>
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
          <Link href="/about">About</Link>
          <Link href="/services">All Programs</Link>
          <Link href="/plans">Plans &amp; Pricing</Link>
          <Link href="/webinar">Live Webinar</Link>
          <Link href="/stories">Success Stories</Link>
          <Link href="/contact">Contact &amp; Book Now</Link>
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
            href={SITE_CONTACT.whatsappSecondaryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp / Call ({SITE_CONTACT.phoneSecondaryDisplay})
          </a>
          <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <Link href="/cancellation-and-refund">Cancellation &amp; Refund Policy</Link>
          <Link href="/shipping-and-delivery">Shipping &amp; Digital Delivery Policy</Link>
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
