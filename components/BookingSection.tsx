import { SITE_CONTACT } from "@/lib/services";
import { ConsultationForm } from "./ConsultationForm";

interface BookingSectionProps {
  defaultProgram?: string;
  heading?: string;
  description?: string;
}

export function BookingSection({
  defaultProgram,
  heading = "Ready to feel better in your own body?",
  description = "Book a free consultation. Tell me what you’re dealing with and we’ll work out the right plan together.",
}: BookingSectionProps) {
  return (
    <section className="book" id="book">
      <div className="wrap">
        <div>
          <h2>{heading}</h2>
          <p className="lead" style={{ marginTop: "1rem" }}>
            {description}
          </p>
          <a
            className="btn wa"
            href={SITE_CONTACT.whatsappPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat Directly on WhatsApp
          </a>
          <div className="wa-numbers">
            <span>
              WhatsApp / Call:{" "}
              <a
                href={`tel:${SITE_CONTACT.phonePrimaryDisplay.replace(/\s+/g, "")}`}
              >
                {SITE_CONTACT.phonePrimaryDisplay}
              </a>
            </span>
            <span>
              Alternate:{" "}
              <a
                href={`tel:${SITE_CONTACT.phoneSecondaryDisplay.replace(/\s+/g, "")}`}
              >
                {SITE_CONTACT.phoneSecondaryDisplay}
              </a>
            </span>
          </div>
        </div>
        <ConsultationForm defaultProgram={defaultProgram} />
      </div>
    </section>
  );
}
