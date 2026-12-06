"use client";

import { useEffect, useState } from "react";
import { SITE_CONTACT } from "@/lib/services";

export function FloatingCtas() {
  const [hideMobileBar, setHideMobileBar] = useState(false);

  useEffect(() => {
    const bookEl = document.getElementById("book");
    const footerEl = document.querySelector("footer.site-footer");
    const targets = [bookEl, footerEl].filter(
      (el): el is Element => el !== null
    );

    if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visibleSet = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        }
        setHideMobileBar(visibleSet.size > 0);
      },
      { threshold: 0.05 }
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop / tablet floating WhatsApp button */}
      <a
        className="hm-wa-float"
        href={SITE_CONTACT.whatsappPrimaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dietitian Sarath on WhatsApp"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.02.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span>WhatsApp</span>
      </a>

      {/* Mobile-only sticky bottom bar */}
      <div
        className={`hm-mobile-bar${hideMobileBar ? " hm-mobile-bar--hidden" : ""}`}
        aria-hidden={hideMobileBar}
      >
        <a
          className="btn btn-primary hm-mobile-btn"
          href="#book"
          tabIndex={hideMobileBar ? -1 : undefined}
        >
          Book a Call
        </a>
        <a
          className="btn hm-mobile-wa"
          href={SITE_CONTACT.whatsappPrimaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hideMobileBar ? -1 : undefined}
        >
          WhatsApp
        </a>
      </div>
    </>
  );
}
