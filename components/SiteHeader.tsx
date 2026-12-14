"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE_CONTACT } from "@/lib/services";

interface SiteHeaderProps {
  bookHref?: string;
}

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Programs" },
  { href: "/plans", label: "Plans" },
  { href: "/webinar", label: "Webinar" },
  { href: "/stories", label: "Stories" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ bookHref = "/contact#book" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="wrap nav">
          <Link
            className="logo"
            href="/"
            translate="no"
            onClick={() => setMenuOpen(false)}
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

          <nav className="site-nav" aria-label="Main">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              className="btn btn-primary nav-cta"
              href={bookHref}
              onClick={() => setMenuOpen(false)}
            >
              Book a Call
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <>
                    <path d="M6 6l12 12" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <div className="wrap mobile-nav-inner">
              <ul>
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mobile-nav-actions">
                <a
                  className="btn btn-primary"
                  href={bookHref}
                  onClick={() => setMenuOpen(false)}
                >
                  Book a Consultation
                </a>
                <a
                  className="btn btn-ghost"
                  href={SITE_CONTACT.whatsappPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
