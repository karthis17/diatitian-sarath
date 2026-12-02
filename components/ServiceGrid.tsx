import { SERVICES, type ServiceItem } from "@/lib/services";
import { ServiceCard } from "./ServiceCard";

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
        <ServiceCard
          key={service.slug}
          image={service.image}
          imageAlt={service.imageAlt}
          title={service.title}
          subtitle={service.shortDescription}
          cta={ctaLabel}
          href={`/services/${service.slug}`}
          tone={service.tone}
        />
      ))}
    </div>
  );
}
