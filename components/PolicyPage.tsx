import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PHONE_TEL_HREF } from "@/lib/content";
import { SITE_CONTACT } from "@/lib/services";

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="wrap" aria-labelledby="policy-heading">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />
          <div className="head">
            <h1 id="policy-heading">{title}</h1>
          </div>
          <div className="ref-contact-card">
            {children}
            <h2>Contact and support</h2>
            <p>
              Contact Dietitian Sarath at <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>{" "}
              or <a href={PHONE_TEL_HREF}>{SITE_CONTACT.phonePrimaryDisplay}</a>. See the{" "}
              <Link href="/contact">contact page</Link> for other ways to reach us.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
