import Link from "next/link";
import { SERVICES, type ServiceItem } from "@/lib/services";

interface ServiceGridProps {
  items?: ServiceItem[];
  ctaLabel?: string;
}

export function ServiceGrid({
  items = SERVICES,
  ctaLabel = "Start This Program",
}: ServiceGridProps) {
  return (
    <div className="programs">
      {items.map((service) => (
        <Link
          key={service.slug}
          className={`prog prog--${service.tone}`}
          href={`/services/${service.slug}`}
        >
          <span className="ic" aria-hidden="true">
            {service.icon}
          </span>
          <h3>{service.title}</h3>
          <p>{service.shortDescription}</p>
          <span className="prog-cta">{ctaLabel}</span>
        </Link>
      ))}
    </div>
  );
}
